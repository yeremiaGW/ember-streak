// Made by scripts/build-duo.mjs out of berry/index.html. Change it there.
(window.DUO=window.DUO||{}).B=(()=>{
function hash(x,y,n){let h=Math.imul(x+1,73856093)^Math.imul(y+1,19349663)^Math.imul(n+1,83492791);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
const GOLD='#FFC94D',BG0='#FFF1F6',RB=['#FF5A5A','#FFB03B','#F2E14C','#6BE06B','#4CC3FF','#B48CFF'];
const mixc=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const mixw=(hex,k)=>mixc(hex,'#FFFFFF',k),dark=(c,k=.3)=>mixc(c,'#000000',k),lite=(c,k=.3)=>mixc(c,'#FFFFFF',k);
const ST=56,blank=()=>Array.from({length:ST},()=>Array(ST).fill(null));
// Berry is a small comet on a 56×56 stage; the ground starts at y 44. It is drawn from round masks and flame tongues, in the colours of its path.
// body draws one form on a larger sheet, place puts it on the stage squashed or stretched, ANIM holds the poses, stage() returns a finished frame.
const COMET=(()=>{
const sin=Math.sin,cos=Math.cos,PI=Math.PI,tau=PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),MC=new Map(),mix=(a,b,t)=>{const q=Math.round(t*32),k=a+b+q;let c=MC.get(k);if(!c){const A=hex(a),B=hex(b);c='#'+A.map((v,i)=>Math.round(v+(B[i]-v)*q/32).toString(16).padStart(2,'0')).join('');if(MC.size>9000)MC.clear();MC.set(k,c)}return c};
const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const S=56,GR=44,K='#4a1a3a',W='#ffffff',BG='#fff1f6';
// r the skin's edge, o the skin, l its light, p the face, w the brightest, s seeds, b blush, m the mouth
const PAL={sun:{r:'#cf2355',o:'#ff5578',l:'#ff91a8',p:'#ffe0e4',w:'#ffc6d0',s:'#fff0b0',b:'#ff8099',m:'#cf2355'},run:{r:'#a81d6c',o:'#e84c9c',l:'#ff96c9',p:'#ffe4f1',w:'#ffd0e6',s:'#fff0b0',b:'#ff86b8',m:'#a81d6c'},gym:{r:'#b01e48',o:'#f2476c',l:'#ff8ba0',p:'#ffe2df',w:'#ffc2c8',s:'#ffe9a8',b:'#ff8094',m:'#9c1f40'},swim:{r:'#e08aac',o:'#ffb9d0',l:'#ffdbe7',p:'#fffaf4',w:'#ffffff',s:'#ff86ac',b:'#ffa3c0',m:'#d6568a'},
 seed:{r:'#c98a3a',o:'#f2c46b',l:'#ffe0a0',p:'#fff6dc',w:'#fffbe8',s:'#fff0b0',b:'#ffb39a',m:'#b0702a'},sprout:{r:'#3f9a5f',o:'#86d68f',l:'#bff0bd',p:'#f8fff2',w:'#ffffff',s:'#fff0b0',b:'#ffb0b8',m:'#3f8a58'}};
const NAMES={sun:['Seed', 'Sprout', 'Swaddled bud', 'Little berry', 'Ballerina', 'Rose maiden', 'Princess', 'Fairy princess', 'Rose queen', 'Starlight queen'],run:['Seed', 'Sprout', 'Acorn baby', 'Raspberry girl', 'Little red hood', 'Meadow maiden', 'Fawn princess', 'Butterfly fairy', 'Blossom queen', 'Fairy of the woods'],gym:['Seed', 'Sprout', 'Cupcake baby', 'Dipped berry', 'Little baker', 'Candyfloss maiden', 'Macaron princess', 'Honey fairy', 'Chocolate queen', 'Sugar queen'],swim:['Seed', 'Sprout', 'Little egg', 'Snow berry', 'Snowdrop dancer', 'Mermaid', 'Snow princess', 'Dragonfly fairy', 'Pearl queen', 'Swan ballerina']};
class G{constructor(w=S,h=w,mx=0,my=0){this.w=w;this.h=h;this.mx=mx;this.my=my;this.c=Array(w*h).fill(null)}
 set(x,y,k){x=Math.floor(x)+this.mx;y=Math.floor(y)+this.my;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.c[y*this.w+x]=k}get(x,y){x=Math.floor(x)+this.mx;y=Math.floor(y)+this.my;return x>=0&&y>=0&&x<this.w&&y<this.h?this.c[y*this.w+x]:null}
 rect(x,y,w,h,k){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,k)}
 mask(){const m=new Uint8Array(this.w*this.h);m.b=[this.w,this.h,-1,-1];return m}
 grow(m,x0,y0,x1,y1){const b=m.b;b[0]=Math.min(b[0],Math.max(0,Math.floor(x0)));b[1]=Math.min(b[1],Math.max(0,Math.floor(y0)));b[2]=Math.max(b[2],Math.min(this.w-1,Math.ceil(x1)));b[3]=Math.max(b[3],Math.min(this.h-1,Math.ceil(y1)));return b}
 disc(m,x,y,a,b=a){x+=this.mx;y+=this.my;this.grow(m,x-a,y-b,x+a,y+b);for(let j=Math.floor(y-b);j<=y+b;j++)for(let i=Math.floor(x-a);i<=x+a;i++)if(i>=0&&j>=0&&i<this.w&&j<this.h&&((i+.5-x)/a)**2+((j+.5-y)/b)**2<=1)m[j*this.w+i]=1;return m}
 poly(m,p){p=p.map(q=>[q[0]+this.mx,q[1]+this.my]);const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),x0=Math.max(0,Math.floor(Math.min(...X))),x1=Math.min(this.w-1,Math.ceil(Math.max(...X))),y0=Math.max(0,Math.floor(Math.min(...Y))),y1=Math.min(this.h-1,Math.ceil(Math.max(...Y)));this.grow(m,x0,y0,x1,y1);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y+.5)!==(p[j][1]>y+.5)&&x+.5<(p[j][0]-p[i][0])*(y+.5-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;if(c)m[y*this.w+x]=1}return m}
 dist(m){const w=this.w,h=this.h,d=new Float32Array(w*h),q=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[y*w+x];const [X0,Y0,X1,Y1]=m.b;for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++)d[y*w+x]=m[y*w+x]?99:0;for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++)if(d[y*w+x])d[y*w+x]=Math.min(q(x-1,y)+1,q(x,y-1)+1,q(x-1,y-1)+1.4,q(x+1,y-1)+1.4);for(let y=Y1;y>=Y0;y--)for(let x=X1;x>=X0;x--)if(d[y*w+x])d[y*w+x]=Math.min(d[y*w+x],q(x+1,y)+1,q(x,y+1)+1,q(x+1,y+1)+1.4,q(x-1,y+1)+1.4);return d}
 lay(m,edge,fill,rim=1.1){const d=this.dist(m),b=m.b;for(let y=b[1];y<=b[3];y++)for(let i=y*this.w+b[0],e=y*this.w+b[2];i<=e;i++)if(m[i])this.c[i]=d[i]<=rim?edge:fill}
 fill(m,k){const b=m.b;for(let y=b[1];y<=b[3];y++)for(let i=y*this.w+b[0],e=y*this.w+b[2];i<=e;i++)if(m[i])this.c[i]=k}}
// one flame tongue: a wavy line that thins out, starting beside the head
function tongue(g,m,x,y,a,len,w,wave,ph,side){const dx=cos(a),dy=sin(a),n=Math.ceil(len*1.6)+3,bx=x-dy*side,by=y+dx*side;for(let i=0;i<=n;i++){const t=i/n,o=sin(ph-t*3.4)*wave*t*t*3;g.disc(m,bx+dx*len*t-dy*o-dx*0,by+dy*len*t+dx*o,Math.max(.55,w*Math.pow(1-t,.75)))}}
// size of the head and its tongues [sideways start, length, width, wave timing] for every form
const F={0:{r:3.6,t:[[0,9,3.2,0]]},1:{r:5.2,t:[[-1,14,4.6,0],[2.4,9,2.6,2]]},
 sun2:{r:6.8,t:[[-1,17,6,0],[4,12,3.2,1.6],[-5,11,2.8,3]]},sun3:{r:7.8,t:[[-1,21,6.8,0],[4.6,16,3.6,1.6],[-5.6,15,3.4,3]]},sun4:{r:8.2,t:[[-1,22,7,0],[5,17,3.8,1.6],[-6,16,3.4,3]]},sun5:{r:8.8,t:[[-1,24,7.4,0],[5.4,19,4,1.6],[-6.4,18,3.8,3]]},
 run2:{r:5.9,t:[[0,22,4.8,0],[3.8,15,2.2,1.4]]},run3:{r:6.4,t:[[0,25,5,0],[4.2,19,2.4,1.4],[-4.2,18,2.2,2.8]]},run4:{r:6.9,t:[[0,27,5.4,0],[4.6,22,2.6,1.4],[-4.6,21,2.4,2.8]]},run5:{r:7.3,t:[[0,29,5.8,0],[5,25,2.8,1.4],[-5,24,2.6,2.8]]},
 gym2:{r:7.4,t:[[-1,14,6.4,0],[4,10,3,1.6]]},gym3:{r:8.4,t:[[-1,16,7.2,0],[4.8,12,3.4,1.6],[-5.6,11,3,3]]},gym4:{r:9.2,t:[[-1,18,7.8,0],[5.4,14,3.8,1.6],[-6.2,13,3.4,3]]},gym5:{r:10,t:[[-1,19,8.4,0],[6,15,4,1.6],[-6.8,14,3.8,3]]},
 swim2:{r:6.4,t:[[-1,17,5.4,0],[3.4,11,2.6,2]]},swim3:{r:7.2,t:[[-1,20,6,0],[4,15,3,1.8],[-4.6,13,2.8,3.4]]},swim4:{r:7.8,t:[[-1,22,6.4,0],[4.4,17,3.2,1.8],[-5,16,3,3.4]]},swim5:{r:8.3,t:[[-1,23,6.8,0],[4.8,18,3.4,1.8],[-5.4,17,3.2,3.4]]}};
const MX=40,MY=8,wide=()=>new G(S+2*MX,S+2*MY,MX,MY); // the stage with room around it
const BW=84,BC=46; // drawing sheet and the head's place on it
// ---- forms after level 25 ----
Object.assign(F,{sun6:{r:8.8,t:[[-1,24,7.4,0],[5.4,19,4,1.6],[-6.4,18,3.8,3]]},run6:{r:7.3,t:[[0,29,5.8,0],[5,25,2.8,1.4],[-5,24,2.6,2.8]]},gym6:{r:9.2,t:[[-1,18,7.8,0],[5.6,14,3.8,1.6],[-6.2,13,3.6,3]]},swim6:{r:8,t:[[-1,23,6.6,0],[4.6,18,3.4,1.8],[-5.2,17,3.2,3.4]]}});
for(const l of ['sun','run','gym','swim'])for(const f of [7,8,9])F[l+f]={r:F[l+6].r,t:F[l+6].t.map(t=>[...t])};

// what the forms after level 25 add. under: behind the tail · mid: over the tail, behind the head · head: over the head, behind the face · over: in front of everything
const rowsAt=(g,x,y,R,M)=>{x=Math.round(x);y=Math.round(y);R.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(M[r[i]])g.set(x+i,y+j,M[r[i]])})};
const bloom=(g,x,y,r,k0=W,k1='#ff9cbd',mid='#ffc94d',rot=0)=>{const m=g.mask();for(let i=0;i<5;i++){const a=rot-PI/2+i*tau/5;g.disc(m,x+cos(a)*r*.62,y+sin(a)*r*.62,r*.5)}g.lay(m,k1,k0);g.fill(g.disc(g.mask(),x,y,Math.max(.9,r*.3)),mid)};
const HRT=[['h.h','hhh','.h.'],['.h.h.','hWhhh','hhhhh','.hhh.','..h..'],['.hh.hh.','hWWhhhh','hWhhhhh','hhhhhhh','.hhhhh.','..hhh..','...h...']],heartAt=(g,x,y,k,n=0,w=W)=>rowsAt(g,x-HRT[n][0].length/2,y-HRT[n].length/2,HRT[n],{h:k,W:n?w:k});
const twink=(g,x,y,k,n=1)=>{x=Math.round(x);y=Math.round(y);g.rect(x,y-n,1,2*n+1,k);g.rect(x-n,y,2*n+1,1,k);if(n>1)g.rect(x-1,y-1,3,3,k);g.set(x,y,W)};
// where a point of the tail is: i the lock, t how far along it, o how far to its side
const EXT={};
// one spark circles Berry for every level since its last form
const orbit=(g,x,y,r,n,t,P,front,stars=0)=>{for(let i=0;i<n;i++){const a=i/n*tau+t*.11;if((sin(a)>0)!==front)continue;const X=x+cos(a)*(r+11),Y=y+1+sin(a)*(r*.55+1);if(front){g.rect(X-1,Y,3,1,P.w);g.rect(X,Y-1,1,3,P.w);g.set(X,Y,W)}else g.rect(X,Y,2,1,P.o)}for(let i=0;i<stars;i++){const X=Math.round(28+(i-(stars-1)/2)*8),Y=51;g.rect(X-2,Y,5,1,'#f2c94c');g.rect(X,Y-2,1,5,'#f2c94c');g.rect(X-1,Y-1,3,3,'#f2c94c');g.set(X,Y,'#fff3c8')}};
// from the third new form, the ground reacts to Berry
const oval=(g,x,y,w,h,col)=>{for(let j=-Math.ceil(h);j<=h;j++)for(let i=-Math.ceil(w);i<=w;i++){const d=(i/w)**2+(j/h)**2;if(d<=1){const k=col(d,i,j);if(k)g.set(x+i,y+j,k)}}};
// what the ground does under the queens. Classic: a pool of light where petals and stars turn. Wild: a ring of flowers. Choco: a cake plate with a lace rim. Cream: a pond with lily pads
const GROUND={
 sun(g,x,t){const Y=GR+3;oval(g,x,Y,21,4.2,d=>d>.8?'#ffb9d3':d>.42?'#ffdbe8':'#fff3f7');for(let n=0;n<10;n++){const a=n/10*tau+t*.05,X=x+cos(a)*17.5,Z=Y+sin(a)*3;n%3?rowsAt(g,X-1,Z-1,n%2?['pp.','.pq']:['.pp','qp.'],{p:'#ff8fb8',q:'#ec5f95'}):rowsAt(g,X-1,Z-1,['.y.','yWy','.y.'],{y:'#ffd257',W})}},
 run(g,x,t){const Y=GR+3;oval(g,x,Y,21,4.2,(d,i,j)=>d>.8?'#5cb878':(i*5+j*3+99)%7<2?'#a6e6ae':'#86d695');const F=[];for(let n=0;n<13;n++)F.push(n/13*tau);F.sort((a,b)=>sin(a)-sin(b)).forEach((a,n)=>{const X=x+cos(a)*18.5+sin(t*.2+a*3)*.6,Z=Y+sin(a)*3-2;g.rect(x+cos(a)*18.5,Z+1,1,2,'#3fa765');rowsAt(g,X-1,Z-1,['.k.','kyk','.k.'],{k:['#ff8fbd','#ffffff','#cdb0ff','#ff6f7f'][n%4],y:'#ffd257'})})},
 gym(g,x,t){const Y=GR+3;oval(g,x,Y+1,21.5,4.2,()=>'#e59ab9');for(let n=0;n<30;n++){const a=n/30*tau;g.disc?0:0;g.rect(x+cos(a)*20.6-1,Y+sin(a)*3.7,2,2,'#ffffff')}oval(g,x,Y,19.5,3.6,d=>d>.84?'#f7c3d7':d>.56?'#ffffff':d>.47?'#ffb9d1':'#fff6fa');[[-12,.6,'#ff86b0'],[-7,-1.6,'#ffd257'],[-3,1.4,'#8fe0ac'],[5,1.6,'#a5d8ff'],[9,-1.2,'#ff86b0'],[13,.4,'#cbb0ff']].forEach(([a,b,k],i)=>g.rect(x+a,Y+b,i%2?2:1,i%2?1:2,k))},
 swim(g,x,t){const Y=GR+3;oval(g,x,Y,22,4.4,d=>{const r=Math.sqrt(d),u=(r*2.2-t*.09)%1,v=u<0?u+1:u;return d>.86?'#8cc0ef':v<.16?'#ffffff':v<.3?'#dff3ff':'#bfe3fb'});for(const [a,b,f] of [[-15,1.4,1],[14.5,-1.2,0],[11,2.6,1]]){oval(g,Math.round(x+a),Math.round(Y+b),3.2,1.3,(d,i,j)=>i>1&&!j?0:d>.7?'#4fae83':'#8fe0b0');if(f)rowsAt(g,x+a-1,Y+b-3,['.p.','pWp','.p.'],{p:'#ff9cc4',W})}}
};
const FIN={
 sun(g,x,k,P){const w=11*(1-k);for(let y=0;y<GR+3;y++)for(let i=-w;i<=w;i++){const d=Math.abs(i)/Math.max(1,w);if(d>.72&&(y+Math.round(k*20))%4===0)continue;g.set(x+i,y,d<.35?W:d<.7?P.w:P.l)}for(let i=0;i<10;i++){const a=-PI*(i+.5)/10,b=8+k*16;for(let d=b;d<b+9*(1-k)+2;d++)g.set(x+cos(a)*d*1.2,GR-2+sin(a)*d,P.l)}},
 run(g,x,k){const up=v=>v<.26?v/.26:v<.7?1:Math.max(0,1-(v-.7)/.3);[[-24,12,0],[-17,18,1],[-11,10,2],[11,12,3],[17,19,0],[24,13,1]].forEach(([o,l,c],i)=>{const H=l*up(cl(k*1.12-(i%3)*.05));if(H<2)return;const X=x+o,bend=y=>sin(y*.24+i*2)*1.2;for(let y=0;y<H;y++){g.set(X+bend(y),GR+3-y,'#3fa765');if(y%6===3)g.rect(X+bend(y)+(y%4?1:-2),GR+3-y,2,1,'#8fe0a0')}bloom(g,X+bend(H),GR+1-H,H>8?3.6:2.4,['#ffb3d0','#ffffff','#cdb0ff','#ff9a9f'][c],['#e0608f','#f27fa5','#9a78e0','#d9485f'][c])})},
 gym(g,x,k){const up=v=>v<.26?v/.26:v<.7?1:Math.max(0,1-(v-.7)/.3);[[-24,9,'#ff8fb8'],[-17,14,'#8fd0ff'],[-10,8,'#ffd257'],[10,9,'#a0e6a8'],[17,15,'#cdb0ff'],[24,10,'#ff8fb8']].forEach(([o,l,c],i)=>{const H=Math.round(l*up(cl(k*1.12-(i%3)*.05)));if(H<2)return;const X=x+o-1,Y=GR+4-H;g.rect(X-1,Y,5,H,mix(c,'#a84a78',.45));for(let y=0;y<H;y++)g.rect(X,Y+y,3,1,(y+i)%4<2?c:'#ffffff');g.set(X+1,Y-1,'#7a4a5a');const f=Math.round(k*20+i)%2;g.rect(X,Y-5+f,3,3,'#ff9a4d');g.rect(X+1,Y-7+f,1,5,'#ffd257');g.set(X+1,Y-3,'#fff6d6')})},
 swim(g,x,k,P){for(const s of [-1,1]){const X=x+s*(8+k*17),h=17*sin(PI*cl(k*.8+.2)),m=g.mask();for(let t=0;t<=1;t+=.02){const a=lerp(0,2.5,t);g.disc(m,X+s*(sin(a)*5-3),GR+2-h*sin(a*.62),lerp(4.6,1.1,t))}g.lay(m,P.r,P.o);for(let t=.45;t<=1;t+=.03){const a=lerp(0,2.5,t);g.rect(X+s*(sin(a)*5-2),GR+1-h*sin(a*.62)-lerp(3,1,t),2,1,W)}for(let i=0;i<5;i++)g.rect(X-s*i*2,GR+1-h*.3-((i*5+k*20)%9),1,1,P.w)}}};
const BIG=1.2;for(const k in F){F[k].r*=BIG;F[k].t.forEach(t=>{t[0]*=BIG;t[1]*=1.14;t[2]*=BIG})} // sizes above are for a small stage
for(const k in F)if(/^run|^swim/.test(k))F[k].r*=k[0]==='r'?1.13:1.09;
const spec=(line,f)=>F[f<2?f:line+f];
// ---- Berry's bodies from level 5 on. NEWF['sun2'] is {name,r,pal,wings,under,head,mid,hair,over,top,fdx,fdy,pw,ph,patch}: functions that draw on the sheet g, c tells where the head is,
// where the wind blows (c.wind), how far soft things stretch (c.len) and the running phase (c.ph). Order: wings, under, head, mid, face, hair, over, top. A hat hides top unless it sits at the side (HIDE 32), a wig or full hood (HIDE 16) hides hair too, things on her back replace her own wings.
const NEWF={},nk=(line,f)=>f<2?f:line+f;
function nbody(N,line,f,{wind=-2.6,len=1,ph=0,expr='open',mouth='',wear:kit='',hot=0,second=''}={}){const {wear='',face='',back='',tint=null}=kit||{};
 const g=new G(BW),r=N.r,x=BC,y=BC,P=N.pal,c={x,y,r,wind,wd:cos(wind),wy:sin(wind),len,ph,P,line,f,second:second?PAL[second]:null},hide=HIDE[wear]||0,bk={x,y,r,wind,ph},own=BACK[back];
 if(own&&!STRAP[back])own(g,bk);if(N.wings&&!own)N.wings(g,c);const n0=tint?g.c.slice():null;if(N.under)N.under(g,c);
 // sparkle colours run along the edge of what streams behind her
 if(tint){const E=[],k=tint.length;for(let n=BW;n<g.c.length-BW;n++)if(g.c[n]&&g.c[n]!==n0[n]&&(!g.c[n-1]||!g.c[n+1]||!g.c[n-BW]||!g.c[n+BW]))E.push([n,Math.floor(Math.hypot(n%BW-x,(n/BW|0)-y)/4-ph*.5)]);for(const [n,u] of E)g.c[n]=mix(g.c[n],tint[(u%k+k)%k],.9)}
 if(own&&STRAP[back]){own(g,bk)}
 if(N.head)N.head(g,c);else{g.lay(g.disc(g.mask(),x,y,r+.4),P.r,P.o);g.fill(g.disc(g.mask(),x-c.wd*.8,y-c.wy*.4,r-1.2),P.l)}
 if(N.mid)N.mid(g,c);const fx=x-c.wd*r*.22+(N.fdx||0),fy=y-c.wy*r*.24+.5+(N.fdy||0);if(N.patch!==false)g.fill(g.disc(g.mask(),fx,fy,r*(N.pw||.72),r*(N.ph||.64)),P.p);
 const e=mug(g,Math.max(2,f),r,fx,fy,0,P,expr,mouth);if(N.hair&&!(hide&16))N.hair(g,c);if(N.over)N.over(g,c);if(N.top&&(!wear||hide&32))N.top(g,c);
 const hd={x,y,r,fx,fy,wind,ph,dark:false,tale:true,...e};if(FACE[face])FACE[face](g,hd);if(WEAR[wear])WEAR[wear](g,hd);
 // when she is juicy a white glow follows her outline
 if(hot){const R=[];for(let k=0;k<2;k++){R.length=0;for(let n=BW;n<g.c.length-BW;n++)if(!g.c[n]&&(g.c[n-1]||g.c[n+1]||g.c[n-BW]||g.c[n+BW]))R.push(n);for(const n of R)g.c[n]=W}}
 return g}
// The strawberry itself: Berry's comet with a soft tail, seeds, a crown of leaves and a blush. wind is where the tail points, len how long it is, wave how much it whips.
const palOf=(line,f)=>(EXT[line+f]||{}).pal||(f<2?PAL[f?'sprout':'seed']:PAL[line]);
// Berry's face: block eyes with one glint, a blush and a small smile. Tells where the eyes are, for glasses and masks. f 0 and 1 are the seed and the sprout.
function mug(g,f,r,fx,fy,fd,P,expr,mouth){
 const big=f>1,gap=f===0?2:f===1?2:r>8?3:r>6.6?2.6:2,ex=Math.round(fx+.4-gap),ey=Math.round(fy-fd-(f===0?1:r>7.6?2:1.4)),X2=Math.round(fx+.4+gap),h=f===0?1:r>7.6?3:2,wE=r>8.1?2:1,EY=P.k||K,ml=P.m;
 [ex,X2].forEach((e,i)=>{if(expr==='closed'){if(f<2)g.rect(e,ey+h-1,1,1,EY);else{g.rect(e,ey+1,wE,1,EY);g.set(e-1,ey+2,EY);g.set(e+wE,ey+2,EY)}}
  else if(expr==='burn'&&big){const w=wE+1,X=e-(i&&wE<2?0:0);wE>1?rowsAt(g,e-1,ey,['h.hh','hhhh','.hh.'].map(q=>q),{h:'#f0245e'}):rowsAt(g,e-1,ey,['h.h','hhh','.h.'],{h:'#f0245e'})}
  else if(expr==='half'){g.rect(e-(i?0:1),ey+1,wE+1,1,ml);g.rect(e,ey+2,wE,Math.max(1,h-2),EY)}
  else{g.rect(e,ey,wE,h,EY);if(wE===2)g.set(e+1,ey,W);if(expr==='glare'&&big)g.rect(e-(i?0:wE-1),ey-2,wE+(wE>1?1:0),1,ml)}});
 const mx=Math.round((ex+X2+wE-1)/2-.6),my=ey+h;if(big){const bw=r>9.4?2:1;g.rect(ex-bw,my,bw,1,P.b);g.rect(X2+wE,my,bw,1,P.b);
  if(mouth==='roar'){g.rect(mx-1,my,4,1,ml);g.rect(mx-1,my+1,4,1,'#b02457');g.rect(mx,my+2,2,1,'#ff8fb4')}
  else if(mouth==='grit')g.rect(mx,my+1,2,1,ml);
  else if(wE===2){g.set(mx-1,my+1,ml);g.set(mx+2,my+1,ml);g.rect(mx,my+2,2,1,ml);if(mouth==='smirk'){g.rect(mx-1,my+1,4,1,ml);g.rect(mx,my+2,2,1,'#ff8fb4')}}
  else if(h>2){const o=(ex+X2)%2?1:0;g.set(mx-(o?1:0),my+1,ml);g.set(mx+(o?2:2),my+1,ml);g.rect(mx+(o?0:1),my+2,o?2:1,1,ml)}
  else g.rect(mx,my+1,2,1,ml)}
 return{ex,X2,ey,h,wE}}
function body(line,f,o={}){const N=NEWF[f<2?f:line+f];return nbody(N,line,f,o)}
// Outfits sit on the head, so the flames always stream out behind them.
// HIDE: what makes room on Berry's own head for a hat. 1 the leaves (with tiara, cream and flowers), 2 the cupcake's paper and the butterfly's feelers, 8 the daisy.
const HIDE={};
const FACE={},BACK={},STRAP={}; // drawn over the eyes, and behind the flames; filled in further down
const WEAR={}; // filled in further down, like FACE and BACK
// puts the drawing on the stage, squashed or stretched, tinted or as a silhouette
function place(st,g,x,y,sx=1,sy=1,tint=null){const ax=Math.abs(sx),x0=Math.max(-st.mx,Math.floor(x-BC*ax)),x1=Math.min(S+st.mx-1,Math.ceil(x+(BW-BC)*ax)),y0=Math.max(-st.my,Math.floor(y-BC*sy)),y1=Math.min(S+st.my-1,Math.ceil(y+(BW-BC)*sy));for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const c=g.get(BC+(i+.5-x)/sx,BC+(j+.5-y)/sy);if(c)st.set(i,j,tint?tint(c):c)}}
const shadow=(g,x,w,k='shadow')=>{if(w<1)return;g.rect(x-w,GR+2,w*2,3,k);g.rect(x-w+1,GR+1,w*2-2,5,k)};
const LEAFB=['.gg','gGg','gg.'],bitOf=(g,line,f,i,u,X,Y,P)=>{const s=u<.5;if(f<2){g.rect(X,Y,s?2:1,s?2:1,P[i%3?'o':'l']);return}
 if(line==='run')i%2?rowsAt(g,X,Y,s?LEAFB:['gG','g.'],{g:'#63c983',G:'#a9eba9'}):rowsAt(g,X,Y,s?['pp.','.pq']:['pq'],{p:'#ffb3cb',q:'#ff7fa8'});
 else if(line==='gym')g.rect(X,Y,i%2?2:1,i%2?1:2,['#ff86b0','#ffd257','#8a5034','#8fe0ac','#fff4e6'][i%5]);
 else if(line==='swim'){const k=i%2?'#ffd3e2':'#ffffff';if(s){g.rect(X,Y,2,2,k);g.set(X,Y,W);g.set(X+2,Y+1,'#ffb9d0')}else g.set(X,Y,'#ffb9d0')}
 else if(i%3===0&&s)rowsAt(g,X,Y,HRT[0],{h:P.o});else g.rect(X,Y,s?2:1,s?2:1,i%2?P.l:P.o)};
function crumbs(g,line,f,x,y,wind,len,t,n,sc,sec){const P0=palOf(line,f),Q=sc&&sc.map(c=>({o:c,l:mix(c,W,.45),r:mix(c,BG,.35)})),q=spec(line,f),R=rng(77),L=q.t[0][1]*len;for(let i=0;i<n;i++){const u=(t/10+R())%1,s=(R()-.5)*(6+q.r),d=L*.55+u*(9+L*.35),X=x+cos(wind)*d-sin(wind)*s,Y=y+sin(wind)*d+cos(wind)*s-u*3;if(u>.88)continue;if(!Q){bitOf(g,sec&&i%2?sec:line,f,i,u,Math.round(X),Math.round(Y),sec&&i%2?PAL[sec]:P0);continue}const P=Q[i%Q.length];g.rect(X,Y,u<.4?2:1,u<.3&&i%2?2:1,i%3?P.o:u<.5?P.l:P.r)}}
// spark colours that are worn: bright bits that run back along both sides of the flames
function glints(g,x,y,r,w,L,t,cs){const R=rng(41),dx=cos(w),dy=sin(w);for(let i=0;i<18;i++){const u=(t/16+R())%1,s=(i%2?1:-1)*(r*.75+R()*5+u*3),d=u*Math.min(L+4,34)-r*.3,X=x+dx*d-dy*s,Y=y+dy*d+dx*s,k=cs[i%cs.length];if(u>.9||Y>GR)continue;if(u<.45){g.rect(X,Y,2,2,k);g.set(X,Y,mix(k,W,.6))}else g.rect(X,Y,u<.7?2:1,1,k)}}
const FX={
 lines(g,k,n,sd,cx=28,cy=30,r0=15){const R=rng(sd);for(let i=0;i<n;i++){const a=i/n*tau+R()*.2,w=.03+R()*.07,b=r0+R()*8;for(let d=b;d<72;d+=.5)for(let q=-w*(d-b);q<=w*(d-b)+.4;q+=.6)g.set(cx+cos(a)*d-sin(a)*q,cy+sin(a)*d+cos(a)*q,k)}},
 speed(g,k,n,sd,a){const R=rng(sd);for(let i=0;i<n;i++){const X=R()*S,Y=R()*GR,l=6+R()*12;for(let d=0;d<l;d++)g.set(X+cos(a)*d,Y+sin(a)*d,k)}},
 ring(g,x,r,P){for(let i=0;i<80;i++){const a=i/80*tau;if(Math.floor(i/5+r)%4===3)continue;g.set(x+cos(a)*r,GR+2+sin(a)*r*.24,r<12?P.p:r<19?P.o:P.r);if(r<14)g.set(x+cos(a)*(r-1),GR+2+sin(a)*(r-1)*.24,P.l)}},
 star(g,x,y,r,P){const m=g.mask();for(let i=0;i<8;i++){const a=i/8*tau-PI/2,l=r*(i%2?.55:i%4?1.25:1),n=Math.ceil(l*2);for(let j=0;j<=n;j++){const t=j/n;g.disc(m,x+cos(a)*l*t,y+sin(a)*l*t,Math.max(.5,r*.24*(1-t)))}}g.lay(m,P.o,P.p)},
 shards(g,x,u,P,sd=9){const R=rng(sd);for(let i=0;i<14;i++){const a=-PI*(.08+.84*R()),v=16+R()*20,X=x+cos(a)*v*u,Y=GR-1+sin(a)*v*u*1.25+u*u*20,z=u<.35?3:u<.7?2:1;if(Y<GR+3)g.rect(X,Y,z,z-(i%2&&z>1?1:0),[P.o,P.l,P.r,'#fff4f8'][i%4])}},
 pull(g,x,y,u,P){for(let i=0;i<16;i++){const a=i/16*tau+u*1.6,d=(24-(i%3)*4)*(1-u)+7;g.rect(x+cos(a)*d,y+sin(a)*d*.9,u>.6?2:1,1,i%3?P.l:P.p)}}};
const UP=-2.6; // flames at rest: back and up
// timelines: x y place, s [wide, tall], w wind, l flame length, e eyes, m mouth, n frames held
const ANIM={
 strike:[{n:2},{x:30,y:31,s:[1.08,.9],w:-2.1,l:.8,e:'glare'},{x:26,y:35,s:[1.22,.74],w:-1.7,l:.55,e:'closed',n:2},{x:33,y:23,s:[.8,1.32],w:2.05,l:1.2,e:'burn',sp:-1.1},{x:37,y:16,w:2.5,l:.85,e:'burn',sp:-1.1},{x:38,y:18,w:-2.5,l:.75,e:'burn',m:'roar',hot:1,n:2},{x:36,y:24,s:[.72,1.45],w:-1.4,l:1.35,e:'burn',m:'roar',sp:1.8},{x:30,y:35,s:[1.26,.8],w:-1.62,l:1.5,e:'burn',im:1},{x:30,y:35,s:[1.32,.74],w:-1.5,l:1.75,e:'burn',im:2,sh:1},{x:31,y:35,s:[1.2,.84],w:-1.6,l:1.35,e:'burn',m:'grit',st:22,r:10,k:.18,sh:-1},{x:32,y:29,s:[.92,1.12],w:-1.9,l:1.2,e:'glare',r:14,k:.42,hot:1,sh:1},{x:33,y:25,s:[.96,1.05],w:-2.3,l:1.15,e:'glare',r:20,k:.68,hot:1},{x:33,y:26,l:1.1,m:'smirk',r:25,k:.95,hot:1},{x:33,y:27,l:1.05,m:'smirk',n:5}],
 feed:[{e:'closed',pu:.05},{e:'closed',pu:.25,l:.9},{e:'closed',pu:.45,l:.75,s:[1.03,.97]},{e:'closed',pu:.65,l:.6,s:[1.06,.94]},{e:'closed',m:'grit',pu:.85,l:.45,s:[1.1,.9]},{e:'closed',m:'grit',l:.35,s:[.88,.88],x:32},{e:'closed',m:'grit',l:.35,s:[.86,.86],x:34},{e:'burn',im:2,s:[1.15,1.15],l:1.2},{e:'burn',m:'roar',l:1.45,hot:1,s:[1.16,1.16],r:10,st:20},{e:'burn',m:'roar',l:1.4,hot:1,s:[1.08,1.08],r:17},{e:'glare',l:1.3,hot:1},{l:1.2,hot:1,m:'smirk',n:4}],
 evolve:[{e:'glare',x:32,l:.9},{e:'glare',x:34,l:.8},{e:'glare',m:'grit',x:32,l:.6},{e:'closed',m:'grit',x:34,l:.45,s:[.9,.9]},{e:'closed',x:33,l:.25,s:[.8,.8],fl:.45},{ball:7},{ball:4},{ball:10},{ev:1,e:'burn',im:1,s:[1.2,1.2],l:1.1},{ev:1,e:'burn',im:2,s:[1.25,1.25],l:1.2,sh:1},{ev:1,e:'burn',m:'roar',s:[1.18,1.18],l:1.35,hot:1,st:21,r:12,k:.25},{ev:1,e:'burn',m:'roar',s:[.96,1.06],l:1.25,hot:1,r:19,k:.55},{ev:1,l:1.15,hot:1,r:25,k:.85},{ev:1,l:1.05,m:'smirk',n:6}],
 twirl:[{s:[1.14,.86],y:30,e:'closed',l:.8},{s:[.72,1.12],y:26,l:1.15,hot:1},{s:[.22,1.14],y:25,l:1.2},{s:[-.7,1.12],y:24,l:1.25,e:'closed'},{s:[-1,1.06],y:24,l:1.3,e:'closed',r:9},{s:[-.55,1.08],y:24,l:1.3,e:'closed'},{s:[.24,1.1],y:24,l:1.3},{s:[.8,1.06],y:24,l:1.3,e:'closed',r:14},{s:[.2,1.08],y:24,l:1.25},{s:[-.8,1.06],y:25,l:1.2,e:'closed'},{s:[-.2,1.06],y:25,l:1.2},{s:[.86,1.04],y:26,l:1.15,hot:1,st:13,r:19},{s:[1.1,.9],y:29,l:1.05,m:'smirk',hot:1,r:24},{m:'smirk',l:1.05,n:5}],
 tap:[{s:[1.24,.78],y:30,e:'closed',m:'grit',l:.6},{s:[.88,1.16],y:24,e:'burn',l:1.4,hot:1,r:10},{s:[1.06,.95],e:'glare',l:1.2,r:16},{e:'glare',l:1.1,w:-2.35},{e:'glare',w:-2.75},{m:'smirk',n:4}]};
for(const k in ANIM)ANIM[k]=ANIM[k].flatMap(p=>Array(p.n||1).fill(p));
const HEAT=[{y:37,l:.45,e:'closed',dim:.42,v:.25,wv:.4},{y:31,l:.75,e:'half',dim:.16,v:.5,wv:.7},{y:27,l:1,v:.8,wv:1},{y:26,l:1.22,v:1.25,wv:1.4,hot:1,m:'smirk'}];
// ---- the last form (level 70). It has its own drawing, timelines, effects and sounds; nothing here is shared with the other forms. ----
const mkLast=V=>{ // V 0: the last form, 1: the secret one
const {abs,min,max,floor,round,hypot,atan2,sqrt,pow}=Math,C=BC; // the head sits in the middle of the sheet
// ---- tools: curves through points (any number of values each), sprites as rows, painted shapes
const curve=(P,n=8)=>{const o=[],m=P.length;for(let i=0;i<m-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(m-1,i+2)];for(let k=0;k<n;k++){const t=k/n;o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)))}}o.push(P[m-1]);return o};
const LET=new Map(),rows=(g,x,y,R,M,fl)=>{let p=LET.get(R);if(!p){p=[];p.w=0;R.split('/').forEach((r,j)=>{p.w=max(p.w,r.length);for(let i=0;i<r.length;i++)if(r[i]!=='.')p.push([i,j,r[i]])});LET.set(R,p)}x=round(x);y=round(y);for(const [i,j,c] of p)if(M[c])g.set(x+(fl?p.w-1-i:i),y+j,M[c])};
const sc=t=>{t=((t%1)+1)%1*2-1;return sqrt(max(0,1-t*t))}; // one scallop for every whole number
// paints what inn(x,y) says is inside: x and y in pixels from the middle; inn gives back anything true, which col gets along with the distance to the edge
const paint=(g,x0,y0,x1,y1,inn,edge,col)=>{const m=g.mask(),D=[];x0=max(-C,floor(x0));y0=max(-C,floor(y0));x1=min(BW-C-1,Math.ceil(x1));y1=min(BW-C-1,Math.ceil(y1));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const q=inn(x+.5,y+.5);if(q){const n=(y+C)*BW+x+C;m[n]=1;D[n]=q}}
 const out=[];for(let y=y0+C;y<=y1+C;y++)for(let x=x0+C;x<=x1+C;x++){const n=y*BW+x;if(m[n]&&(m[n-1]||0)+(m[n+1]||0)+(m[n-BW]||0)+(m[n+BW]||0)<2)out.push(n)}for(const n of out)m[n]=0;
 m.b=[x0+C,y0+C,x1+C,y1+C];const d=g.dist(m);for(let y=y0+C;y<=y1+C;y++)for(let x=x0+C;x<=x1+C;x++){const n=y*BW+x;if(m[n])g.c[n]=d[n]<=1.1?(edge.call?edge(D[n]):edge):col(D[n],d[n],x-C,y-C)}return m};
// hair, braids and ribbon: every lock is a curve of [x, y, half width], and the light runs along it. K0 = e edge, d line between two locks, s shade, h hair, l light, L glint
const EDGE=new Set(),fade=(c,K0,n)=>{const q=mix(c,K0.to,n*.14);if(c===K0.e)EDGE.add(q);return q}; // EDGE: every colour that draws a line, see cut
const hair=(g,L,K0)=>{const n=BW*BW,id=new Uint8Array(n),Q=new Float32Array(n),T=new Float32Array(n),U=new Float32Array(n),m=g.mask();let X0=BW-2,X1=1,Y0=BW-2,Y1=1;
 L.forEach((P,k)=>{const W0=curve(P,10),N=W0.length;let t=0;for(let i=0;i<N-1;i++){const a=W0[i],b=W0[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy);if(l<.01)continue;const nx=dy/l,ny=-dx/l,sg=nx*-.6+ny*-.8>=0?1:-1;
  for(let f=0;f<1;f+=.5/l){const x=C+a[0]+dx*f,y=C+a[1]+dy*f,w=max(.55,a[2]+(b[2]-a[2])*f),z=t+l*f;for(let j=-w;j<=w;j+=.4){const X=floor(x+nx*j),Y=floor(y+ny*j);if(X<1||Y<1||X>BW-2||Y>BW-2)continue;const q=Y*BW+X;m[q]=1;id[q]=k+1;Q[q]=j/w*sg;T[q]=z;U[q]=(i+f)/N;if(X<X0)X0=X;if(X>X1)X1=X;if(Y<Y0)Y0=Y;if(Y>Y1)Y1=Y}}t+=l}});
 for(let z=0;z<2;z++)for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const q=y*BW+x,o=m[q-1]+m[q+1]+m[q-BW]+m[q+BW];if(m[q]){if(o<2)m[q]=0}else if(o>2){const i=m[q-1]?q-1:q+1;m[q]=1;id[q]=id[i];Q[q]=-.6;T[q]=T[i];U[q]=U[i]}}
 m.b=[X0,Y0,X1,Y1];const d=g.dist(m);for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const q=y*BW+x;if(!m[q])continue;const k=id[q],e=Q[q],P=L[k-1],u=U[q],under=i=>id[i]&&(id[i]<k||(id[i]===k&&T[i]<T[q]-5)),c=d[q]<=1.1?K0.e:under(q-1)||under(q+1)||under(q-BW)||under(q+BW)?K0.d:P.col?P.col(T[q],e,u):e<-.5?K0.s:e>.12&&e<.72?e>.3&&((u>.2&&u<.34)||(u>.52&&u<.6))?K0.L:K0.l:K0.h;g.c[q]=K0.to&&u>K0.at?fade(c,K0,min(5,Math.ceil((u-K0.at)*11))):c}};
// the spark colours she wears run along the edge of what is behind her
const glint=(g,Q,ph)=>{const E=[],k=Q.length;for(let n=BW;n<g.c.length-BW;n++)if(g.c[n]&&(!g.c[n-1]||!g.c[n+1]||!g.c[n-BW]||!g.c[n+BW]))E.push([n,floor(hypot(n%BW-C,(n/BW|0)-C)/4-ph*.5)]);for(const [n,u] of E)g.c[n]=mix(g.c[n],Q[(u%k+k)%k],.9)};
// draws the right side on a sheet of its own and puts it on both sides
const twin=(g,draw)=>{const q=new G(BW);draw(q);for(let n=0;n<q.c.length;n++){const c=q.c[n];if(c){const x=n%BW,m=n-x+2*C-1-x;g.c[n]=c;if(2*C-1-x>=0)g.c[m]=c}}};
// ---- the first of the two
const FIRST=()=>{
const HR={e:'#a83264',d:'#cf4f80',s:'#e2608f',h:'#ff86ab',l:'#ffb0c8',L:'#ffe6ee'},SKY=['#ffc4e0','#f4a8e2','#d79af0','#b08eee','#8a84e6','#6c74d6','#5560ba'];
const GO={G:'#b9761f',g:'#ffcf4d',Y:'#fff6c4',o:'#eda436',r:'#f0245e',R:'#ff9ab8',q:'#c0164a',w:'#ffffff',W};
const FE=['#ffffff','#fff1f5','#ffdbe7','#ffc0d6','#ffa6c8','#efa0dc','#cf9cf0','#b096f2'],FK={e:'#8f6fd0',d:'#b48ae0'};
// what beats behind her: a few long curves, [x, y, half width]
const FT=[[[2.4,4.2,.9],[9,3.2,1.4],[15,-2,2.3],[19,-10,2.8],[21.8,-18,2.2],[24.4,-24,1],[25.2,-26.4,.5]],[[2.4,4.4,.9],[9.8,3.8,1.5],[16.8,-.4,2.5],[21.6,-6.6,2.6],[25.4,-14,1]],[[2.4,4.6,.8],[9,5,1.4],[16.2,2.6,2.3],[21.6,-1,2.1],[25.4,-5,.9]]];
const BW0=[[0,2.8],[2,2.8],[3,4.6],[5,4.2],[7,3.4],[9,3.4],[10,4.6],[11,6.2],[12.4,8.2],[14,10.2],[16,12.8],[18,16],[20,19.8],[21.6,23.2],[23,25.4],[27,26]],wide1=y=>{for(let i=1;i<BW0.length;i++)if(y<BW0[i][0]){const [p,q]=[BW0[i-1],BW0[i]];return lerp(p[1],q[1],(y-p[0])/(q[0]-p[0]))}return 26};
const berry=(g,x,y)=>rows(g,C+x-3,C+y-3,'..GDG../GgGgG../RPrrR../RryrR../.RrR.../..R....',{D:'#2f8f5b',G:'#3f9f68',g:'#8adf9c',R:'#b81f4a',P:'#ff9aa8',r:'#f4476b',y:'#ffe9a0'});
return({beat=0,fold=0,ph=0,eyes='open',len=1,sweep=-1,wear='',crown=1}={})=>{
 if(fold>=.5&&eyes!=='none')eyes='closed';
 const g=new G(BW),s1=sin(beat),HY=C-7+(s1>.78?1:0),hide=wear&&HIDE[wear.wear]||0,own=wear&&BACK[wear.back],top=crown&&(!(wear&&wear.wear)||hide&32),late=own&&STRAP[wear.back],back=()=>own(g,{x:C,y:C-7,r:8.4,wind:-2.6,ph}),sway=sin(ph*.5)*.6;
 const wings=()=>twin(g,g=>{const a=fold*.9-s1*.045,k=1-fold*.42,ca=cos(a)*k,sa=sin(a)*k,L=FT.map(P=>P.map(([x,y,w])=>[4+(x-4)*ca-(y-4)*sa,4+(x-4)*sa+(y-4)*ca,w])).reverse();L.forEach(P=>{P.col=(t,e,u)=>{const c=FE[max(0,min(7,floor(u*8.2-.6-(e>.3?.7:0)+(e<-.4?.8:0))))];return sweep>=0&&abs(u-sweep)<.1?mix(c,W,.75):c}});hair(g,L,FK)});
 // folded in
 const cocoon=()=>{const br=sin(ph*.3)*.4,B=y=>(13.2+br)*pow(max(0,cos(cl((y-9)/(y<9?9.6:15.8),-1)*PI/2)),.72);for(const s of [1,-1])paint(g,-15,1,15,26,(x,y)=>{const X=x*s,q=2+(s<0?0:1.4),D=hypot(X-10.4,(y-.4)*.92),a=atan2(y-.4,10.4-X)*180/PI;return y>2.2-abs(x)*.12&&X>=-min(q,B(y)*.8)&&X<=B(y)&&[a,D]},FK.e,([a,D])=>{const f=a/18,r1=6.8+1.2*sc(f),r2=12.8+1.5*sc(f+.5),q=(f%1+1)%1,q2=((f+.5)%1+1)%1,near=v=>v<.13||v>.92;if(D<r1)return D>r1-1.2?FE[3]:near(q)&&D>5?FE[2]:FE[0];if(D<r2)return D>r2-1.2?FE[5]:near(q2)&&D>10?FE[4]:D<9.6?FE[1]:FE[2];return near(q)?'#928eee':FE[min(7,4+floor((D-r2)/2.2))]})};
 if(own&&!late)back();else if(!own&&fold<.5){wings();if(wear&&wear.tint)glint(g,wear.tint,ph)}
 if(late)back();
 // the gown
 if(fold>=.5){cocoon();if(!own&&wear&&wear.tint)glint(g,wear.tint,ph)}else{
 paint(g,-27,0,27,26,(x,y)=>{const v=(x-sway*.5*cl((y-8)/14))/wide1(y)/(y>9?.8+.2*len:1),h=23.9-1.6*v*v+1.9*(sc(v*2.5+.5)-.5)-y;return y>=0&&abs(v)<=1&&(y<13||h>=0)&&[v,x,y,h]},([v,x,y])=>y<3?'#cf6a80':'#4f55b0',([v,x,y,h],d,X,Y)=>{if(y<3)return'#ffe0da';if(y<9)return abs(x)<1&&y>4?'#ffe9a0':y<4?W:x<0?'#ffb3d2':'#f79cc8';if(h<3&&d<3.2)return d<2.1?W:'#ffcf4d';const f=cos(v*PI*2.5),k=(y-9)/15*6.6-f*.7-(v<0?.4:-.3),n=floor(k),q=k-n;return SKY[max(0,min(6,n+(q>.72&&(X+Y)&1?1:0)))]});
 for(const [x,y,i] of [[-5,14.6,0],[6.4,16,3]]){const t=(ph*.35+i)%6;rows(g,C+x-3+sway*.4,C+y-3,t<4.6?'...s.../...s.../..sWs../ssWWWss/..sWs../...s.../...s...':'......./...s.../...s.../.ssWss./...s.../...s.../.......',{s:'#fff0a8',W})}
 for(const [x,y] of [[0,17],[-10.4,18.4],[10.6,18.4],[2.4,12.4]])g.set(C+x+sway*.3,C+y,W);
 for(const [x,y] of [[-15,20.6],[-5.6,20.6],[4.6,20.6],[14,20.6]])berry(g,x,y);
 // shoulders and waist
 for(const s of [-1,1]){g.lay(g.disc(g.mask(),C+s*5,C+4.4,2.5),'#a9b4ea',W,1)}
 g.rect(C-4,C+7,8,2,'#f2b93c');g.rect(C-4,C+7,8,1,'#fff0a0');rows(g,C-3,C+6,'.GG.GG./GrRGrrG/GrrrrrG/.GrrrG./..GrG../...G...',{...GO,r:FOUR[floor(ph*.25)%4]});
 }
 // head and face
 g.lay(g.disc(g.mask(),C,HY,8.4),'#cf6a80','#ffd6d2');g.fill(g.disc(g.mask(),C-.5,HY-.4,7.1),'#ffe8e2');g.fill(g.disc(g.mask(),C,HY+.6,6.6,6),'#fff6f0');
 const ey=HY-1;for(const x of [C-5,C+3]){if(eyes==='closed'||eyes==='none'){g.rect(x,ey+1,2,1,K);g.set(x-1,ey+2,K);g.set(x+2,ey+2,K)}else if(eyes==='burn')rows(g,x-1,ey,'h.hh/hhhh/.hh.',{h:'#f0245e'});else{g.rect(x,ey,2,3,K);g.set(x+1,ey,W);if(eyes==='glare')g.rect(x,ey-2,2,1,'#cf4f78')}g.rect(x<C?x-1:x+1,ey+3,2,1,'#ff9db4')}
 g.set(C-2,ey+4,'#cf4f78');g.set(C+1,ey+4,'#cf4f78');g.rect(C-1,ey+5,2,1,'#cf4f78');
 if(!(hide&16)){rows(g,C-10,HY-10,['......eeeeeeee......','....eehhhhhhhhee....','..eehhhhhhhhhhhhee..','..ehhllhhhhhhhhhhe..','.ehhlLLlhhhhhhllhhe.','.ehlLLlhhhsshhhlhhe.','ehhlLlhhhseeshhhlhhe','ehhllhhse..eshhhlhhe','ehhlhse......eshhlhe','ehle............elhe','ehhe............ehhe','.ehe............ehe.','.ehe............ehe.','.ehe............ehe.','.ehhe..........ehhe.','..ehhe........ehhe..','..ehLhe......ehLhe..','...ehhe......ehhe...','....ee........ee....'].join('/'),HR);bloom(g,C-7,HY-5,2.6,W,'#e58fb4','#ffc94d',.6)}
 if(top)rows(g,C-11,HY-22,['........qq..qq........','.......qRRqqrrq.......','.......qRrrrrrq.......','GG.....qrrrrrrq.....GG','GYG.....qrrrrq.....GgG','GYgG.....qrrq.....GggG','.GYgG....GqqG....GggG.','.GYggG..GYggoG..GgggG.','..GYggGGYgggggGGgggoG.','..GYYgggggggggggggoG..','..GGwwggwwggwwggwwGG..','...GGGGGGGGGGGGGGGG...'].join('/'),GO);
 if(wear){const hd={x:C,y:HY,r:8.6,ex:C-5,X2:C+3,ey,h:3,fx:C,fy:HY+1,wind:-1.57,ph,wE:2,dark:0,tale:true};if(FACE[wear.face])FACE[wear.face](g,hd);if(WEAR[wear.wear])WEAR[wear.wear](g,hd)}
 return g}};
// ---- the other one
const SECOND=()=>{
const E1='#5650c4',E2='#3a2f86',CL={e:'#8f84dc',S:'#c6bef7',i:'#aca3ec'},PF=[['#cdc5f8','#e4defd','#f6f3ff',W],['#dcc3f4','#f0d9f9','#fceefc',W],['#eab6e4','#fbcfea','#ffe6f4',W]];
const AU=['#ffd3ec','#ecc8fa','#cdbafb','#aeb2f8','#96c4f5','#8edcec','#9ceedd','#d9fff4'];
const GW=[[0,2.4],[2,2.4],[3,3.8],[5,3.4],[7,2.6],[8.4,2.8],[10,4.4],[12,6.4],[14,8.4],[16,10.2],[18,11.4],[20,12],[24,12]],wide1=y=>{for(let i=1;i<GW.length;i++)if(y<GW[i][0]){const [p,q]=[GW[i-1],GW[i]];return lerp(p[1],q[1],(y-p[0])/(q[0]-p[0]))}return 12};
return({beat=0,fold=0,ph=0,eyes='open',len=1,sweep=-1,wear='',crown=1}={})=>{
 if(fold>=.5&&eyes!=='none')eyes='closed';
 const g=new G(BW),shut=fold>=.5,HY=C-7,hide=wear&&HIDE[wear.wear]||0,own=wear&&BACK[wear.back],top=crown&&(!(wear&&wear.wear)||hide&32),late=own&&STRAP[wear.back],back=()=>own(g,{x:C,y:C-7,r:8.4,wind:-2.6,ph}),sway=sin(ph*.5)*.6;
 // what carries her: thick below, thin at the ends; folded in it closes around her
 const angle=a=>atan2(sin(a),cos(a)),lean=shut?0:.56*(1-fold*2),mx=shut?0:1.4*(1-fold*2),end=shut?9:min(3.1,2.14+fold*2.6),arc=()=>{const rock=.045*sin(beat-.8)-lean,R=shut?21.6:23.6,my=shut?-2.4:-3,T0=10.4+fold*12,low=shut?0:max(0,.4-fold*2.4);
  paint(g,-27,-29,27,25,(x,y)=>{const D=hypot(x-mx,y-my);if(D>R)return 0;const t=angle(atan2(x-mx,y-my)+rock),z=abs(t)/(t<0?end-low:end);if(z>=1)return 0;const T=shut?R:T0*pow(cos(z*PI/2),t<0&&!shut?.52:.86);return D>=R-T&&[t,D,(R-D)/T,z]},E1,([t,D,q,z],d)=>{let k=shut?abs(t)/PI*7.6:z*7.6+(q-.5)*.9;for(const [a,r,w] of [[-.95,3.6,2.1],[.62,3.4,1.7],[1.32,2.8,1.4],[-1.7,2.4,1.1],[-.3,8,2.4],[.9,9.6,1.8]])if(hypot(angle(t-a)*(R-r),R-D-r)<w)k+=1.3;const c=!shut&&q>.74&&z<.86?W:AU[max(0,min(7,floor(k)))];return sweep>=0&&abs((shut?abs(t)/PI:z)-sweep)<.09?W:c})};
 const puff=(L,q,e)=>{const m=g.mask(),P=L.map(([x,y,r,z],i)=>[C+x+sin(ph*.3+i*1.7+q)*.3,HY+y+cos(ph*.27+i*2+q)*.3,r,z]);for(const [x,y,r] of P)g.disc(m,x,y,r);g.lay(m,e,CL.S,1);for(const [x,y,r,z] of P){const [n,a,b,c]=PF[z];g.fill(g.disc(g.mask(),x,y,r-.7),n);g.fill(g.disc(g.mask(),x-.4,y-.5,r-1.3),a);g.fill(g.disc(g.mask(),x-.7,y-.9,r-2),b);g.fill(g.disc(g.mask(),x-1.1,y-1.4,r-3),c)}};
 arc();if(!own&&wear&&wear.tint)glint(g,wear.tint,ph);if(own&&!late)back();
 if(!shut)puff([[14.6,14.4,2.8,0],[10,16.6,3.6,1]].map(([x,y,r,z])=>[x,y+7,r,z]),2,CL.e);
 if(crown&&(!shut||top)){const a=end+lean-.045*sin(beat-.8),X=shut?0:mx+23*sin(a),Y=shut?-25:-3+23.4*cos(a);rows(g,C+X-5,C+Y-5,'....GG..../...GYgG.../...GYgG.../GGGGYgGGGG/GYYYWggggG/.GYYWgggG./..GYWggG../..GYggoG../.GYgGGgoG./.GGG..GGG.',{G:'#c98a2b',Y:'#fff6c4',W,g:'#ffe08a',o:'#f0b550'})}
 // the gown
 if(!shut){const w=sin(ph*.45)*.7,F=len-1,P=[[.2,1,2],[.2,3.4,2.4],[.1,7,2.4],[-1.6,10.8,4.8],[-6.6,15,6],[-13.6-F*3,18.8,4.7],[-20.4-F*5,20.6+w,2.8],[-24.4-F*5,18.8+w,1.5],[-26-F*5,16.6+w,.7]];P.col=(t,e,u)=>{if(u<.1)return'#ece6ff';const f=sin((e*2.2+u*3)*PI);return u<.4?(f>0?'#fff0fa':'#ffd6ef'):u<.66?(f>0?'#efe6ff':'#d6cbfb'):f>0?'#c4f4f0':'#a5e2f0'};hair(g,[P],{e:'#7a6cd0',d:'#a89ae8'});
  for(const [x,y,i] of [[-3.4,12.4,0],[-9,17,2],[-14,18,4],[-6.6,13.6,1],[-19,20.4,3]]){const t=(ph*.5+i*1.3)%6;t<2.4?twink(g,C+x,C+y,'#fff0b0',1):g.set(C+x,C+y,W)}}
 // sleeves
 if(!shut)puff([[-4.8,10.8,2.7,1],[4.8,10.8,2.7,1]],9,CL.e);
 if(late)back();
 if(!(hide&16)&&!shut)puff([[-20,5.4,2.2,2],[-22,1.6,2.8,1],[-20.8,-3,3.4,1],[-17,-6.4,3.8,0],[-12,-6.8,4.2,0]].map(([x,y,r,z],i)=>[x+sin(ph*.4+i*.5)*(1.1-i*.25),y+cos(ph*.35+i*.5)*(.8-i*.18),r,z]),13,CL.e);
 if(!(hide&16))puff([[-7.6,-3.6,5,0],[7.6,-3.6,5,0],[-8,2.8,4,2],[8,2.8,4,2],[0,-7.8,5.6,0]],0,CL.e);
 // head
 g.lay(g.disc(g.mask(),C,HY,8.4),'#9a8fdc','#ece6ff');g.fill(g.disc(g.mask(),C-.5,HY-.4,7.1),'#f6f2ff');g.fill(g.disc(g.mask(),C,HY+.6,6.6,6),'#fffcff');
 const ey=HY-1;for(const x of [C-5,C+3]){if(eyes==='closed'||eyes==='none'){g.rect(x,ey+1,2,1,E2);g.set(x-1,ey+2,E2);g.set(x+2,ey+2,E2)}else if(eyes==='burn')rows(g,x-1,ey,'h.hh/hhhh/.hh.',{h:'#e0489c'});else{g.rect(x,ey,2,3,E2);g.set(x+1,ey,W);if(eyes==='glare')g.rect(x,ey-2,2,1,'#7a62c8')}g.rect(x<C?x-1:x+1,ey+3,2,1,'#ffb3dd')}
 g.set(C-2,ey+4,'#8a5fc0');g.set(C+1,ey+4,'#8a5fc0');g.rect(C-1,ey+5,2,1,'#8a5fc0');
 if(!(hide&16)){for(const s of [-1,1])puff([[s*9.2,2.6,3,2],[s*9.4,-2.4,3.2,1]],4+s,CL.i);puff([[5.8,-6.6,3.6,0],[-6,-6.4,3.9,0],[-.2,-8.2,4,0]],7,CL.i)}
 if(!(hide&16))rows(g,C-12.5,HY-9,'..mmm../.mMmMm./ePpppqe/epypyqe/.epyqe./..eqe../...e...',{m:'#4fb8a8',M:'#a5f0dc',e:'#c060b8',P:'#ffe3f2',p:'#ff9fd4',q:'#e87cc4',y:'#fff0b0'});
 if(shut)puff([[-8.6,9.4,3.4,1],[8.6,9.4,3.4,1],[-3.4,10.6,3.8,2],[3.4,10.6,3.8,2]],11,CL.e);
 else rows(g,C-3.5,HY+9,'.GG.GG./GrRGrrG/GrrrrrG/.GrrrG./..GrG../...G...',{G:'#6a5cc8',R:W,r:FOUR[floor(ph*.25)%4]});
 if(wear){const hd={x:C,y:HY,r:8.6,ex:C-5,X2:C+3,ey,h:3,fx:C,fy:HY+1,wind:-1.57,ph,wE:2,dark:0,tale:true};if(FACE[wear.face])FACE[wear.face](g,hd);if(WEAR[wear.wear])WEAR[wear.wear](g,hd)}
 return g}};
// ---- colours of what happens around her: a line, light, one colour for each of the four lines, the ground of the flat pictures, what falls and what glitters
const INKL=V?'#4a43a8':'#a83264',GLD=V?'#eafcff':'#ffd257',FOUR=V?['#7fc8ff','#a98af5','#7fe6d0','#ffb3e0']:['#ff5c93','#4fc48a','#e8965a','#7fb8ff'],DK=V?'#5a5cc8':'#a56ad8',DL=V?'#8f9cf0':'#d79af0';
const FEA=V?['#ffffff','#e6fbff','#c4f4f0','#93ecdc','#8fd0f4','#a9a4f6','#c9b0fb','#ffc4e6']:['#ffffff','#fff1f5','#ffdbe7','#ffc0d6','#ffa6c8','#efa0dc','#cf9cf0','#b096f2'];
const PR=V?['#ffb3e0','#cbb0ff','#8f9cf6','#7fc8ff','#8fe6e0','#d9fff4']:['#ff9cc4','#ffc88f','#ffeb9a','#a9ecc8','#a9c4ff','#cf9cf0'];
for(const c of V?['#5650c4','#8f84dc','#aca3ec','#7a6cd0','#9a8fdc','#6a5cc8','#c060b8','#c98a2b']:['#8f6fd0','#b48ae0','#a83264','#4f55b0','#b9761f','#a9b4ea','#c0164a','#cf6a80','#e58fb4'])EDGE.add(c);
const draw1=(V?SECOND:FIRST)(),fig=(o={})=>{if(o.ball){const g=new G(BW);g.lay(g.disc(g.mask(),C,C,o.ball),GLD,W,1.6);return g}return draw1(o)};
// ---- around her. The stage is 56 wide, on most screens one sees more of it to the left and right
const heart=(a,r)=>[r*pow(sin(a),3),-r*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16],star=(a,r)=>{const q=r*(.8+.2*cos(5*a));return[sin(a)*q,-cos(a)*q]},wave=V?star:heart;
const GL=V?['..e.e../.eWehe./eWhhhhe/.ehhhe./.ehehe./..e.e..','..eee../.eWe.../eWhe..e/eWhheee/.ehhhe./..eee..','.eee./eWhhe/eWhhe/ehhhe/.eee.','...e.../..eWe../.eWhhe./.ehhhe./..eee..']:['.ee.ee./eWhehhe/ehhhhhe/.ehhhe./..ehe../...e...','...eeee/..eWhhe/.eWhhhe/.ehhhe./.ehee../.e.....','.eeeee./eWhhhhe/eccccce/ehhhhhe/.eeeee.','...e.../..eWe../.eWhhe./.ehhhe./..eee..'];
if(V)GL[0]='...e.../..eWe../eeWhhee/.eWhhe./.ehehe./.ee.ee.';
const FD=FOUR.map((c,i)=>({e:(V?['#3f6fd0','#6a4cc8','#2f9a8c','#c05aa8']:['#b3163f','#2f8f5b','#9a5a2c','#4a74c9'])[i],W:mix(c,W,.7),h:c,c:'#fff3e0'}));
// light behind her. In front of a scene it is only there while she moves, and one sees the scene through it
const glow=(g,k,o={})=>{if(o.scene&&!o.an)return;for(let y=-MY;y<S+MY;y++)for(let x=-6;x<S+6;x++){if(o.scene&&x+y&1)continue;const d=hypot(x-27.5,y-28)+((x+y)%2)*1.4;if(d<32*k)g.set(x,y,d<17*k?V?'#e4f6ff':'#fff3cf':d<25*k?V?'#e2e0ff':'#ffe4ee':V?'#ebe9ff':'#ffecf4')}};
// a ring around her; a 2 when it flares up
const halo=(g,x,y,r,t,a=1)=>{r+=9;for(let i=0;i<40;i++){const q=i/40*tau+t*.01,X=x+cos(q)*r,Y=y+sin(q)*r,c=PR[i%6];if(i%2){g.set(X,Y,c);continue}g.rect(X-.5,Y-.5,2,2,c);g.set(X-.5,Y-.5,W)}if(a>1)for(let i=0;i<20;i++){const q=i/20*tau-t*.012,l=i%2?4:9;for(let d=r+4;d<r+4+l;d++)g.set(x+cos(q)*d,y+sin(q)*d,V?W:mix(W,GLD,.8-(d-r)/20))}};
const ripple=(g,t,k=1)=>{for(let i=0;i<4;i++){const R=((t*.45+i*8.5)%34)+3,col=mix(BG,FOUR[i],(1-R/38)*.9*k);for(let a=0;a<tau;a+=.03)g.set(28+cos(a)*R,GR+6+sin(a)*R*.2,col)}for(let y=-3;y<=3;y++)for(let x=-26;x<=26;x++)if((x*x)/680+(y*y)/11<1&&(x+y&1||abs(x)<16&&abs(y)<2))g.set(28+x,GR+6+y,mix(BG,V?'#dcd6ff':'#ffd9e8',k))};
// one small thing for each of the four lines
const gems=(g,t,k=1)=>{for(let i=0;i<4;i++){const [x,y]=(V?[[-24,-21],[27,-20],[-28.5,8.6],[25,21]]:[[-22,6],[23,7],[-26,14.6],[26,15]])[i];rows(g,28+x*k-3.5,30+y*(V?.4+.6*k:1)+sin(t*.16+i*1.7)*1.2-3,GL[i],FD[i])}if(V)for(const [x,y,i] of [[-12,-22,0],[1,-25,2],[-15.6,0,4],[15.6,-12,1],[15,6,3],[-27,-10,5]]){const u=(t*.4+i*1.3)%6;u<2.4?twink(g,28+x,30+y,'#fff0b0',1):g.set(28+x,30+y,W)}};
let mc=null; // the spark colours she wears
const motes=(g,t,n,k=1,f=0)=>{const Q=mc||PR,R=rng(31);for(let i=0;i<n;i++){const u=(t*(.016+R()*.016)+R())%1,x=28+(R()-.5)*70+sin(t*.1+i)*2,y=GR+8-u*52;if((i%3===1)!==!!f||f&&!mc&&i%2)continue;const c=mix(BG,Q[i%Q.length],cl(mc?1.1-u*.6:(1.1-u)*k));if(i%4===0&&u<.7)rows(g,x-1,y-1,V?'.h./hWh/.h.':'h.h/hhh/.h.',{h:c,W});else{g.set(x,y,c);if(u<.4)g.set(x,y-1,c)}}};
const feather=(g,x,y,a,k)=>{const d=cos(a),e=sin(a);if(V){for(let i=-2;i<=2;i++){g.set(x+i,y,i?k:W);g.set(x,y+i,i?k:W)}return}for(let i=-3;i<=3;i++){g.set(x+d*i,y+e*i,i>1?mix(k,INKL,.25):W);if(abs(i)<3){g.set(x+d*i-e,y+e*i+d,k);if(i<1)g.set(x+d*i+e,y+e*i-d,k)}}};
const plume=(g,u,n=9)=>{const R=rng(17);for(let i=0;i<n;i++){const x=28+(R()-.5)*76,y=-10+u*(30+R()*34)+R()*8;if(y<GR+6)feather(g,x+sin(u*9+i)*3,y,sin(u*8+i)*.9,FEA[2+i%6])}};
const rings=(g,r,w=3)=>{for(let j=0;j<PR.length;j++){const R=r-j*w/2;if(R>2)for(let a=0;a<tau;a+=1/(R+8)){const [x,y]=wave(a,R*1.12);g.rect(28+x,28+y,1,1,PR[j])}}};
// a tap: light passes over her
const shield=(g,k)=>{for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++){const X=i*8+(j&1)*4,Y=j*6.4,D=hypot(X,Y);if(D<28&&abs(D-k*32)<5)rows(g,27+X,27+Y,V?'.h./hWh/.h.':'h.h/hhh/.h.',{h:D<k*32?FOUR[(i+j+12)%4]:W,W})}for(let a=0;a<tau;a+=.02){const c=PR[floor((a/tau+k*.5)%1*6)];g.set(28+cos(a)*29.5,28+sin(a)*29.5,mix(BG,c,1-k*.5));if(sin(a*2+k*5)>.2)g.set(28+cos(a)*28.5,28+sin(a)*28.5,mix(W,c,.4))}for(let a=-2.7;a<-2;a+=.03)for(const r of [25.5,26.5])g.set(28+cos(a)*r,28+sin(a)*r,W)};
const spiral=(g,k,n=46)=>{for(let i=0;i<n;i++){const u=(i/n+k)%1,r=44*(1-u)**1.2+3,a=i*2.4+u*5+k*3;if(i%5===0)rows(g,27+cos(a)*r,29+sin(a)*r*.8,V?'.h./hWh/.h.':'h.h/hhh/.h.',{h:PR[i%6],W});else g.rect(28+cos(a)*r,30+sin(a)*r*.8,u>.6?1:2,u>.6?1:2,PR[i%6])}};
const cracks=(g,k)=>{const R=rng(23);for(let i=0;i<11;i++){let a=i/11*tau+R()*.3,x=28,y=27;for(let d=0;d<34*k;d++){a+=(R()-.5)*.5;x+=cos(a);y+=sin(a);g.set(x,y,d<20*k?W:PR[i%6]);if(d<9*k)g.set(x+1,y,W)}}};
// a flat picture of her: one colour, and the lines drawn in a second one
const light=(g,r)=>{if(r<4)return FX.star(g,28,28,r*2+3,{o:GLD,p:W});FX.star(g,28,28,r*2.2,{o:GLD,p:W});g.lay(g.disc(g.mask(),28,28,r),GLD,W,1)};
const solid=k=>()=>k,cut=(f,l)=>c=>EDGE.has(c)?l:f;
// the ground of the flat pictures; k 0 to 1 is how dark it gets
const dark0=(g,k,t=0)=>{const c=mix(BG,DK,k),q=mix(BG,DL,k);g.c.fill(c);g.bg=c;for(let y=-MY;y<S+MY;y++)for(let x=-MX;x<S+MX;x++){const d=hypot((x-27.5)*.8,y-28)+(x+y&1)*3;if(d<34)g.set(x,y,d<20?mix(q,c,.25):mix(q,c,.65))}const R=rng(41);for(let i=0;i<44;i++){const x=floor((R()-.5)*130)+28,y=floor(R()*70)-7,p=(t+floor(R()*20))%20;if(R()<k)p<4&&i%3===0?twink(g,x,y,V?'#d9f6ff':'#fff0b8',1):g.set(x,y,p<10?W:mix(c,W,.6))}};
// ---- timelines. Each frame is a function of what is around it: g stage, t clock, o what she wears ----
const put=(g,f,o={},x=28,y=30,sx=1,sy=1,tint=null)=>place(g,fig(f),x,y,sx,sy,tint);
const eyesAt=(g,c)=>{for(const x of [23.5,32.5])heartAt(g,x,V?23.5:24.5,c,1,c)};
// one after the other, in the colours of the four lines
const four=(l,i,big)=>(g,t,o)=>{const c=mix(FOUR[i],W,big?.38:.5);g.c.fill(c);g.bg=c;FX.lines(g,mix(c,W,.55),18,40+i,28,28,14);for(let j=0;j<10;j++){const q=j/10*tau+i+(big?0:.2),r=big?31:35;rows(g,24.5+cos(q)*r*1.2,25+sin(q)*r,GL[i],{...FD[i],e:W})}place(g,body(l,9,{wind:UP,ph:t*.8,expr:'closed'}),big?30:32,big?32:31,big?1.06:1,big?1.06:1,c1=>mix(c1,W,big?.35:.12))};
// the other one has a middle part of her own
const moons=(i,big)=>(g,t)=>{dark0(g,1,t*3);const r=24+i*2.6-(big?1:0),c=[mix(DL,DK,.3),DL,mix(DL,W,.4),mix(DL,W,.8)][i];for(let y=-MY;y<S+MY;y++)for(let x=-8;x<S+8;x++){const d=hypot(x-27.5,y-27.5)+(x+y&1);if(d<r+3&&!(d>r&&x+y&1))g.set(x,y,c)}put(g,{beat:.8,ph:t,fold:[.85,.6,.3,0][i],eyes:'none'},{},28,30+(big?0:1),1,1,cut('#39328c',mix('#39328c',FOUR[i],.75)))};
const hold=(n,f)=>Array(n).fill(f),rep=(n,f)=>Array.from({length:n},(_,i)=>(g,t,o)=>f(g,t,o,i/(n-1||1),i));
const base=(g,t,o,e={})=>{glow(g,e.gl||1,o);ripple(g,t);if(e.hr)halo(g,28,28,e.hr,t);if(!e.nog)gems(g,t,e.gk||1);motes(g,t,e.mo||12)};
const fore=(g,t,n=16)=>motes(g,t,n,1,1);
const strike=[
 ...hold(2,(g,t,o)=>{base(g,t,o);put(g,{beat:t*.4,ph:t,eyes:'closed',wear:o.wear});fore(g,t)}),
 ...rep(3,(g,t,o,k)=>{glow(g,1-k*.5,o);ripple(g,t,1-k*.7);spiral(g,k*.5,30);put(g,{beat:1.5,ph:t,eyes:'glare',wear:o.wear,sweep:k},{},28,30-k*2,1-k*.06,1+k*.05)}),
 (g,t)=>{dark0(g,1,t);put(g,{fold:.85,ph:t,eyes:'none'},{},28,29,.6,.6,solid(W))},
 (g,t)=>{dark0(g,1,t);light(g,2)},
 (g,t)=>{dark0(g,1,t);FX.star(g,28,28,16,{o:GLD,p:W})},
 ...(V?[0,1,2,3].flatMap(i=>[moons(i,1),moons(i,0)]):['sun','run','gym','swim'].flatMap((l,i)=>[four(l,i,1),four(l,i,0)])),
 (g)=>{const c=mix(DL,W,.55);g.c.fill(c);g.bg=c;FX.lines(g,W,26,71,28,29,18);put(g,{beat:1.5,eyes:'burn'},{},28,30,.94,.94,cut(DK,mix(DK,W,.35)));eyesAt(g,W)},
 (g)=>{g.c.fill(DK);g.bg=DK;PR.forEach((k,i)=>FX.lines(g,k,5,80+i,28,29,20));put(g,{beat:1.5,eyes:'burn'},{},28,30,1,1,cut(W,mix(DL,W,.4)));eyesAt(g,V?'#e0489c':'#f0245e')},
 ...rep(6,(g,t,o,k)=>{glow(g,1.15,o);rings(g,12+k*46);ripple(g,t);halo(g,28,28,21+5*(1-k),t,2);plume(g,k*.5,14);gems(g,t,1.35-k*.35);put(g,{beat:1.5-k,ph:t,eyes:'burn',sweep:k,len:1.12-k*.1,wear:o.wear},{},28,30,1.08-k*.08,1.08-k*.08,k<.2?c=>mix(c,W,.4):null);fore(g,t,24)}),
 ...rep(7,(g,t,o,k)=>{base(g,t,o,{mo:26});plume(g,.5+k*.5,14);put(g,{beat:t*.4,ph:t,eyes:k<.5?'glare':'open',wear:o.wear});fore(g,t,26)})];
const feed=[
 ...rep(6,(g,t,o,k)=>{base(g,t,o,{nog:1});spiral(g,k,34+k*20);put(g,{beat:-1.5*k,ph:t,eyes:'closed',fold:k*.35,wear:o.wear})}),
 (g,t,o)=>{glow(g,.7,o);ripple(g,t);put(g,{fold:.8,ph:t,eyes:'none',wear:o.wear},{},28,30,1,1,c=>mix(c,W,.45))},
 (g,t,o)=>{glow(g,.5,o);ripple(g,t);put(g,{ball:7});FX.star(g,28,30,14,{o:GLD,p:W})},
 (g)=>{const c=V?'#dfe6ff':'#ffdcea';g.c.fill(c);g.bg=c;FX.lines(g,W,20,61,28,29,14);put(g,{beat:1.5,eyes:'burn'},{},28,30,.96,.96,cut(DL,W))},
 ...rep(6,(g,t,o,k)=>{base(g,t,o,{hr:21+4*(1-k),mo:28});rings(g,10+k*36,2);put(g,{beat:1.5-k*1.5,ph:t,eyes:k<.6?'burn':'open',sweep:k,wear:o.wear},{},28,30,1.06-k*.06,1.06-k*.06);fore(g,t,28)}),
 ...hold(4,(g,t,o)=>{base(g,t,o,{mo:24});put(g,{beat:t*.4,ph:t,wear:o.wear});fore(g,t,24)})];
const tap=[
 (g,t,o)=>{base(g,t,o);put(g,{beat:t*.4,ph:t,eyes:'closed',wear:o.wear});shield(g,.08)},
 ...rep(5,(g,t,o,k)=>{base(g,t,o);put(g,{beat:t*.4,ph:t,eyes:'closed',wear:o.wear,sweep:k});shield(g,.25+k*.75)}),
 ...hold(3,(g,t,o)=>{base(g,t,o);put(g,{beat:t*.4,ph:t,wear:o.wear});fore(g,t)})];
// becoming her: she remembers who she was, the four sisters come together in one light, and it opens
// what she was a moment ago: a form of a path, or already the other one of the two
const was=(o,q)=>o.from[1]>9?(V?LAST:HID).fig({beat:.8,ph:q.ph,fold:q.len<.7?.85:0,eyes:q.expr==='closed'?'closed':'open'}):body(o.from[0],o.from[1],q);
const evolve=[
 ...rep(6,(g,t,o,k,i)=>{dark0(g,k,t);place(g,was(o,{wind:UP,ph:t*.8,expr:i%2?'closed':'glare',len:1-k*.4}),28+(i%2?1:-1),o.from[1]>9?30:28,1,1,c=>mix(c,W,k*.5))}),
 ...rep(4,(g,t,o,k)=>{dark0(g,1,t);place(g,was(o,{wind:UP,ph:t*.8,len:.6-k*.4,expr:'closed'}),28,28,1-k*.7,1-k*.7,solid(W))}),
 ...rep(13,(g,t,o,k,i)=>{dark0(g,1,t);light(g,2+k*2);for(let j=3;j>=0;j--){const n=i-j;if(n<0||n>8||n>=o.from[1])continue;const u=(j+.3)/4,s=n%2?1:-1,z=.58-u*.33;place(g,body(o.from[0],n,{wind:s<0?UP:-.55,ph:i,expr:'closed'}),28+s*20*(1-u*u)*(n%4<2?1:.85),28+sin(n*2.2)*15*(1-u),z,z,c=>mix(c,W,u*.75))}}),
 ...rep(4,(g,t,o,k,i)=>{dark0(g,1,t);light(g,4+k);['sun','run','gym','swim'].forEach((l,j)=>{const q=j/4*tau+PI/4+k*.9,R=27-k*15,z=.5-k*.16;place(g,body(l,9,{wind:UP,ph:t*.8,expr:'closed'}),28+cos(q)*R*.95,29+sin(q)*R*.8,z,z,c=>mix(c,W,k*.6))})}),
 ...rep(5,(g,t,o,k)=>{dark0(g,1,t);for(let j=0;j<4;j++)for(let d=0;d<22;d++){const q=j/4*tau+2+k*2.4,R=26*(1-k)+d*1.2,z=d<7?2:1;g.rect(28+cos(q+d*.06)*R,28+sin(q+d*.06)*R,z,z,mix(mix(FOUR[j],W,.25),DK,d/24))}light(g,5+k*3)}),
 ...rep(4,(g,t,o,k,i)=>{dark0(g,1,t);light(g,[8,5,3,1.5][i])}),
 ...rep(8,(g,t,o,k)=>{dark0(g,1,t);const c=V?'#eefaff':'#fff4f8';for(let y=-MY;y<S+MY;y++)for(let x=-MX;x<S+MX;x++){const d=hypot(x-27.5,y-28)+(x+y&1)*1.5,r=46*k*k+8;if(d<r)g.set(x,y,mix(c,DL,cl(d/r*1.1-.45)))}put(g,{beat:k*3,fold:.9*(1-k*1.2),eyes:'none'},{},28,30,.55+k*.35,.55+k*.35,k<.7?solid(DK):cut(DK,mix(DK,DL,.6)))}),
 ...rep(4,(g,t,o,k,i)=>{const c=V?'#eefaff':'#fff4f8';g.c.fill(c);g.bg=c;put(g,{beat:3,eyes:'none'},{},28+(i%2?1:-1),30,.92,.92,cut(DK,mix(DK,DL,.6)));cracks(g,.25+k*.75)}),
 (g)=>{g.c.fill(W);g.bg=W;FX.lines(g,DL,28,91,28,29,18);put(g,{beat:1.5,eyes:'burn'},{},28,30,.96,.96,cut(DK,mix(DK,W,.35)));eyesAt(g,W)},
 (g)=>{g.c.fill(DK);g.bg=DK;PR.forEach((k,i)=>FX.lines(g,k,6,95+i,28,29,19));put(g,{beat:1.5,eyes:'burn'},{},28,30,1,1,cut(W,mix(DL,W,.4)));eyesAt(g,V?'#e0489c':'#f0245e')},
 ...rep(10,(g,t,o,k)=>{glow(g,1.2,o);rings(g,10+k*60,4);ripple(g,t);halo(g,28,28,21+7*(1-k),t,2);plume(g,k*.6,20);gems(g,t,1.5-k*.5);put(g,{beat:1.5-k*1.5,ph:t,eyes:'burn',sweep:(k*2)%1,len:1.15-k*.13},{},28,30,1.12-k*.12,1.12-k*.12,k<.25?c=>mix(c,W,.5-k*2):null);fore(g,t,30)}),
 ...rep(14,(g,t,o,k)=>{base(g,t,o,{mo:30});plume(g,.6+k*.4,20);put(g,{beat:t*.4,ph:t,eyes:k<.4?'glare':'open'});fore(g,t,30)})];
// standing still, by heat
const idle=(g,t,o,h)=>{
  if(h===0){ripple(g,t*.3,.4);put(g,{fold:.85,beat:t*.12,ph:t*.3,len:.7,wear:o.wear},{},28,30+(V?sin(t*.12)*.9:0),1,1,c=>mix(c,V?'#c9c6dc':'#dcb8cc',.36));motes(g,t*.4,8,.6);return}
  if(h===1){glow(g,.8,o);ripple(g,t*.6,.6);gems(g,t*.6);motes(g,t*.6,8);put(g,{beat:t*.25,ph:t*.6,fold:.12,len:.85,wear:o.wear},{},28,30,1,1,c=>mix(c,V?'#c9c6dc':'#dcb8cc',.2));return}
  const v=h===3?.55:.4,b=sin(t*v*.5);base(g,t,o,{mo:h===3?28:14,gl:h===3?1.1:1});if(h===3){const r=((t*1.4)%34)+16;for(let a=0;a<tau;a+=.02)if(floor(a*8)%2){const [x,y]=wave(a,r*1.1);g.set(28+x,28+y,mix(BG,PR[floor(a/tau*6)],cl(1.4-r/38)))}plume(g,(t*.016)%1,9)}
  put(g,{beat:t*v,ph:t,len:h===3?1.08:1,eyes:t%31>28?'closed':h===3?'burn':'open',wear:o.wear,sweep:(t%46)/18<1?(t%46)/18:-1},{},28,30+(V?b*1.1:0));fore(g,t,h===3?28:14)};
const AN={strike,feed,evolve,tap};
// the levels just before it: one more light joins the stage each time
const near=(g,n,t)=>{for(let i=0;i<n;i++){const X=[7,48,17,38][i]+round(sin(t*.05+i)),w=3+i%2;for(let y=-MY;y<GR+1;y++)for(let x=-w;x<=w;x++)if((x+y+(t>>2))%2===0&&abs(x)<=w-(y%7===0?1:0))g.set(X+x,y,mix(BG,FOUR[i],.2+.12*sin(t*.1+i)))}feather(g,28+sin(t*.09)*18,((t*.35)%60)-8,sin(t*.12),FEA[n+1])};
// loose light over the whole screen, beyond the stage. k runs 0 to 1.
function sky(cx,w,h,ox,oy,k){cx.clearRect(0,0,w,h);const R=rng(3),far=hypot(max(ox,w-ox),max(oy,h-oy)),px=(x,y,s,c)=>{cx.fillStyle=c;cx.fillRect(round(x),round(y),s,s)},spr=(x,y,D,c)=>D.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')px(x+i-r.length/2,y+j-D.length/2,1,r[i]==='W'?W:c)});
  if(k<.08){cx.fillStyle=(V?'rgba(226,240,255,':'rgba(255,240,228,')+(.75-k*9)+')';cx.fillRect(0,0,w,h)}
  const r=far*min(1,k*2.2);if(k<.5)for(let j=0;j<6;j++){const q=(r-j*2)*1.15;if(q>4)for(let a=0;a<tau;a+=1.4/max(20,r)){const [x,y]=wave(a,q);cx.globalAlpha=cl(1-k*2);px(ox+x,oy+y,1,PR[j])}}
  for(let i=0;i<54;i++){const s=.5+R()*.8,u=cl(k*1.25*s),X=R()*w+sin(u*9+i)*5,Y=-10+u*(h*(.5+R()*.8)+10),c=FEA[2+i%6];cx.globalAlpha=cl((1-k)*3);if(V||i%3===0){spr(X,Y,V?i%2?['..c..','..W..','cWWWc','..W..','..c..']:['.ccc.','cWc..','cW...','cWc.c','.ccc.']:['.c.c.','cWccc','ccccc','.ccc.','..c..'],c);continue}const q=sin(u*10+i)*.9;for(let d=-3;d<=3;d++)px(X+cos(q)*d,Y+sin(q)*d,1,d>0?c:mix(c,W,.5));for(let d=-1;d<=1;d++)px(X+cos(q)*d-sin(q),Y+sin(q)*d+cos(q),1,c)}
  for(let i=0;i<40;i++){const a=R()*tau,v=.3+R()*.7,d=far*v*(1-(1-cl(k*1.8))**2);cx.globalAlpha=cl(1-k*1.6);px(ox+cos(a)*d,oy+sin(a)*d,2,PR[i%6])}cx.globalAlpha=1}
return{name:V?'Reverie':'Everafter',fig,AN,idle,near,sky,tint(c){mc=c||null},skyAt:{strike:18,evolve:50}}};
const LAST=mkLast(0),HID=mkLast(1);
// how high and wide a form reaches: low moves her down on the stage, x to the side until her whole outline sits in the middle, n is how much of the stage has to be seen
const ROOM={},room=(line,f)=>{const k=nk(line,f);if(!NEWF[k])return null;if(!ROOM[k]){let up=0,a=BW,z=0;for(const ph of [2,12,22]){const c=body(line,f,{ph}).c;for(let n=0,first=1;n<c.length;n++)if(c[n]){if(first){up=Math.max(up,BC-(n/BW|0));first=0}const x=n%BW;if(x<a)a=x;if(x>z)z=x}}const low=cl(up-23,0,6);ROOM[k]={low,x:cl(Math.round(BC-6-(a+z)/2),-4,5),n:Math.max(46,56-(25+low-up)/.55)}}return ROOM[k]};
// draws one moment. o: line, f, to (next form), heat, wear, t (clock), p (a pose from ANIM)
function draw(o){const g=wide(),line=o.p&&o.p.ev&&o.toLine||o.line||'sun',{f=3,heat=2,wear='',t=0}=o,p=o.p,H=HEAT[p?2:heat],ff=p&&p.ev?(o.to??Math.min(9,f+1)):f,P=palOf(line,ff),sec=ff>6?o.second||'':'',nk=p&&p.ev?0:o.marks||0;
 const bob=p?0:sin(t*.42*(heat===3?1.6:1))*(heat===0?.4:1.4),q={x:33,y:H.y+bob,s:[1-bob*.012,1+bob*.012],w:UP+(p?0:sin(t*.3)*.08),l:H.l,e:H.e||(!p&&t%26>23?'closed':'open'),m:H.m||'',hot:H.hot,...(p||{})};if(q.x===undefined)q.x=33;q.x+=1+(o.dx||0);{const R=room(line,ff);if(R){q.y+=R.low;q.x+=R.x}}if(o.near)SP[10].near(g,o.near,t);const r=spec(line,ff).r;if(q.y+r*q.s[1]>GR+1)q.y=GR+1-r*q.s[1];
 if(q.im){const C=o.hit&&o.hit.im,[a,b]=C?q.im===1?[C[0],C[1]]:[C[2],C[3]]:q.im===1?[W,'#e8457d']:['#ff7fab',W];g.c.fill(a);g.bg=a;if(o.hit&&o.hit.pat)o.hit.pat(g,b,q,q.im);else FX.lines(g,b,q.im===1?26:20,q.im*7+3,q.x,q.y-2,17);place(g,body(line,ff,{wind:q.w,len:q.l,ph:t*.8,expr:'burn',wear}),q.x+(q.sh||0),q.y,q.s[0],q.s[1],()=>b);const z=Math.max(1,Math.round(r*.3)),fx=q.x+r*.25*q.s[0],k=a;for(const s of [-1,1]){heartAt(g,fx+s*r*.5*q.s[0]+.5,q.y+.5,k,1,k)}return g}
 if(!o.bare)shadow(g,q.x-1,Math.round((r+2)*(1-cl((GR-r-q.y)/46)*.75)));if(ff>7&&!o.bare&&heat)GROUND[line](g,q.x-1,t,P);
 if(q.ball){const m=g.disc(g.mask(),q.x-1,q.y,q.ball);g.lay(m,P.p,W,1.6);if(q.ball>8)FX.star(g,q.x-1,q.y,20,P);return g}
 if(q.sp)FX.speed(g,mix(P.l,BG,.35),9,Math.round(q.y)+3,q.sp);if(q.st)FX.star(g,q.x,q.y+(q.ev||q.y<30?0:3),q.st,P);if(q.r)FX.ring(g,q.x-1,q.r,P);if(q.k){if(p&&!p.ev&&ff>5)FIN[line](g,q.x,q.k,P);FX.shards(g,q.x,q.k,P)}
 if(!p||q.l>.9)crumbs(g,line,ff,q.x,q.y,q.w,q.l,t,heat===0&&!p?0:o.spark?16:q.hot?12:7,o.spark,sec);
 const tint=H.dim&&!p?c=>mix(c,'#d9b3b8',H.dim):q.fl?c=>mix(c,W,q.fl):null;orbit(g,q.x,q.y,r,nk,t,P,false,o.stars||0);place(g,body(line,ff,{second:sec,wind:q.w,len:q.l,wave:H.wv,ph:t*H.v,expr:q.e,mouth:q.m,wear,hot:q.hot}),q.x+(q.sh||0),q.y,q.s[0],q.s[1],tint);orbit(g,q.x,q.y,r,nk,t,P,true);if(o.spark&&(heat||p))glints(g,q.x,q.y,r,q.w,spec(line,ff).t[0][1]*q.l,t,o.spark);
 if(q.pu!==undefined)FX.pull(g,q.x,q.y,q.pu,P);return g}
// One frame as rows of colours ('shadow' marks the shadow, null is empty), MX and MY pixels larger than the stage on each side. For the last form (10) an is the animation's name and i its frame.
// o also takes toLine, spark (crumb colour), dx (moves it aside for a buddy) and near (the lights of levels 66 to 69).
function stage(o){
  let g;
  if(o.last){const Q=SP[o.last];g=wide();Q.tint(o.spark);const A=o.an&&Q.AN[o.an];if(A)A[Math.min(A.length-1,o.i)](g,o.t||0,o);else Q.idle(g,o.t||0,o,o.heat)}else g=draw(o);
  const b=[];for(let y=0;y<g.h;y++)b.push(g.c.slice(y*g.w,y*g.w+g.w));b.mx=MX;b.my=MY;
  if(g.bg)b.bg=g.bg;return b}
// A still figure without ground or crumbs, for small pictures. ink draws it as a flat shape.
for(const q of [LAST,HID])Object.assign(q,{snd:{strike:'z_break',feed:'z_open',evolve:'z_theme',tap:'z_tap',xp:'z_xp',level:'z_level'},face:[16,11],land:2.06,wait:2900,edge:['#FF9CC4','#FFD08F','#CBB0FF','#A5D8FF']});
const SP={10:LAST,11:HID};
function still(line,f,ink){const g=new G(S);if(f>9)place(g,SP[f].fig({beat:.8}),28,30);else if(NEWF[nk(line,f)]){const b=body(line,f,{ph:2});let a=BW,z=0,u=BW,w=0;for(let n=0;n<b.c.length;n++)if(b.c[n]){const i=n%BW,j=n/BW|0;a=Math.min(a,i);z=Math.max(z,i);u=Math.min(u,j);w=Math.max(w,j)}const k=Math.min(1,(S-2)/Math.max(z-a+1,w-u+1));place(g,b,28-((a+z+1)/2-BC)*k,28-((u+w+1)/2-BC)*k,k,k)}else{const q=spec(line,f),b=body(line,f,{ph:2}),k=f<2?1.5:1.08;place(g,b,28+q.t[0][1]*.32*k,28+q.t[0][1]*.2*k,k,k)}
  const o=[];for(let y=0;y<S;y++)o.push(g.c.slice(y*S,y*S+S).map(c=>c&&ink?ink:c));return o}
return{body,room,stage,still,ANIM,SP,NAMES,PAL,WEAR,G,mix,GR,F,HEAT,BW,MX,HIDE,FACE,BACK,STRAP,NEWF,EXT}})();
// Looks that do more than sit on Berry: outfits that move, buddies, auras, scenes, relics that grow in four stages, and what each adds to a strike.
// LX lists them. An effect gets the stage s, Berry's head q (x, y, r), the clock t, the strike frame i (-1 when none), the relic stage g and how far any animation has swung (r, 0 to 1).
// s.back draws behind what is there already, s.set in front of it.
// The wardrobe. Everything here was drawn for Berry. WEAR, FACE and BACK draw on Berry's own sheet g with the head h; look() adds what a thing does on the stage s.
const ART=(()=>{let WS=4; // how far the treasure on Berry's head has grown (1 to 4)
const {WEAR,FACE,BACK,STRAP,HIDE,G,mix,GR,BW,HEAT,F,PAL}=COMET,{sin,cos,PI,abs,min,max,floor,round}=Math,tau=PI*2,W='#ffffff',K='#4a1a3a',BG='#fff1f6';
const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>max(a,min(b,v)),fr=v=>v-floor(v),hxx=n=>fr(sin(n*12.9898)*43758.5453);
// ---- the stage: 56 by 56 with room around it (x -40 to 95, y -8 to 63), the ground starts at y 44. set draws in front, back only where nothing is yet.
class St{constructor(b){this.b=b;this.w=b[0].length;this.h=b.length}
 at(x,y){const r=this.b[floor(y)+this.b.my];return r&&r[floor(x)+this.b.mx]}
 set(x,y,k){x=floor(x)+this.b.mx;y=floor(y)+this.b.my;if(this.b[y]&&x>=0&&x<this.w)this.b[y][x]=k}
 back(x,y,k){x=floor(x)+this.b.mx;y=floor(y)+this.b.my;const r=this.b[y];if(r&&x>=0&&x<this.w)if(!r[x])r[x]=k;else if(k&&r[x]==='shadow')r[x]=mix(k,'#6a5aa0',.27)}
 rect(x,y,w,h,k,back){for(let j=0;j<h;j++)for(let i=0;i<w;i++)back?this.back(x+i,y+j,k):this.set(x+i,y+j,k)}
 disc(x,y,r,k,back,ry=r){for(let j=floor(y-ry);j<=y+ry;j++)for(let i=floor(x-r);i<=x+r;i++)if(((i+.5-x)/r)**2+((j+.5-y)/ry)**2<=1)back?this.back(i,j,k):this.set(i,j,k)}
 all(f){for(let y=-this.b.my;y<this.h-this.b.my;y++)for(let x=-this.b.mx;x<this.w-this.b.mx;x++){const k=f(x,y);if(k)this.back(x,y,k)}}}
// ---- shapes on Berry's sheet, in units of the head's radius around its middle
const U=(h,L)=>L.map(([x,y])=>[h.x+x*h.r,h.y+y*h.r]);
const pg=(g,h,L,e,f,rim=1)=>g.lay(g.poly(g.mask(),U(h,L)),e,f,rim),dk=(g,h,x,y,a,b,e,f,rim=1)=>g.lay(g.disc(g.mask(),h.x+x*h.r,h.y+y*h.r,a*h.r,b*h.r),e,f,rim),pt=(g,h,x,y,w,t,k)=>g.rect(h.x+x*h.r,h.y+y*h.r,w,t,k);
const dome=(g,h,b,kx=.98,ky=.95)=>{const m=g.mask();g.disc(m,h.x,b,h.r*kx,h.r*ky);for(let i=0;i<m.length;i++)if((i/BW|0)>=b)m[i]=0;return m},cap0=(g,h,y,kx,ky,e,f)=>{const b=round(h.y+h.r*y),m=dome(g,h,b,kx,ky);g.lay(m,e,f);return[b,m]};
const curve=(P,n=8)=>{const o=[],m=P.length;for(let i=0;i<m-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(m-1,i+2)];for(let k=0;k<n;k++){const t=k/n;o.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)))}}o.push(P[m-1]);return o};
const blob=(P,n=6)=>{const o=[],m=P.length;for(let i=0;i<m;i++){const a=P[(i+m-1)%m],b=P[i],c=P[(i+1)%m],d=P[(i+2)%m];for(let k=0;k<n;k++){const t=k/n;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)))}}return o};
// a strand along points [x, y, width], in pixels
const strand=(g,P,e,f,rim=1)=>{const m=g.mask();for(const [x,y,w] of curve(P,10))g.disc(m,x,y,max(.6,w));g.lay(m,e,f,rim);return m};
const arc=(h,a,k=1)=>[h.x+cos(a)*h.r*k,h.y+sin(a)*h.r*k];
// ---- sprites written as rows of letters, '/' starts a row, '.' is empty. back draws behind.
const SP=new Map(),spr=(s,x,y,rows,pal,back,fl)=>{let p=SP.get(rows);if(!p){p=[];p.w=0;rows.split('/').forEach((r,j)=>{p.w=max(p.w,r.length);[...r].forEach((c,i)=>{if(c!=='.')p.push([i,j,c])})});SP.set(rows,p)}x=round(x);y=round(y);for(const [i,j,c] of p){const k=pal[c];if(k)back?s.back(x+(fl?p.w-1-i:i),y+j,k):s.set(x+(fl?p.w-1-i:i),y+j,k)}};
const rowsG=(g,x,y,rows,pal)=>spr(g,x,y,rows,pal);
// ---- little things that come back often
const HR=['h.h/hhh/.h.','.h.h./hWhhh/hhhhh/.hhh./..h..','.hh.hh./hWWhhhh/hWhhhhh/hhhhhhh/.hhhhh./..hhh../...h...'],hrt=(s,x,y,k,n=1,b=0)=>spr(s,x-[1.5,2.5,3.5][n],y-[1.5,2.5,3.5][n],HR[n],{h:k,W:n?W:k},b);
const blm=(g,x,y,r,k=W,e='#ff9cbd',m='#ffc94d',rot=0,n=5)=>{const q=g.mask();for(let i=0;i<n;i++){const a=rot-PI/2+i*tau/n;g.disc(q,x+cos(a)*r*.62,y+sin(a)*r*.62,r*(n>5?.42:.5))}g.lay(q,e,k);g.fill(g.disc(g.mask(),x,y,max(.9,r*.3)),m)};
const ros=(g,x,y,r,k='#ff7fab',e='#c9386f',l='#ffc4d9')=>{g.lay(g.disc(g.mask(),x,y,r),e,k,1);for(let a=0;a<7;a+=.45){const d=r*.72*(1-a/8.4);g.set(x+cos(a)*d,y+sin(a)*d,a<3.2?l:e)}};
const lf=(g,x,y,a,L,H,e='#2f8f5b',k='#8fe09a')=>{const P=[];for(const s of [-1,1])for(let i=0;i<=5;i++){const t=s<0?i/5:1-i/5,b=H*sin(PI*t);P.push([x+cos(a)*L*t-sin(a)*b*s,y+sin(a)*L*t+cos(a)*b*s])}g.lay(g.poly(g.mask(),P),e,k,.8)};
const PK=['#c9487f','#ff8fb8','#ffc4d9'],LI=['#9a78e0','#cdb0ff','#efe4ff'],bowT=(g,h,x,y,z,C=PK,tails=1)=>{const w=sin(h.ph)*.08;if(tails)for(const k of [-1,1])pg(g,h,[[x,y+.1*z],[x+k*.42*z,y+(1+w)*z],[x+k*.86*z,y+(.82+w)*z],[x+k*.2*z,y-.05*z]],C[0],C[1],.9);for(const k of [-1,1]){pg(g,h,[[x,y],[x+k*.45*z,y-.6*z],[x+k*1.02*z,y-.64*z],[x+k*1.18*z,y-.18*z],[x+k*1.02*z,y+.32*z],[x+k*.45*z,y+.26*z]],C[0],C[1],1);pg(g,h,[[x+k*.5*z,y-.4*z],[x+k*.92*z,y-.44*z],[x+k*.96*z,y-.2*z],[x+k*.5*z,y-.16*z]],C[2],C[2])}dk(g,h,x,y-.02*z,.26*z,.32*z,C[0],C[2],1)};
const star4=(s,x,y,k,n=1,b=0)=>{x=round(x);y=round(y);const p=(a,c,q)=>b?s.back(a,c,q):s.set(a,c,q);for(let i=1;i<=n;i++){p(x+i,y,k);p(x-i,y,k);p(x,y+i,k);p(x,y-i,k)}if(n>1)for(const [a,c] of [[1,1],[-1,1],[1,-1],[-1,-1]])p(x+a,y+c,k);p(x,y,W)};
const flo=(s,x,y,k,m='#ffc94d',b=0)=>spr(s,x-1,y-1,'.k./kmk/.k.',{k,m},b),petal=(s,x,y,n,b=0)=>spr(s,x,y,['pp./.pq','.p/pq','qp/.p'][n%3],{p:'#ffc4d9',q:'#ff8fb5'},b);
// flower on a stem: set is where to draw
const stemRose=(set,x,y,a,L,k='#ff7fab')=>{const dx=cos(a),dy=sin(a);for(let d=0;d<L;d++)set(x+dx*d,y+dy*d,d%5===3?'#8fe09a':'#4fae74');const X=x+dx*L,Y=y+dy*L;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<7)set(X+i,Y+j,i*i+j*j>4?'#c9386f':(i+j)&1?'#ffc4d9':k)};
// sky in soft bands, clouds and tulips for scenes
const skyP=(x,y,C,y1=34)=>{const v=(y+8)/(y1+8)*(C.length-1),i=max(0,min(C.length-2,floor(v)));return C[min(C.length-1,i+(v-i>((x*3+y*5)%7+7)%7/7?1:0))]},puff=(s,x,y,r,k=W)=>{for(const [a,b,z] of [[-1.1,.1,.72],[0,-.3,1],[1.1,.1,.76]])s.disc(x+a*r,y+b*r,r*z,k,1,r*z*.8)},tul=(s,x,y,k)=>{s.rect(x,y-4,1,5,'#5cc488',1);s.back(x-1,y-2,'#8fe09a');for(const [a,b] of [[-1,-7],[1,-7],[-1,-6],[0,-6],[1,-6],[-1,-5],[0,-5],[1,-5]])s.back(x+a,y+b,a<0&&b===-6?W:k)};
// bits that stream away behind Berry with the wind: draw(x, y, u, i), u 0 to 1
const flow=(q,t,n,v,sp,draw)=>{const R=rng(41);for(let i=0;i<n;i++){const u=fr(t*v+R()),a=(R()-.5)*2*sp,d=q.r*.7+u*36;draw(q.x+cos(q.w)*d-sin(q.w)*a,q.y+sin(q.w)*d*.7+cos(q.w)*a,u,i)}};
// ---- registers a look. fx: one function or several (s, q, t, i, g, r); crest: colour of the ring of light on a cheer; x: how far Berry steps aside; r: how far right it reaches
const LX={},HITS={},FXS={
 // a ring of light with hearts: medals' looks answer a cheer with it
 crest(s,q,t,i,g,r,k){const n=i-9;if(n<0||n>9)return;const R=q.r+4+n*4.2;for(let a=0;a<tau;a+=tau/(n<5?64:44)){const x=q.x+cos(a)*R,y=q.y+sin(a)*R*.86;s.rect(x,y,n<4?2:1,n<4?2:1,n<2?W:n<6?k:mix(k,BG,.5),1)}for(let j=0;j<8;j++){const a=j/8*tau+.2+n*.05,d=R+5;j%2?star4(s,q.x+cos(a)*d,q.y+sin(a)*d*.86,'#ffd257',n<6?2:1,1):hrt(s,q.x+cos(a)*d,q.y+sin(a)*d*.86,k,n<6?1:0,1)}},
 // a treasure that is fully grown always shows a ring of pearls
 master(s,q,t,k,R){const X=round(q.x),Y=round(q.y);for(let n=0;n<8;n++){const a=n/8*tau+t*.012;n%2?star4(s,X+cos(a)*R,Y+sin(a)*R,(t>>2)%8===n?W:'#ffd257',2,1):hrt(s,X+cos(a)*R,Y+sin(a)*R,(t>>2)%8===n?W:k||'#ff8fbb',1,1)}for(let n=0;n<48;n++){const a=n/48*tau+t*.012,x=X+cos(a)*R,y=Y+sin(a)*R;s.rect(x,y,2,2,(n+(t>>1))%12?'#ffe3ee':W,1);s.back(x+1,y+2,'#f0a9c4')}},
 // a new look arrives: petals and light run together, then open
 arrive(s,q,t,i,big,r,k){const n=big?i-9:i-2;if(big&&n<0){for(let j=0;j<26;j++){const a=j/26*tau+j,R=54-(i*6+j%4*3);j%3?petal(s,q.x+cos(a)*R,q.y+sin(a)*R*.8,j):star4(s,q.x+cos(a)*R,q.y+sin(a)*R*.8,k,1)}return}
  if(n<2){for(let j=0;j<16;j++){const a=j/16*tau;for(let d=q.r;d<(big?70:30);d++)s.rect(q.x+cos(a)*d,q.y+sin(a)*d,2,2,d<24?W:k)}return}
  for(let j=0;j<(big?3:1);j++){const R=q.r+(n-j*2)*4.4;if(R>q.r)for(let a=0;a<tau;a+=.025)s.rect(q.x+cos(a)*R,q.y+sin(a)*R*.86,n<8?2:1,n<8?2:1,j===1?W:k,1)}
  for(let j=0;j<(big?30:12);j++){const a=j*2.4,d=q.r+(1.5+j%5*.6)*n*1.6,x=q.x+cos(a)*d,y=q.y+sin(a)*d*.8+n*n*.05;if(n<18)j%3===0?hrt(s,x,y,j%2?k:'#ffb3cd',n<9?1:0):j%3===1?star4(s,x,y,'#ffd257',n<9?1:0):petal(s,x,y,j)}}
};
const look=(k,o)=>{LX[k]={...o,fx:[].concat(o.fx||[]).map((f,j)=>{if(typeof f==='string')return f;const n=k.replace(':','_')+(j||'');FXS[n]=f;return n})}};
Object.assign(WEAR,{
 bigbow(g,h){bowT(g,h,.62,-.86,.86)},
 fcrown(g,h){for(let i=0;i<5;i++){const a=-PI/2+(i-2)*.5,[x,y]=arc(h,a,1.02);lf(g,x,y,a+(i<2?-.9:.9),h.r*.5,h.r*.16)}for(const i of [0,4,1,3,2]){const [x,y]=arc(h,-PI/2+(i-2)*.5,i===2?1.1:1.02);blm(g,x,y,h.r*(i===2?.42:.33),i===2?W:i%2?'#ffd3e2':'#eadfff',i===2?'#f27fa5':i%2?'#f27fa5':'#a07fe6','#ffc94d',i)}},
 glaze(g,h){const [b,m]=cap0(g,h,-.34,1.06,1.02,'#6b3722','#9a5c3a');for(const [o,l] of [[-1,.5],[-.66,.26],[-.34,.56],[0,.2],[.36,.44],[.72,.24],[1,.4]]){const x=h.x+o*h.r*.96;g.lay(g.poly(g.mask(),[[x-1.8,b-1],[x+1.8,b-1],[x+1.4,b+l*h.r],[x,b+l*h.r+1.4],[x-1.4,b+l*h.r]]),'#6b3722','#9a5c3a',.7)}g.rect(h.x-h.r*.92,b-2,h.r*1.84,2,'#9a5c3a');g.rect(h.x-h.r*.5,b-h.r*.72,h.r*.5,1,'#d9a57c');g.rect(h.x-h.r*.66,b-h.r*.56,2,1,'#d9a57c');
  if(WS>1)[[-.6,-.3,'#ff86b0'],[-.2,-.62,'#ffd257'],[.3,-.4,'#8fe0ac'],[.62,-.2,'#a5d8ff'],[.1,-.2,'#ff86b0'],[-.36,-.12,'#cbb0ff'],[.5,-.66,'#ffd257']].forEach(([x,y,k],i)=>g.rect(h.x+x*h.r,b+y*h.r,i%2?2:1,i%2?1:2,k));if(WS>2)for(const [x,y] of WS>3?[[-.55,-.95],[.55,-.95],[0,-1.2]]:[[0,-1.1]]){const X=h.x+x*h.r,Y=b+y*h.r;g.lay(g.poly(g.mask(),[[X-2.8,Y-2],[X+2.8,Y-2],[X+2,Y+1.6],[X,Y+3.4],[X-2,Y+1.6]]),'#cf2355','#ff5578',.9);g.rect(X-2,Y-3,5,1,'#5cc488');g.set(X,Y,'#fff0b0')}},
 beret(g,h){g.lay(g.disc(g.mask(),h.x-h.r*.12,h.y-h.r*.86,h.r*1.12,h.r*.5),'#5b8fd6','#a5d0ff',1.1);g.lay(g.disc(g.mask(),h.x-h.r*.02,h.y-h.r*.62,h.r*.86,h.r*.2),'#5b8fd6','#86b8f5',.8);g.fill(g.disc(g.mask(),h.x-h.r*.4,h.y-h.r*1,h.r*.42,h.r*.14),'#dcefff');g.rect(h.x-h.r*.1,h.y-h.r*1.52,1,3,'#5b8fd6')},
 catphones(g,h){const R=h.r+1.4;for(let a=-2.9;a<-.24;a+=.04){g.set(h.x+cos(a)*R,h.y+sin(a)*R,'#ffb3cd');g.set(h.x+cos(a)*(R+1),h.y+sin(a)*(R+1),'#e0709f')}for(const k of [-1,1]){const x=h.x+k*h.r*.62,y=h.y-h.r*.98;g.lay(g.poly(g.mask(),[[x-3.4,y+2],[x+3.4,y+2],[x+k*2,y-5]]),'#e0709f','#ffd6e6',1);g.set(x+k,y,'#ff86b0')}g.lay(g.disc(g.mask(),h.x-h.r*.86,h.y+1.6,3.2,4.2),'#c9487f','#ff9cc4',1);hrt(g,h.x-h.r*.86+.5,h.y+2,W,0);g.rect(h.x+R-1.4,h.y-1.6,2,6,'#c9487f');g.rect(h.x+R-.4,h.y-.6,2,4,'#ff9cc4')},
 hibiscus(g,h){const x=h.x+h.r*.72,y=h.y-h.r*.74;lf(g,x,y,2.6,h.r*.8,h.r*.2);lf(g,x,y,.5,h.r*.7,h.r*.2);blm(g,x,y,h.r*.62,'#ff86b0','#c9386f','#ffd257',.2);for(let i=0;i<4;i++)g.set(x+1+i*.8,y-1-i*.9,'#ffd257')},
 bunnyhood(g,h){const m=g.disc(g.mask(),h.x-.3,h.y-.4,h.r*1.2,h.r*1.18),q=g.disc(g.mask(),h.fx+.6,h.fy+.4,h.r*.82,h.r*.74),wv=sin(h.ph)*.06;for(const [o,t] of [[-.5,-.16],[.42,.2]]){pg(g,h,[[o-.3,-.9],[o-.36+t,-1.9],[o-.1+t+wv,-2.35],[o+.2+t,-1.9],[o+.3,-.9]],'#e58fb0','#fff6fa',1);pg(g,h,[[o-.12,-1],[o-.16+t,-1.8],[o-.06+t+wv,-2.05],[o+.06+t,-1.8],[o+.12,-1]],'#ffa9c8','#ffa9c8')}for(let i=0;i<m.length;i++)if(q[i])m[i]=0;g.lay(m,'#e58fb0','#fff6fa',1.1);bowT(g,h,.12,1.08,.42)},
 braids(g,h){const [b]=cap0(g,h,-.4,1.02,.98,'#d99a3c','#ffd98a');for(let i=-3;i<=3;i++)g.rect(h.x+i*h.r*.26,b-h.r*.7+Math.abs(i)*1.2,1,h.r*.5,'#f0b85c');for(const k of [-1,1])for(let i=0;i<5;i++){const x=h.x+k*(h.r*(1.02+i*.05)),y=b+1+i*h.r*.34+sin(h.ph+i*.5)*.4;g.lay(g.disc(g.mask(),x,y,h.r*.27-i*.14,h.r*.22),'#d99a3c',i%2?'#ffe3a8':'#ffd98a',.9);if(i===4){g.rect(x-2,y+1.6,2,2,'#f0568a');g.rect(x+1,y+1.6,2,2,'#f0568a');g.set(x,y+2,'#ffc4d9')}}for(const i of [0,1,2,3,4])blm(g,h.x+(i-2)*h.r*.44,b-1+Math.abs(i-2)*.7,h.r*.27,i%2?'#ffd3e2':W,'#f27fa5')},
 heartant(g,h){for(const k of [-1,1]){for(let i=0;i<9;i++)g.set(h.x+k*(h.r*.4+i*.55),h.y-h.r*.85-i,i%2?'#ff9cc4':'#e0709f');hrt(g,h.x+k*(h.r*.4+5)+.5,h.y-h.r*.85-11+sin(h.ph+k)*.6,'#ff5c93',1)}},
 cowgirl(g,h){const b=h.y-h.r*.5;pg(g,h,[[-1.75,-1],[-1.2,-.42],[0,-.24],[1.2,-.42],[1.75,-1],[1.25,-.62],[0,-.5],[-1.25,-.62]],'#c9487f','#ff9cc4',.8);pg(g,h,[[-.76,-.46],[-.66,-1.5],[-.2,-1.42],[0,-1.3],[.24,-1.42],[.66,-1.5],[.76,-.46]],'#c9487f','#ffb3d1',.9);g.rect(h.x-h.r*.72,b-2,h.r*1.46,2,W);hrt(g,h.x+.5,b-1,'#ff5c93',0)},
 honeycrown(g,h){const b=Math.round(h.y-h.r*.62);for(const [o,l] of [[-.84,.56],[.84,.56],[-.44,.9],[.44,.9],[0,1.2]])pg(g,h,[[o-.28,-.5],[o*1.12,-.6-l],[o+.28,-.5]],'#d9922e','#ffd873',.9);g.rect(h.x-h.r*.96,b-1,h.r*1.94,3,'#ffc94d');for(let i=0;i<6;i++){const o=(i-2.5)*.36,l=2+((h.ph*.35+i*.37)%1)*5;g.rect(h.x+o*h.r,b+1,2,l,'#ffb52e');g.rect(h.x+o*h.r,b+1+l,2,1,'#ffe9a6')}for(const o of [-.44,0,.44])g.rect(h.x+o*h.r,b-3,2,2,'#ff86b0')},
 hearthalo(g,h){const y=h.y-h.r*1.66+sin(h.ph*.5),x=h.x+.5;for(const f of [0,1])for(let i=0;i<8;i++){const a=i/8*tau+h.ph*.16,z=sin(a);if((z>0?1:0)!==f)continue;hrt(g,x+cos(a)*h.r*1.2,y+z*h.r*.34,i%2?f?'#ff5c93':'#ffa9c8':f?'#ffb3d1':'#ffd9e8',f?1:0)}},
 lamb(g,h){for(const k of [-1,1])pg(g,h,[[k*.86,-.42],[k*1.5,-.2],[k*1.62,.16],[k*1.24,.24],[k*.9,-.04]],'#d98aa8','#ffd6e0',1);const m=g.mask();for(const [x,y,r] of [[-.86,-.42,.36],[-.6,-.84,.42],[-.1,-1.02,.48],[.42,-.94,.44],[.84,-.5,.36],[0,-.66,.6],[-.4,-.6,.5],[.46,-.6,.5]])g.disc(m,h.x+x*h.r,h.y+y*h.r,r*h.r);g.lay(m,'#d9bfd0',W,1);for(const [x,y] of [[-.6,-.84],[-.1,-1.02],[.42,-.92]])for(let a=.4;a<2.6;a+=.5)g.set(h.x+x*h.r+cos(a)*h.r*.2,h.y+y*h.r+sin(a)*h.r*.2,'#ecd6e4')},
 bunnyears(g,h){const wv=sin(h.ph)*.06;for(const [o,L] of [[-.52,[[-.3,-.7],[-.4,-1.7],[-.14+wv,-2.3],[.14,-1.7],[.28,-.7]]],[.46,[[-.28,-.7],[-.1,-1.7],[.2,-1.95],[.86,-1.6+wv],[.9,-1.3+wv],[.34,-1.5],[.3,-.7]]]]){pg(g,h,L.map(p=>[o+p[0],p[1]]),'#e58fb0','#fffafc',1.1);pg(g,h,L.map(p=>[o+.01+p[0]*.5+(o>0?.06:0),p[1]*.88-.1]),'#ffa9c8','#ffa9c8')}}
});
Object.assign(HIDE,{bigbow:8,hshades:0,fcrown:9,glaze:15,beret:9,kitty:8,unicorn:9,catphones:1,hibiscus:8,bunnyhood:15,braids:15,blossompins:9,heartant:8,cowgirl:15,princess:15,rosecrown:9,crystaltiara:9,honeycrown:9,hearthalo:0,lamb:15,bunnyears:8});
Object.assign(FACE,{
 heartcheeks(g,h){for(const e of [h.ex-3,h.X2+h.wE+2])hrt(g,e+.5,h.ey+h.h+1.6,'#ff6fa0',h.r>8.4?1:0,0)},
 bubblegum(g,h){const x=(h.ex+h.X2+h.wE)/2,y=h.ey+h.h+3,r=2+2.6*Math.abs(sin(h.ph*.35));g.lay(g.disc(g.mask(),x+1,y,r+.6),'#e0608f','#ffb3d1',1);g.rect(x+1-r*.5,y-r*.5,r>3?2:1,1,W)},
 gem(g,h){const x=Math.round((h.ex+h.X2+h.wE)/2),y=Math.round(h.ey-h.r*.36);g.lay(g.poly(g.mask(),[[x-2.4,y],[x+.5,y-3.4],[x+3.4,y],[x+.5,y+3.4]]),'#7d57c2',['#cbb0ff','#ffb3d1','#a5d8ff'][Math.floor(h.ph*.2)%3],.9);g.set(x,y-1,W);for(const k of [-1,1])for(let i=1;i<5;i++)g.set(x+.5+k*(2.4+i*1.4),y-i*.3,'#ffd257')},
});
Object.assign(BACK,{
 rosefan(g,h){for(let i=0;i<8;i++){const k=i<4?-1:1,j=i%4,a=-PI/2+k*(.42+j*.4),R=h.r*(1.05+.05*sin(h.ph*.6+i));stemRose((x,y,c)=>g.set(x,y,c),h.x+cos(a)*R,h.y+sin(a)*R*.95,a,h.r*1.25,i%2?'#ff7fab':'#ff9cc4')}},
});
look('face:gem',{fx:function(s,q,t,i){const n=i>=9&&i<=17?9:5;for(let k=0;k<n;k++){const a=t*.06+k/n*tau,R=20+(k%2)*5+(n>5?(i-9)*.9:0),x=q.x+cos(a)*R,y=q.y+sin(a)*R*.72,c=['#cbb0ff','#ffb3d1','#a5d8ff','#ffe08a'][k%4];for(let j=-3;j<=3;j++)for(let h=-2;h<=2;h++)if(Math.abs(j)*.7+Math.abs(h)<2.6)s.back(x+h,y+j,j<0&&h<1?W:c)}},crest:'#cbb0ff'});
look('back:rosefan',{fx:function(s,q,t,i){const hit=i>=9&&i<=17;for(let n=0;n<(hit?14:6);n++){const u=(t*(hit?.09:.016)+n*.137)%1,x=-20+((n*37)%96),y=-10+u*62;if(y<GR+2)stemRose((a,b,c)=>s.back(a,b,c),x+3,y+7,-PI/2-.35,7,n%2?'#ff7fab':'#ff9cc4')}s.all((x,y)=>{const b=GR+Math.round(sin(x*.2)*1);if(y>=b)return(x*7+y*5)%11<2?'#ff9cc4':(x+y)%5<1?'#6fc79a':'#8fd9a8';if(y>=b-5&&(x*13)%9<4)return(x+y)%3?'#6fc79a':'#ff86b0';return skyP(x,y,['#d3b0f2','#f0b8e6','#ffc4d6','#ffdcc8'])})},r:60,crest:'#ff9cc4'});
look('wear:hearthalo',{fx:function(s,q,t,i){if(i<9||i>18)return;for(let n=0;n<8;n++){const a=n/8*tau+.3,d=8+(i-9)*5;hrt(s,q.x+cos(a)*d,q.y-6+sin(a)*d*.8,n%2?'#ff5c93':'#ffa9c8',i<15?1:0)}},crest:'#ff8fbb'});
look('face:kittyface',{fx:function(s,q,t,i){const n=i>=9&&i<=18?6:2;for(let k=0;k<n;k++){const u=((i>=9?(i-9)*.1:t*.03)+k/n)%1;hrt(s,q.x+8+u*30,q.y+3-sin(u*3)*9-k%2*3,['#ff5c93','#ffa9c8'][k%2],u<.4?0:1)}},crest:'#ff8fbb'});

// ---- where Berry lives when no scene is on: a strawberry patch. Its sky follows the real time of day.
const HOMES=[[5,['#ffd3e2','#ffe1e4','#ffeee0','#fff8e6'],'#d3f0d0','#effbe6','#bdeabd','#a6dfab','#fff'],[10,['#cfe8ff','#deefff','#f1efff','#ffedf5'],'#cbefcf','#ecfbe6','#b5e8b8','#9cdca4','#fff'],
 [17,['#ffc3da','#ffd0d9','#ffdfd2','#fff0d6'],'#c9e8c4','#f1f8dc','#b2e0b2','#99d2a0','#fff3f6'],[20,['#a596e6','#bfa9ec','#dcbeee','#f6d3e8'],'#a3cdc6','#d2f0e2','#8bc6b4','#78b7a6','#eadfff']];
look('bg:none',{fx(s,q,t){const h=new Date().getHours(),n=h<5||h>19?3:h<10?0:h<17?1:2,[,sky,hill,edge,ga,gb,cl]=HOMES[n],G=GR+3;
 // flowers and strawberry plants in front
 for(const [x,y,k] of [[-31,58,'#ff8fbd'],[-17,54,'#fff'],[-3,60,'#cdb0ff'],[6,53,'#fff'],[50,55,'#ff8fbd'],[62,60,'#fff'],[73,54,'#cdb0ff'],[86,59,'#ff8fbd']]){const a=round(sin(t*.09+x)*.7);s.rect(x+a-1,y-1,3,3,k);s.set(x+a,y,'#ffd257');s.set(x+a-1,y-1,ga);s.set(x+a+1,y-1,ga);s.set(x+a-1,y+1,ga);s.set(x+a+1,y+1,ga);s.set(x,y+2,'#5fbf7c')}
 for(const [x,y,f] of [[-27,G-3,0],[-9,G+4,1],[55,G+1,0],[74,G-3,1],[89,G+4,0]])spr(s,x,y,'...g..g..../..gGggGg.../.gGgggggGg./gg.gGggG.gg/...rg.gr.../..rrr.rrr../..ryr.rrr../...r...r...',{g:'#6fcf87',G:'#4fb36b',r:'#ff5578',y:'#fff0b0'},1,f);
 // clouds, one of them a heart
 const hx=((t*.05+96)%170)-52,hy=7+sin(t*.05)*1;for(let j=-6;j<=7;j++)for(let i=-7;i<=7;i++){const a=abs(i)/7,b=-j/6.4;if(a*a+(b*1.12-Math.sqrt(a)*.78)**2<.92)s.back(hx+i,hy+j,cl)}
 for(const [x,y,r,v] of [[8,3,4.2,.034],[64,12,4.8,.028],[104,2,3.8,.034]])puff(s,((x+t*v+50)%170)-52,y,r,cl);
 if(n===3){s.disc(48,6,6,'#fff3c4',1);s.disc(45.4,4.6,1.2,'#ffe6a0',1);s.disc(50,8,1,'#ffe6a0',1);for(let i=0;i<22;i++){const x=-38+((i*61)%132),y=-7+((i*23)%34);if((t+i*7)%40<34)s.back(x,y,i%4?'#e9dcff':'#fff')}}
 else if(n!==1)s.disc(50,n?26:20,7,n?'#ffe3a8':'#fff3c4',1);
 s.all((x,y)=>{const b=G-1+round(sin(x*.09+1)*1.3);if(y>=b)return y===b?edge:((x*5+y*3)%13+13)%13<2?gb:((x+y*2)%9+9)%9<1?edge:ga;const a=G-9+round(sin(x*.06+2)*3.2+sin(x*.15)*1);if(y>=a)return y===a?edge:hill;return skyP(x,y,sky,38)})}});

// ---- what four special hats do around Berry
{const cat0=WEAR.catphones;
Object.assign(WEAR,{
 catphones(g,h){cat0(g,h);const n=floor(h.ph*.3),C=['#ff7fac','#ffd257','#8fe0a0','#8fd0ff','#b79cf5'];for(const k of [-1,1]){const x=h.x+k*h.r*.62,y=h.y-h.r*.98,c=C[((n+(k>0?2:0))%5+5)%5];g.rect(x-1,y-1,3,2,c);g.set(x+(k>0?1:0),y-2,c);if(((h.ph*1.2|0)+k)%4===0)g.rect(x-1,y-1,1,1,W)}},
 // a leaning horn: gold with rose bands, and light that climbs it
 unicorn(g,h){const x=h.x,y=h.y-h.r*.84,H=h.r*1.55,X=x+h.r*.34;g.lay(g.poly(g.mask(),[[x-h.r*.5,y+1],[x+h.r*.56,y+1],[X+1,y-H]]),'#d99a35','#ffe39a',.4);
  const band=(u,k,w)=>{const cx=lerp(x,X,u),cy=y-u*H,R=h.r*.44*(1-u)+.4;for(let c=-R;c<=R;c+=.5)for(let j=0;j<w;j++)g.set(cx+c,cy-c*.32-j,k)};for(const u of [.14,.34,.54,.73])band(u,'#ff9cc4',1);
  const n=(h.ph*.9)%15;if(n<9)band(n/9*.9,W,2);else if(n<12){const Y=y-H,d=n<10.5?2:1;for(let k=1;k<=d;k++){g.set(X+k,Y,W);g.set(X-k,Y,W);g.set(X,Y+k,W);g.set(X,Y-k,W)}g.set(X,Y,'#fff3b8')}
  for(const [o,k] of [[-.62,'#ffc2dc'],[.62,'#d9c6ff'],[0,W]])blm(g,h.x+o*h.r,h.y-h.r*(o?.76:.88),h.r*(o?.32:.36),k,'#f27fa5')},
 // the hat alone; its veil streams over the stage
 princess(g,h){const w=sin(h.ph*.8)*.1;pg(g,h,[[-.6,-2.42],[-1.05,-2.1+w],[-1.35,-1.5+w],[-.95,-1.55],[-.72,-2]],'#d9bff5','#fbf2ff',.8);pg(g,h,[[-.98,-.5],[.72,-.7],[.2,-1.4],[-.66,-2.5],[-.86,-1.5]],'#9a78e0','#d3bcff',1);
  for(const t of [.16,.42,.66])for(let d=-1;d<=1;d+=.08){const y=-.62-t*1.8,cx=-.14-t*.52,wd=.82*(1-t)*.96;g.set(h.x+(cx+d*wd)*h.r,h.y+(y+d*-.08)*h.r,'#ffd257')}for(const o of [-.6,-.2,.2,.58])blm(g,h.x+o*h.r,h.y-h.r*(.62+.06*o),h.r*.2,W,'#f27fa5')}});}
look('wear:catphones',{fx(s,q,t){for(let n=0;n<3;n++){const u=fr(t*.022+n*.34),x=q.x+(n&1?1:-1)*(q.r+3+u*7)+sin(u*8+n)*1.5,y=q.y-4-u*22,c=['#ff7fac','#9a78e0','#ffb52e'][n];if(u<.92)spr(s,x-2,y-3,n&1?'.kkkk/.k..k/.k..k/kk.kk/kk.kk':'..k../..kk./..k.k/kkk../kkk..',{k:c},1)}}});
look('wear:cowgirl',{crest:'#ff8fbb',fx(s,q,t,i){
 // a tumbleweed of roses rolls by
 const X=((t*.55)%150)-46,Y=GR-3-abs(sin(t*.12))*5;for(let a=0;a<18;a++){const v=a*.7+t*.1,d=1+(a%5)*.95;s.back(X+cos(v)*d,Y+sin(v)*d,a%4===0?'#ff8fb8':a%4===2?'#e0709f':'#e8a88a')}
 // the lasso: it spins over Berry, then flies out and closes around a big heart
 if(i<4||i>26)return;const up=cl((i-4)/4),out=cl((i-13)/6),cx=q.x+out*16,cy=q.y-q.r-9-up*4+out*6,rx=(7+up*9)*(1-out*.35),ry=(2.4+up*2.6)*(1+out*.9);
 for(let k=0;k<13;k++){const u=k/13,x=lerp(q.x+q.r*.6,cx+sin(i*.9)*rx*.7,u),y=lerp(q.y-2,cy+ry,u)+sin(u*5+i)*1.4;s.set(x,y,'#d99a66');s.set(x,y+1,'#b8763f')}
 for(let a=0;a<tau;a+=.09){const x=cx+cos(a)*rx,y=cy+sin(a)*ry;s.rect(x,y,2,1,(a*6+i|0)%3?'#f0c08a':'#b8763f')}
 for(let k=0;k<7;k++){const a=k/7*tau+i*.55;hrt(s,cx+cos(a)*rx,cy+sin(a)*ry,k%2?'#ff5c93':'#ffa9c8',1)}
 if(i>12&&i<25){const z=i<16?1:2;hrt(s,cx,cy,'#ff5c93',z);for(let k=0;k<10;k++){const a=k*.63+.3,d=6+(i-13)*2.2;k%2?star4(s,cx+cos(a)*d,cy+sin(a)*d*.8,'#ffd257',i<20?1:0):hrt(s,cx+cos(a)*d,cy+sin(a)*d*.8,'#ffa9c8',i<20?1:0)}}}});
let PSK=null;
look('wear:princess',{crest:'#cdb0ff',fx(s,q,t,i,g,r){
 // the veil streams from the tip of the hat
 const vx=q.x-q.r*.62,vy=q.y-q.r*2.35,L=44+r*14;for(let d=0;d<L;d+=.8){const u=d/44,x=vx-d*.96,w=1.2+u*6.2,y=vy+u*17+sin(t*.15-d*.15)*(.8+u*3.2);for(let j=-w;j<=w;j+=1){const e=abs(j)>w-1.2;s.back(x,y+j,e?'#c9a8f2':(floor(j)+floor(d)+(t>>2))%7===0?W:'#f1e4ff')}}
 // fairy dust, and much more of it on every move
 for(let n=0;n<26;n++){const u=fr(t*(.011+hxx(n)*.013)+hxx(n+9)),x=-38+hxx(n+30)*131+sin(u*9+n)*3,y=-8+u*56;(n+(t>>2))%6?s.back(x,y,n%3?'#fff3b8':W):star4(s,x,y,n%2?'#ffd257':'#ff9cd0',1,1)}
 if(r>.05)for(let n=0;n<34;n++){const a=n*2.4,d=q.r+4+r*(14+n%5*7),x=q.x+cos(a+t*.03)*d,y=q.y+sin(a+t*.03)*d*.8;n%4?s.back(x,y,n%2?'#ffd257':W):star4(s,x,y,'#ff9cd0',r>.6?2:1,1)}
 // towers with lights in the windows
 const lit=r>.2||i>8,T=(x,b,h,w,k)=>{const f=round(sin(t*.2+x)*1);s.rect(x-w-1,b-h-1,w*2+3,2,'#f6c2da',1);for(let j=0;j<w*2.6;j++){const v=round((w+2)*(1-j/(w*2.6)));for(let c=-v;c<=v;c++)s.back(x+c,b-h-2-(w*2.6-j)+w*2.6-j*1,c<-v*.3?'#d9c2ff':c>v*.4?'#8f74cf':'#a98be8')}
   const top=b-h-2-floor(w*2.6);s.rect(x,top-4,1,4,'#8f74cf',1);s.rect(x+1,top-4+(f>0?1:0),3,2,'#ff5c93',1);
   for(let y=b-h;y<=b;y++)for(let c=-w;c<=w;c++){const win=(y-b+h)%9>3&&(y-b+h)%9<7&&abs(c-(k?1:0))<1.1;s.back(x+c,y,win?(lit||(x*7+y)%5<2?'#ffd873':'#c98fc4'):c<-w+1?'#fff6fa':c>w-2?'#eab4d2':'#ffe0ec')}};
 T(50,47,17,3);T(5,47,15,3,1);T(58,47,27,4,1);T(-4,47,25,4);T(67,47,14,3);T(-13,47,12,3,1);T(77,47,22,3);T(-22,47,20,3);T(88,47,13,3,1);T(-33,47,28,4);
 // evening sky, a big low sun and hills full of lavender
 if(!PSK){PSK=new Map();s.all((x,y)=>{const a=GR+2+round(sin(x*.08)*1.5);let k;if(y>=a)k=y===a?'#e9d6ff':((x*5+y*3)%11+11)%11<2?'#ff9cc4':((x+y*2)%7+7)%7<2?'#d3bcff':'#b79cf0';else{const b=36+round(sin(x*.07+1)*3);if(y>=b)k=y===b?'#f3dcff':'#cbaef2';else{const d=Math.hypot(x-29,y-37),ray=((floor(Math.atan2(y-37,x-29)*7/PI)%2)+2)%2&&d<60;k=d<13?'#fff6d6':d<15?'#ffe9b8':skyP(x,ray?y+4:y,['#b99af0','#dca9ea','#ffb9d3','#ffd0c4','#ffe9c6'],36)}}PSK.set(x*256+y,k)})}
 s.all((x,y)=>PSK.get(x*256+y))}});

// ---- glassy fairy wings with veins and a shimmer that runs through them, and two real golden stars for eyes
{const wing=(g,h,L,k,f)=>{const P=q=>blob(L.map(([x,y])=>[h.x+k*lerp(.5,x,q)*h.r,h.y+lerp(L[0][1],y*f,q)*h.r]),7);g.lay(g.poly(g.mask(),P(1)),'#7a9fe6','#dff2ff',1);g.fill(g.poly(g.mask(),P(.8)),'#d3c8ff');g.fill(g.poly(g.mask(),P(.6)),'#ffd2ea');g.fill(g.poly(g.mask(),P(.36)),'#fff1f8');
  for(const n of [1,2,3]){const [x,y]=L[n];for(let u=.12;u<.92;u+=.035)g.set(h.x+k*lerp(.5,x,u)*h.r,h.y+lerp(L[0][1],y*f,u)*h.r+sin(u*3)*.8,u>.74?'#b7a3f2':W)}
  const u=fr(h.ph*.07),[x,y]=L[2];for(let d=-2;d<=2;d++)g.set(h.x+k*lerp(.6,x,u)*h.r+d*k,h.y+lerp(L[0][1],y*f,u)*h.r-d,W)};
Object.assign(BACK,{fairywings(g,h){const f=1+.09*sin(h.ph*1.7);for(const k of [-1,1]){wing(g,h,[[.45,.15],[1.7,.05],[2.5,.95],[1.75,1.75],[.8,1.05]],k,f);wing(g,h,[[.45,-.15],[.95,-1.75],[2.25,-2.55],[2.95,-1.5],[2.05,-.35]],k,f)}
  for(const [x,y,o] of [[-2.7,-2.5,0],[2.8,-2.3,2],[-2.5,1.6,4],[2.3,1.7,6]])if((h.ph+o)%8<3){const X=h.x+x*h.r,Y=h.y+y*h.r;g.set(X,Y,W);g.set(X+1,Y,'#ffd257');g.set(X-1,Y,'#ffd257');g.set(X,Y+1,'#ffd257');g.set(X,Y-1,'#ffd257')}}});
Object.assign(FACE,{stareyes(g,h){let a=h.ex+h.wE/2,b=h.X2+h.wE/2;const big=h.r>8.2,w=big?8.4:6,d=max(0,w-(b-a))/2,tw=sin(h.ph*.9)>.55;a-=d;b+=d;const S=big?'...y.../..yYy../yyYYyyo/.yyyyo./.yyoyo./.y...o.':'..y../yYyyo/.yyo./.y.o.';for(const e of [a,b])rowsG(g,round(e-(big?3.5:2.5)),round(h.ey+h.h/2-(big?3:2)),S,{y:'#ffb520',Y:tw?W:'#ffe88a',o:'#e58a17'})}});}

// ---------- auras: what surrounds Berry ----------
// the little pictures as rows of letters, and their colours
const auraC={
 gold:{o:'#e09a2c',y:'#ffd257',Y:'#fff3b8',W},
 pink:{o:'#e0608f',y:'#ff9cc4',Y:'#ffd9e6',W},
 lila:{o:'#9a78e0',y:'#cdb0ff',Y:'#efe4ff',W},
 sky:{o:'#6fa8e8',y:'#a5d8ff',Y:'#e2f3ff',W},
 hRose:{k:'#c9487f',r:'#ff5c93',h:'#ff9cc4',d:'#f0407f',W},
 hPink:{k:'#d9568c',r:'#ff9cc4',h:'#ffc4d9',d:'#ff86b0',W},
 hLila:{k:'#8a68d4',r:'#cdb0ff',h:'#efe4ff',d:'#b894f5',W},
 hGold:{k:'#c98a2b',r:'#ffd257',h:'#fff3b8',d:'#f2b43a',W},
 hSky:{k:'#5a94d8',r:'#a5d8ff',h:'#e2f3ff',d:'#86c0f8',W},
 hSun:{k:'#e09a2c',r:'#ffdf7a',h:'#fff3b8',d:'#ffcb4a',W},
 hMin:{k:'#4fae80',r:'#b0eec2',h:'#e4fbe8',d:'#8fdca8',W},
 flP:{b:'#7a3a68',k:'#c9487f',p:'#ff8fb8',w:'#ffe3ee',q:'#ffc4d9'},
 flL:{b:'#5a3f8a',k:'#8a68d4',p:'#cdb0ff',w:W,q:'#efe4ff'},
 flS:{b:'#3f5f9f',k:'#5a94d8',p:'#a5d8ff',w:W,q:'#e2f3ff'},
 flG:{b:'#7a4a2a',k:'#d9922e',p:'#ffd257',w:'#fffbe0',q:'#fff3b8'},
 flM:{b:'#2f6a4a',k:'#3f9f72',p:'#9be3b4',w:W,q:'#dff7e2'},
 plB:{k:'#5a86d0',l:'#e2f3ff',W,b:'#a5d8ff',s:'#7fb4f0',m:'#d3f3e4'},
 prl:{k:'#c795c4',p:'#fff2fa',s:'#ecc9e2',W},
 prlG:{k:'#d9709c',p:'#ffd3e4',s:'#ffb0cd',W},
 pet:{k:'#ee719c',p:'#ffc4d8',q:'#ffa0c0',W},
 petA:{k:'#e8628f',p:'#ffb3cd',q:'#ff8fb3',W},
 petB:{k:'#e08aa8',p:'#fff4f8',q:'#ffd3e2',W},
 petC:{k:'#c9386f',p:'#ff7fa8',q:'#f05a8c',W:'#ffc4d9'},
 petD:{k:'#a07fe6',p:'#e2d3ff',q:'#c9b0fa',W},
 petS:{p:'#ffa6c4',q:'#f77aa5',W:'#ffe9f0'},
 cfP:{k:'#ff6fa0',p:'#ffb3cb',W},
 cfL:{k:'#a07fe6',p:'#dcc8ff',W},
 cfS:{k:'#6fb0ea',p:'#c4e6ff',W},
 cfG:{k:'#eab03a',p:'#ffe69a',W},
 cfM:{k:'#5cc490',p:'#c0f2cc',W},
 lan0:{g:'#d9922e',G:'#ffd873',k:'#d9568c',l:'#ffd9e6',a:'#ffa9c8',s:'#ff86b0',W,t:'#ff5c93'},
 lan1:{g:'#d9922e',G:'#ffd873',k:'#e0804a',l:'#ffe6d3',a:'#ffc49a',s:'#ffa86f',W,t:'#ff7f5c'},
 lan2:{g:'#d9922e',G:'#ffd873',k:'#d9a02e',l:'#fff6cf',a:'#ffe38f',s:'#ffd257',W,t:'#f2a52e'},
 lan3:{g:'#d9922e',G:'#ffd873',k:'#4fae80',l:'#e0f9e4',a:'#b0eec2',s:'#84d9a2',W,t:'#3fa572'},
 lan4:{g:'#d9922e',G:'#ffd873',k:'#5a94d8',l:'#e2f3ff',a:'#a9dcff',s:'#7fbdf5',W,t:'#4f8fe0'},
 lan5:{g:'#d9922e',G:'#ffd873',k:'#8a68d4',l:'#efe4ff',a:'#cdb5ff',s:'#ad8df0',W,t:'#8a5fe0'},
 lan6:{g:'#d9922e',G:'#ffd873',k:'#c23a72',l:'#ffb3d1',a:'#ff7fae',s:'#f2558c',W,t:'#c9306f'},
 bWild:{d:'#2f8f5b',D:'#8fe09a',k:'#a81d6c',r:'#e84c9c',l:'#ff96c9',s:'#fff0b0',K,m:'#7a124c',b:'#ffb3dc',W},
 bChoc:{d:'#2f8f5b',D:'#8fe09a',k:'#7d452b',r:'#c08050',l:'#e8b98c',s:'#fff0b0',K,m:'#6b3722',b:'#ff9f9f',W},
 bCrea:{d:'#2f8f5b',D:'#8fe09a',k:'#e08aac',r:'#fff6ea',l:W,s:'#ff9cba',K,m:'#d6568a',b:'#ffb3c8',W},
 swP:{k:'#c9487f',c:'#ff6fa0',w:W,p:'#ffc4d9',s:'#e8558c',h:W,t:'#dca3bf'},
 swL:{k:'#8a68d4',c:'#b894f5',w:W,p:'#efe4ff',s:'#9a78e0',h:W,t:'#b9a3e0'},
 swM:{k:'#3f9f72',c:'#7fd9a0',w:W,p:'#d9f7df',s:'#5cc48a',h:W,t:'#8fcfa8'},
 swG:{k:'#d9922e',c:'#ffd257',w:'#fffbe8',p:'#fff3b8',s:'#f2b43a',h:W,t:'#e3bd78'},
 swS:{k:'#5a94d8',c:'#8cc8ff',w:W,p:'#e2f3ff',s:'#6fa8e8',h:W,t:'#93bfe6'},
 huA:{k:'#2a94a8',g:'#5fd0d4',G:'#b9f2ee',w:'#fff8f0',r:'#ff5c93',K,n:'#8a5a78',v:'#8fc9f0',V:'#e6f7ff',W},
 huP:{k:'#c9487f',g:'#ff8fb8',G:'#ffd0e0',w:'#fff8f0',r:'#9a78e0',K,n:'#8a5a78',v:'#b79cf2',V:'#f1e8ff',W},
 swaW:{k:'#cc5f90',v:'#ffa6c6',p:'#fff4f9',w:W,r:'#ff8fb8',K,n:'#f2a52e'},
 swaP:{k:'#c9487f',v:'#ff6fa0',p:'#ffa9c8',w:W,r:'#ffe3ee',K,n:'#f2a52e'},
 swan:{k:'#a98cd2',w:W,s:'#e6dcf5',K,o:'#ff9f5a',O:'#e87a3a',r:'#ff5c93',R:'#c9487f',h:'#ffc4d9',H:'#ffa9c8'},
 shp:{k:'#a58ad6',w:W,s:'#e9dffa',f:'#ffdfcf',e:'#8a68d4',b:'#ffa9c0',l:'#8f74cf'},
 shpP:{k:'#d9709c',w:'#fff4f9',s:'#ffd3e4',f:'#ffdfcf',e:'#c9487f',b:'#ff9cba',l:'#c9487f'},
 fen:{k:'#a58ad6',w:W,p:'#ffd3e6',h:'#ff9cc4'},
 tea:{k:'#c9487f',w:'#fff8fb',s:'#f7d3e2',r:'#ff6fa0',g:'#8fdca8',t:'#d98a4a',T:'#f2b070',p:'#ffc4d9',y:'#ffd257',d:'#d99a5c',a:'#ffe3b8',c:'#ff8fb8',h:W,l:'#cdb0ff',L:'#9a78e0'},
 teaL:{k:'#8a68d4',w:'#fff8fb',s:'#e6dcf5',r:'#ff5c93',g:'#8fdca8',t:'#d98a4a',T:'#f2b070',p:'#efe4ff',y:'#ffd257',d:'#d99a5c',a:'#ffe3b8',c:'#cdb0ff',h:W,l:'#ffc4d9',L:'#9a78e0'},
 doP:{k:'#a8683c',i:'#ff9cc4',h:'#ffd9e6',d:'#e8b27a',D:'#ffd9a8',j:'#f0709f'},
 doC:{k:'#6b3f24',i:'#8f5a3c',h:'#c98f66',d:'#e8b27a',D:'#ffd9a8',j:'#6b3f24'},
 doM:{k:'#a8683c',i:'#a5e8c0',h:'#e0fbe8',d:'#e8b27a',D:'#ffd9a8',j:'#5cc48a'},
 doL:{k:'#a8683c',i:'#cdb0ff',h:'#efe4ff',d:'#e8b27a',D:'#ffd9a8',j:'#9a78e0'},
 doY:{k:'#a8683c',i:'#fff3b8',h:W,d:'#e8b27a',D:'#ffd9a8',j:'#f2c04a'},
 biY:{k:'#d9922e',y:'#ffd257',Y:'#fff3b8',o:'#ff7f5c',K,b:'#ffa9a0',v:'#f2b43a'},
 biS:{k:'#5a94d8',y:'#a5d8ff',Y:'#e9f6ff',o:'#ffa05f',K,b:'#ffb3cd',v:'#7fbdf5'},
 biP:{k:'#c9487f',y:'#ff9cc4',Y:'#ffe3ee',o:'#ffb03a',K,b:'#ff6fa0',v:'#f0709f'},
 bulb:{c:'#a97cc9',k:'#f0a93a',y:'#ffd873',Y:'#fff3b8',W},
 bulP:{c:'#a97cc9',k:'#f07fa8',y:'#ffb3cd',Y:'#ffe3ee',W},
 bul0:{c:'#a97cc9',k:'#e0a8b8',y:'#fff0e0',Y:'#fffaf2',W},
 cam:{k:'#8a68d4',p:'#cdb0ff',P:'#efe4ff',W,a:'#8cc8ff',A:'#e2f3ff',r:'#ff4d8a',y:'#ffd257'},
 camx:{k:'#8a68d4',p:'#cdb0ff',P:'#efe4ff',W,a:'#8cc8ff',A:'#e2f3ff',r:'#ffc4d9',y:'#ffd257'},
 stk:{k:'#c9487f',r:'#ff5c93',h:'#ff9cc4',W,g:'#63c983',G:'#2f8f5b',s:'#fff0b0',y:'#ffd257',o:'#e09a2c',p:'#ff8fb8',w:'#ffd9e6',q:'#ff6fa0'},
 sun:{k:'#e09a2c',y:'#ffd257',Y:'#ffe895',h:'#fff6cf',K,b:'#ff9cb0',m:'#c9582a',o:'#ffb03a'},
 bowP:{k:'#c9487f',p:'#ff8fb8',w:'#ffd9e6',q:'#ff6fa0'},
 orbG:{k:'#e09a2c',y:'#ffd257',Y:'#fff3b8',W},
 orbP:{k:'#e0608f',y:'#ff9cc4',Y:'#ffe3ee',W},
 orbL:{k:'#8a68d4',y:'#b894f5',Y:'#efe4ff',W}
};
const auraP={
 star:['.y./yWy/.y','..o../..y/oyWyo/..y/..o','...o.../...y/..yYy/oyYWYyo/..yYy/...y/...o','....o..../....y/...oyo/..oyYyo/oyyYWYyyo/..oyYyo/...oyo/....y/....o','.....o...../.....y/....oyo/....oyo/..ooyYyoo/oyyyYWYyyyo/..ooyYyoo/....oyo/....oyo/.....y/.....o'],
 heart:['.kk.kk./khrkrrk/krrrrdk/.krrdk/..kdk/...k','.kkk.kkk./khhrkrrrk/khWrrrrrk/krrrrrrdk/.krrrrdk/..krrdk/...kdk/....k','..kkk.kkk../.khhrkrrrk/khWWrrrrrrk/khWrrrrrrdk/khrrrrrrrdk/.krrrrrrdk/..krrrrdk/...krrdk/....kdk/.....k','..kkkk.kkkk../.khhhrkrrrrk/khWWhrrrrrrrk/khWWrrrrrrrrk/khhrrrrrrrrdk/krrrrrrrrrrdk/.krrrrrrrrdk/..krrrrrrdk/...krrrrdk/....krrdk/.....kdk/......k'],
 fly:['...b...b.../.kk.b.b.kk/kwpk.b.kpwk/kpppkbkpppk/kppppbppppk/.kkppbppkk/..kqqbqqk/.kqqkbkqqk/..kk...kk','..b...b../kk.b.b.kk/kwk.b.kwk/kppkbkppk/.kppbppk/.kkpbpkk/..kqbqk/..kqkqk/...k.k'],
 planB:['..kkkkk../.kllbbbk/klWlbbbsk/kllmmbbsk/kbmmmbssk/kbbbbbmsk/kbbbmmssk/.kbssssk/..kkkkk','..kkk../.klbbk/klWbbsk/kbmmbsk/kbbmssk/.kbssk/..kkk'],
 pearl:['.kk./kWpk/kpsk/.kk','.kkk./kWWpk/kWppk/kppsk/.kkk','.kkkk./kWWppk/kWWppk/kppppk/kpppsk/.kkkk','..kkk../.kWWpk/kWWWppk/kWWpppk/kpppssk/.kpssk/..kkk'],
 petal:['.....kk/...kkpk/.kkWppk/kWWpppk/kWpppk/kppqk/.kkk','..kkkkk./.kWppppk/kWppppqk/kppqqkk/.kkkk','..kk./.kWpk/kWppk/kpppk/kppqk/.kqk/..k'],
 petalS:['...pp/.pppp/Wpppq/ppqq/qq','.pppp./Wppppq/.qqqq','.pp./Wppq/pppq/ppqq/.qq','.pp/ppq/q','pp./.pq'],
 conf:['.k.k./kWkpk/kpppk/.kpk/..k','.kkk/kppk/kpk/kk','kkkkk/pppp','.kkk/kkk/pp/.pp/.kkk/kkk/pp','kk/pp'],
 lantern:['....g..../...gGg/..kkkkk/.kaallak/kssllsssk/kalWWllak/kalWWWlak/ksslllssk/kaallaask/.ksssssk/..kkkkk/...gGg/....t/....t/...t.t','....g..../...gGg/..kkkkk/.kaallak/kssllsssk/kalWWllak/kalWWWlak/ksslllssk/kaallaask/.ksssssk/..kkkkk/...gGg/....t/.....t/....t.t'],
 bab:['.....d...../..dd.D.dd/.dDDdDdDDd/.kdDDdDDdk/klrddrddrrk/klrrrsrrrrk/krrKrrrKrrk/krrKrrrKrrk/kbrrmrmrrbk/.krrrmrrrk/..ksrrrsk/...krrrk/....kkk'],
 candy:['k...kkkkk...k/kk.kccwwck.kk/kpkkcwwcckkpk/kppkwwccwkppk/kpkkwccwwkkpk/kk.kccwwsk.kk/k...kkkkk...k'],
 lolly:['..kkkkk../.kccccck/kcwwwwwck/kcwcccwck/kcwcwcwck/kcwcwwwck/kcwccccck/.kwwwwwk/..kkkkk/...ht/...ht/...ht/...ht/...ht'],
 gum:['..kkk../.kphck/kphccck/kpccwck/kcwccsk/kcccssk/kkkkkkk'],
 hum:['...vv............/..vVVv/..vVVVv/...vVVVv..kkk/...vVVVVvkGGgk/....vVVVkGgKggk/.....vVVkgggrrnnn/......vkgggrrk/......kggwwrk/.....kggwwwk/....kggwwkk/...kgkkkk/.kkgk/kgkk/.k','..........kkk..../.........kGGgk/........kGgKggk/.......kkgggrrnnn/.....vvkgggrrk/...vvVVVVggrk/.vvVVVVVvgwwk/vVVVVVvvggwk/.vvvvv.kggwk/.....kggwkk/...kkgkkk/..kgkk/...k'],
 note:['.ooo./.oyyo/.o..o/.o/yYo/yyo/.o','..ooooo/..oyyyo/..o...o/..o...o/.yo..yo/yYo.yYo/yyo.yyo/.o...o'],
 swal:['...kkk............/....kvvk/.....kvvvk/......kvvvk/......kvvvvk.kkk/.......kvvvkkpppk/..kkkkkkkvvpppKppn/kk....kpppppprrk/..kkkkkkpwwwwwwk/kk......kkwwwkk/..........kkk','.............kkk../kk.........kkpppk/..kkkkkkkkkpppKppn/kk.....kpppppprrk/..kkkkkkpvvvwwwwk/.......kvvvvwwkk/......kvvvkkkk/.....kvvvk/....kvvk/...kkk','..kkk....../...kvvk/....kvvkkk/.kkkkvvpKpn/k..kppprrk/.kkkkwwwk/k....kkk','.......kkk./.kkkkkkpKpn/k..kppprrk/.kkkkvwwk/k..kvvkk/..kvvk/..kkk'],
 swan:['............kkkk.../...........kwwwwk/..........kwwwKwoo/..........kwwkwwooO/..........kwwkkkk/..........kwwwk/...........kwwwk/..kk........kwwwk/.kwwkk......kwwwk/kwwwwwkkkkkkRrRrk/kwsswwwwwwwwwwwwk/.kwwssswwwwwwwwsk/.kkwwwwsssswwwssk/..kkwwwwwwwwwssk/....kkkkkkkkkkk'],
 sheep:['....kkkkk...../..kkwwwwwkk/.kwwwwwwwwwkk/.kwwwwwwwwkffk/kwwwwwwwwkfeek/kwwwwwwwwkffbk/kswwwwwwwwkkk/.kssswwwssk/..kkkkkkkk/...ll...ll/...ll...ll','....kkkkk...../..kkwwwwwkkkk/.kwwwwwwwwkffk/.kwwwwwwwkfeek/kwwwwwwwwkffbk/kwwwwwwwwwkkk/kswwwwwwwwk/.kssswwwsskll/..kkkkkkkk..l/.ll/ll'],
 pot:['.......kk......../......kyyk/.....kkkkkk/....kccccccckk/.kkkkwwwwwwwwk.kk/kwwkwwwrwrwwwkkwk/kwkkwwrrrrrwwkwk/kwk.kwwrrrwwwwwk/kwwkkwwwrwwwwsk/.kkkwwwwwwwssk/....kwwwwwssk/.....kkkkkkk'],
 cup:['kkkkkkkkk.../kTTttttTkkk/kwwwwwwskwk/kwrwgwrsk.k/kwwwwwwskkk/.kwwwwsk/..kkkkk/kcppppppck/.kkkkkkkk'],
 ccake:['.....r...../....rhr/...kkkkk/..kccccck/..khccccck/.kccccchck/.kchccccck/.kkkkkkkkk/.klwlwlwlk/..klwlwlk/..kkkkkkk'],
 macaron:['..kkkkkk../.klhlllllk/kllllllllk/kwwwwwwwwk/kcccccccck/.kcccccck/..kkkkkk'],
 bird:['.k..kkkk../kvkkyyyyk/kvvkyyKyoo/.kvvkyyyk/..kkyYYYk/...kYYYk/....kkk','....kkkk../...kyyyyk/.kkkyyKyoo/kvvvkyyyk/.kvvkYYYk/..kkYYYk/....kkk'],
 bulb:['..c../.ccc/.kkk/kYWyk/kWYyk/kyyyk/.kkk'],
 cam:['...kkkkk..../kkkPPPPPkkkk/kPPPkkkppprk/kPPkAAakpppk/kppkAWakpppk/kppkaaakpppk/kpppkkkppppk/kkkkkkkkkkkk'],
 sun:['.......o......./..o....y....o/...y.......y/.....kkkkk/....khhYYYk/...khhYYYYYk/...khYYYYYYk/oy.kYKYYYKYk.yo/...kYKYYYKYk/...kbYmYmYbk/....kyYmYyk/.....kkkkk/...y.......y/..o....y....o/.......o'],
 bow:['.kk...kk./kpwk.kwpk/kppkkkppk/kpqkwkqpk/kppkkkppk/.kkqkqkk/..kpkpk/..kk.kk'],
 stberry:['...G...G.../..GgG.GgG/...GgGgG/.kkrGgGrkk/khhrrGrrrrk/khrsrrrsrrk/krrrrsrrrrk/.krsrrrsrk/..krrsrrk/...krrrk/....kkk'],
 stbow:['.kkk.....kkk./kwwpkk.kkpwwk/kwpppkkkpppwk/kppqqkhkqqppk/kpppkkrkkpppk/.kkkkqkqkkkk/...kpk.kpk/..kpk...kpk/..kk.....kk'],
 ststar:['.....o...../....oyo/....oyo/.oooyyyooo/oyyyWyyyyyo/.oyyyyyyyo/..oyyyyyo/..oyyoyyo/.oyyo.oyyo/.ooo...ooo'],
 fence:['..k.....k.....k../.kwk...kwk...kwk/.kwk...kwk...kwk/kkwkkkkkwkkkkkwkk/kpwppppkwkppppwpk/kkwkkkkkwkkkkkwkk/.kwk...kwk...kwk/.kwk...kwk...kwk/kkwkkkkkwkkkkkwkk/kpwppppkwkppppwpk/kkwkkkkkwkkkkkwkk/.kwk...kwk...kwk/.kwk...kwk...kwk'],
 orb:['.....k...../.....y/...kkykk/..kyYYYyk/..kYWWWYk/kyyYWWWYyyk/..kYWWWYk/..kyYYYyk/...kkykk/.....y/.....k','.........../.....k/...kkykk/..kyYYYyk/..kYWWWYk/.kyYWWWYyk/..kYWWWYk/..kyYYYyk/...kkykk/.....k/.'],
 petalM:['..kk./.kWpk/kWppk/kpqk/.kk','.kkkk./kWpppk/kpqqk/.kkk','.kk./kWpk/kppk/kpqk/.kk','.kk/kpk/kk','kk./kpk/.kk'],
 swanh:['........kkkkk...../.......kwwwwwkk/......kwwwwwwwwk/......kwwkkkkwwwk/.....kwwkhhhkwwwwk/.....kwwkhhhkwwKwk/.....kwwkhhhhkwwoo/.....kwwkhhhhhkooO/.....kwwwkhhhhhhkO/......kwwwkhhhhhhh/.......kwwwkkhhhhh/..kk....kwwwwkhhhh/.kwwkkkk.kkwwwkkhh/kwwwwwwwkkkRrRrRkh/kwsswwwwwwwwwwwwwk/.kwwssswwwwwwwwwwk/..kkwwwwssswwwwsk/....kkkkkkkkkkkk']
};
// ---- paths and light. auraE: a point on a tilted ring around Berry, z > 0 is in front. auraF: a stage whose front keeps clear of the face. auraS: a picture around its middle. auraG: a drawing made with the kit's masks, kept after the first time
const auraE=(q,a,X,Y,T=0,dy=0)=>[q.x+cos(a)*X*cos(T)-sin(a)*Y*sin(T),q.y+dy+cos(a)*X*sin(T)+sin(a)*Y*cos(T),sin(a)],
 auraF=(s,q)=>{const X=q.x+q.r*.19,Y=q.y+q.r*.12,A=q.r*.9,B=q.r*.8,f={set(x,y,k){const a=(floor(x)+.5-X)/A,b=(floor(y)+.5-Y)/B;if(a*a+b*b>1)s.set(x,y,k)},back:(x,y,k)=>s.back(x,y,k),at:(x,y)=>s.at(x,y),rect(x,y,w,h,k,b){for(let j=0;j<h;j++)for(let i=0;i<w;i++)(b?f.back:f.set)(x+i,y+j,k)}};return f},
 auraS=(s,x,y,p,n,c,b,fl)=>{const r=auraP[p][n],w=r.indexOf('/'),h=r.split('/').length;spr(s,x-w/2,y-h/2,r,auraC[c]||c,b,fl)},
 auraM=new Map(),auraG=(s,x,y,key,w,h,draw,b)=>{let L=auraM.get(key);if(!L){const g=new G(w,h);draw(g);L=[];g.c.forEach((k,n)=>{if(k)L.push([n%w-(w>>1),(n/w|0)-(h>>1),k])});auraM.set(key,L)}x=round(x);y=round(y);for(const [i,j,k] of L)b?s.back(x+i,y+j,k):s.set(x+i,y+j,k)},
 // a leaf or petal with an outline: from x, y in direction a, length L, half width H
 auraL=(g,x,y,a,L,H,e,k,v)=>{const p=[];for(const m of [-1,1])for(let i=0;i<=7;i++){const u=m<0?i/7:1-i/7,b=H*sin(PI*Math.pow(u,.8));p.push([x+cos(a)*L*u-sin(a)*b*m,y+sin(a)*L*u+cos(a)*b*m])}g.lay(g.poly(g.mask(),p),e,k,1);if(v)for(let d=1.5;d<L-2;d+=.8)g.set(x+cos(a)*d,y+sin(a)*d,v)},
 // an aura: f is the stage that spares the face. Rings stay a little higher when Berry sleeps on the ground, so nothing is cut off, and what floats is not darkened by Berry's shadow (ground 1: it is)
 auraA=(fn,crest,ground)=>({fx:(s,q,t,i,g,r)=>{const o=Object.create(s);if(!ground)o.back=(x,y,k)=>k&&s.at(x,y)==='shadow'?s.set(x,y,k):s.back(x,y,k);fn(o,{...q,y:min(q.y,31)},t,i,g,r,auraF(o,q))},crest});
// ---- light and small: stars, hearts, butterflies, glitter, confetti
look('aura:twinkle',auraA((s,q,t,i,g,r,f)=>{[[20,-18,2,4,'gold'],[25,-2,20,2,'pink'],[18,16,32,3,'lila'],[-20,13,7,4,'pink'],[-15,20,24,1,'gold'],[-28,1,30,3,'gold'],[-12,-21,14,3,'lila'],[5,-24,36,2,'sky'],[27,-26,12,1,'gold'],[-26,-18,26,1,'pink'],[24,26,8,2,'gold']].forEach(([x,y,p,z,c])=>{const u=(t+p)%40,n=min(z,u<20?floor(u*.8):floor((31-u)*.7));if(n>=0)auraS(s,q.x+x+.5,q.y+y+.5,'star',n,c,1)})}));
look('aura:heartsa',auraA((s,q,t,i,g,r,f)=>{[[18.5,-15,3,'hRose',0,'#ffb3cd'],[-21,14,2,'hLila',2.2,'#dcc8ff'],[19,14.5,1,'hPink',4,'#ffc4d9']].forEach(([x,y,n,c,p,l],j)=>{const X=q.x+x,Y=q.y+y+sin(t*.16+p)*2.2,b=(t+j*9)%30,d=b<2||b>5&&b<8?1:b<4||b>7&&b<10?2:0;auraS(f,X,Y,'heart',n,c);
 // a soft ring with every heartbeat
 if(d){const R=auraP.heart[n].split('/'),w=R[0].length,h=R.length;for(const [a,e] of d>1?[[2,0],[-2,0],[0,-2],[0,2],[1,1],[-1,1],[1,-1],[-1,-1]]:[[1,0],[-1,0],[0,-1],[0,1]])auraS(s,X+a,Y+e,'heart',n,{k:l,r:l,h:l,d:l,W:l},1)}})}));
look('aura:butterdance',auraA((s,q,t,i,g,r,f)=>{[[18,-15,'flP',0],[-23,11,'flL',1.7],[18,14,'flG',3.1],[-15,-20,'flS',4.4],[-1,21,'flM',5.6]].forEach(([x,y,c,p],i)=>{const w=t*.055*(i%2?1:-1)+p;auraS(f,q.x+x+cos(w)*5,q.y+y+sin(w*2)*3.4,'fly',(t>>1)+i&1,c,i===3||i===1)})}));
look('aura:glitterair',auraA((s,q,t,i,g,r,f)=>{const R=rng(12);for(let i=0;i<330;i++){const u=R(),v=(R()+R()+R()-1.5)*1.25,a=lerp(2.95,-2.1,u),d=lerp(23.5,20,u)+v*(1.2+5.2*sin(PI*u)),k=R(),x=q.x+cos(a)*d+sin(t*.05+k*9)*.7,y=q.y+1+sin(a)*d*.94,z=(t+floor(k*60))%30<3,c=Math.abs(v)<.4?['#ffc94d','#f2b03a','#ffd873'][i%3]:v<0?['#ff8fb8','#ffa9c8','#ff6fa0'][i%3]:['#ff9cc4','#f2b93a','#c9a6ff'][i%3];if(i<15)auraS(s,x,y,'star',z?2:i%4?0:1,i%3?'gold':'pink',1);else if(i%8===0){s.back(x,y,W);s.back(x+1,y,c);s.back(x,y+1,c);s.back(x+1,y+1,i%2?'#e09a2c':'#f0568a')}else s.back(x,y,z?W:c)}}));
look('aura:heartconf',auraA((s,q,t,i,g,r,f)=>{const R=rng(23),C=['cfP','cfL','cfS','cfG','cfM'],H=['hRose','hLila','hSky','hSun','hMin','hPink'];for(let i=0;i<88;i++){const X=fr(i*.7549)*136-40,v=.35+R()*.5,y=((t*v+fr(i*.5698)*78)%78)-11,p=R()*6,x=X+sin(t*.09+p)*3,c=floor(p*.83),m=i%8,b=i%4>0;m===0?auraS(f,x,y,'heart',0,H[i/8%6|0]):m<4?auraS(b?s:f,x,y,'conf',0,C[c],b):m===4?auraS(s,x,y,'conf',3,C[c],1,i&1):auraS(s,x,y,'conf',m===5?4:1+(((t>>2)+i)&1),C[c],1,(t>>3)+i&1)}}));
// ---- they move by themselves: glowing lights, petals
look('aura:fairydust',auraA((s,q,t,i,g,r,f)=>{const C=[['#ffcf4d','#fff0bf'],['#ffa27f','#ffe0cc'],['#ff94bb','#ffd3e2'],['#b99af5','#eadcff']],B=[[21,-16,1,0],[22,8,1,2],[-22,14,1,0],[5,21,1,1],[-8,-23,1,3],[14,-24,0,1],[27,-4,0,0],[-29,2,0,2],[19,20,0,3],[-13,23,0,0]];B.forEach(([bx,by,big,ci],i)=>{const P=T=>[round(q.x+bx+sin(T*.043+i*2.1)*3.6),round(q.y+by+sin(T*.071+i*1.3)*3)],[x,y]=P(t),p=.5+.5*sin(t*.17+i*2.1),R=(big?2.5:1.3)+p*.8,c=C[ci],D=[],S=by>10?(a,b,k)=>D.push([a,b,k]):(a,b,k)=>s.back(a,b,k);
 for(let v=-8;v<=8;v++)for(let u=-8;u<=8;u++){const e=Math.hypot(u,v);if(e<R-1)S(x+u,y+v,W);else if(e<R)S(x+u,y+v,'#fffbe6');else if(e<R+1)S(x+u,y+v,c[0])}
 // the big ones have wings
 if(big){const o=(t+i)%3?0:1;for(const k of [-1,1])for(const [a,b,h] of [[3,-3,0],[4,-4,0],[5,-5,0],[6,-5,0],[7,-4,0],[6,-3,0],[5,-2,0],[4,-2,0],[4,-3,1],[5,-4,1],[6,-4,1],[5,-3,1]])S(x+k*a,y+b+(a>4?o*2:o),h?W:'#9fc4f5')}
 for(let v=-8;v<=8;v++)for(let u=-8;u<=8;u++){const e=Math.hypot(u,v);if(e>=R+1&&e<R+2.4+p*1.6)S(x+u,y+v,c[1])}for(const [a,b,k] of D.reverse())f.set(a,b,k);for(let j=1;j<4;j++){const [a,b]=P(t-j*9);s.back(a+(j&1),b+3+j*2,c[0])}})}));
look('aura:petalrain',auraA((s,q,t,i,g,r,f)=>{const R=rng(8),bl=(x,y,r,k,b)=>auraG(s,x,y,'pb'+r+k,13,13,g=>blm(g,6.5,6.5,r,k%2?'#ffd3e2':W,'#f27fa5','#ffc94d',k*.42),b),hill=x=>{let h=99;for(const [c,w,k] of [[-29,17,9],[3,15,6],[62,15,8],[88,14,7]]){const u=(x-c)/w;if(u*u<1)h=min(h,GR+13-k*Math.sqrt(1-u*u))}return h};
 for(let i=0;i<56;i++){const X=fr(i*.7549)*150-46,z=i%4,v=[.46,.36,.28,.22][z]*(.8+R()*.4),u=(t*v+fr(i*.5698)*62)%62,p=R()*6,y=u-10,w=sin(t*.08+p),x=X+w*[6,5,4,3][z]+u*.22;if(y>min(GR+1+i%5,hill(x)-1))continue;if(i%7===4){bl(x,y,i%2?4:3.2,floor(t*.12+i)%3*2+i%2,1);continue}const k=Math.abs(w)>.75?1:w>-.2&&w<.2?2:0,fl=w<0;z<1?auraS(s,x,y,'petal',k,'pet',1,fl):auraS(s,x,y,'petalS',z===3?3+(k&1):k,'petS',1,fl)}
 for(const [x,k] of [[-33,0],[-22,1],[-3,2],[8,3],[57,1],[68,0],[84,2]])bl(x,hill(x)-(k%2),k%2?3.4:4,k,1);for(let i=0;i<30;i++){const x=-40+i*4.6,y=GR+3+hxx(i)*8;if(hill(x)>90)auraS(s,x,y,'petalS',i%3?1:3+(i&1),'petS',1,i&2)}
 for(let x=-40;x<96;x++){const h=Math.ceil(hill(x));for(let y=h;y<GR+20;y++){const r=floor(y/3),a=((x+(r&1)*3+120)%6),b=((y%3)+3)%3;s.back(x,y,y===h?'#ee8fb0':b===0&&a>1&&a<5||b===1&&(a===1||a===5)||b===2&&a===0?'#ff9dbd':b===2||a===0?'#ffcfdf':'#ffbcd2')}}}));
look('aura:hummers',auraA((s,q,t,i,g,r,f)=>{const P=[[-.78,23],[2.58,25],[.66,23],[3.93,26]];for(let k=0;k<2;k++){const n=(floor(t/26)+k)%4,u=(t%26)/26,A=P[n],B=P[(n+1)%4],v=u<.76?0:(u-.76)/.24,e=v*v*(3-2*v);let d=((B[0]-A[0])%tau+tau+PI)%tau-PI;
 // it waits in the air, then darts around Berry to its next place
 const at=w=>{const a=A[0]+d*w,R=lerp(A[1],B[1],w)+sin(w*PI)*3;return[q.x+cos(a)*R,q.y+sin(a)*R*.94]},[x,y]=at(e),l=v&&v<.97?at(min(1,e+.05))[0]<x:cos(v?B[0]:A[0])>0;if(v)for(let j=1;j<7;j++){const [a,b]=at(max(0,e-j*.07));s.back(a,b,k?'#ff9cc4':'#8cd8dc');s.back(a+1,b,k?'#ffc4d9':'#b9f2ee')}auraS(f,x+(v?0:sin(t*.9+k)*.7),y+(v?0:sin(t*.5+k*2)*1.6),'hum',t+k&1,k?'huP':'huA',0,l)}}));
look('aura:ribbonring',auraA((s,q,t,i,g,r,f)=>{const M=[];for(let k=0;k<340;k++){const a=k/340*tau,p=a*2-t*.08,c=cos(p),[x,y,z]=auraE(q,a,24.5,15,-.12,1.5);M.push([x,y+sin(p)*1.2,z,z>0?c:-c,1.3+2.5*Math.abs(c)])}
 const D=(x,y,b,c,h)=>{const n=round(h);for(let j=-n;j<=n;j++){const v=j/h,k=Math.abs(j)===n?'#c9487f':c>0?(v<0&&c>.55?'#ffe3ee':v>.45?'#ff8fb4':'#ffb3cd'):(v<0&&c<-.55?'#efe4ff':v>.45?'#b48ff0':'#cdb0ff');b?s.back(x,y+j,mix(k,'#a83a6c',.2)):s.set(x,y+j,k)}};for(const [x,y,z,c,h] of M)if(z>0)D(x,y,0,c,h);for(const [x,y,z,c,h] of M)if(z<=0)D(x,y,1,c,h)}));
look('aura:wishes',auraA((s,q,t,i,g,r,f)=>{const C=[['#ffc94d','#fff3b8','#e09a2c'],['#ff8fb8','#ffe3ee','#e0608f'],['#b894f5','#efe4ff','#8a68d4']],N=56,A=(k,j)=>auraE(q,t*.085+k*2.1+.7-j*.04,25,15.5,k*PI/3+.3),dot=(b,x,y,r,c)=>{for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++)if(u*u+v*v<=r*r+.4)b?s.back(x+u,y+v,c):f.set(x+u,y+v,c)},
 // the tail: a light core in a coloured train that gets thinner, h 1 is the core
 T=(k,j,b,h)=>{const [x,y,z]=A(k,j);if((z<=0)!==b)return;const c=C[k];h?j<22&&dot(b,x,y,j<9?1:0,c[1]):dot(b,x,y,j<17?2:j<32?1:0,j<32||j%3?c[0]:c[2])},E=(k,b)=>{const [x,y,z]=A(k,0);if((z<=0)===b)auraS(b?s:f,x,y,'orb',(t>>2)&1,['orbG','orbP','orbL'][k],b)};
 for(let k=0;k<3;k++)E(k,true);for(const h of [1,0])for(let j=1;j<N;j++)for(let k=0;k<3;k++)T(k,j,true,h);for(const h of [0,1])for(let j=N-1;j>0;j--)for(let k=0;k<3;k++)T(k,j,false,h);for(let k=0;k<3;k++)E(k,false)}));
look('aura:lacering',auraA((s,q,t,i,g,r,f)=>{const N=12,w=t*.012;for(let n=0;n<N;n++){const a=n/N*tau-w;hrt(s,q.x+cos(a)*16.6+.5,q.y+sin(a)*16.6+.5,'#ff8fb8',1,1)}for(let y=-29;y<=29;y++)for(let x=-29;x<=29;x++){const d=Math.hypot(x,y);if(d>29||d<7)continue;const a=((Math.atan2(y,x)+w)/tau*N+.5)%1,m=Math.abs(((a+1)%1)-.5)*2,e=24.4+3.4*Math.sqrt(1-m*m);if(d>e)continue;let c=W;if(d>e-1.1)c='#e58fb0';else{const X=(((a+1)%1)-.5)*tau/N*d;if(Math.hypot(X,d-24)<1.7)c='#ffb3cd';else if(d>20.6&&d<21.6)c='#ffc4d9';else if(d<=12.6&&d>11.4)c='#ffc4d9';else if(d>12.6&&d<20.6&&m>.86)c='#ffd9e6'}s.back(q.x+x,q.y+y,c)}}));
look('aura:musicring',auraA((s,q,t,i,g,r,f)=>{const cx=q.x,cy=q.y+1.5,A=26,B=18,N=14,C=['#ffb3cd','#ffd0ae','#ffeaa3','#bdf0cb','#bfe3ff','#d9c6ff','#ffc0e4'],D=['#f0709f','#f09a5f','#e0ae38','#5cc48a','#6fb0ea','#9f7fe0','#e86fb8'],M=[3,5,7,4,2,0,2,3,1,13,11,12,10,8,9,6],on=M[(t>>2)%16],bk=[1,1,0,1,1,1,0];
 const at=(x,y)=>{const u=(x-cx)/A,v=(y-cy)/B,r=Math.hypot(u,v);if(r>1||r<.6)return null;const p=((Math.atan2(v,u)/tau*N)%N+N)%N,n=floor(p),e=p-n,w=Math.hypot(A*sin(p/N*tau),B*cos(p/N*tau))*r*tau/N,A1=(e+(bk[(n+6)%7]?0:9))*w,B1=(1-e+(bk[n%7]?0:9))*w;if(min(A1,B1)<1.8&&r<.86)return B1<1.8&&B1>.4&&r<.82?'#a97fe6':'#8259c6';if(r>.945||r<.64)return D[n%7];if(e*w<1)return D[n%7];return n===on?W:C[n%7]};
 for(let y=floor(cy-B-1);y<=cy+B+4;y++)for(let x=floor(cx-A-1);x<=cx+A+1;x++){const fr=y>cy;let c=at(x+.5,y+.5);if(!c&&fr)for(let k=1;k<4&&!c;k++){const g=at(x+.5,y+.5-k);if(g&&Math.hypot((x+.5-cx)/A,(y+.5-k-cy)/B)>.88)c=k===3?'#c9487f':'#ff9cc4'}if(c)fr?s.set(x,y,c):s.back(x,y,c)}
 for(let k=0;k<4;k++){const b=((t>>2)-k&3)*4+(t&3),u=b/16,a=(M[((t>>2)-(b>>2))&15]+.5)/N*tau,x=cx+cos(a)*A*(.85+u*.35),y=cy+sin(a)*B-u*15-3;auraS(f,x,y,'note',k%2,['pink','lila','gold','sky'][k])}}));
look('aura:glassheart',auraA((s,q,t,i,g,r,f)=>{const X=round(q.x-1.5),Y=round(q.y+1);let L=auraM.get('gh');if(!L){const g=new G(67,61),H=(k,d=0)=>{const P=[];for(let a=0;a<tau;a+=.09)P.push([33.5+k*27*Math.pow(sin(a),3),28.5+d-k*(21*cos(a)-8*cos(2*a)-3.2*cos(3*a)-1.5*cos(4*a))]);return g.poly(g.mask(),P)},m=H(1),D=g.dist(m);L=[];for(let n=0;n<m.length;n++)if(m[n]){const x=n%67-33,y=(n/67|0)-29,a=Math.atan2(y,x);L.push([x,y,D[n],a])}auraM.set('gh',L)}
 const C=['#ff7fae','#ff9ccf','#c9a0ff','#9ab8ff','#7fd0f0','#8fe0c0','#ffcf8a','#ffa0b8'],S=(t*1.6)%110-50;for(const [x,y,d,a] of L){const g=x+y*.6,l=Math.abs(g-S);let c=null;if(d<=2.1)c=l<4?W:C[((a/tau+t*.004)%1+1)%1*8|0];else if(d<=3.1)c=l<5?W:mix(C[((a/tau+t*.004)%1+1)%1*8|0],W,.66);else{if(d<7&&d>4.4&&a>-2.8&&a<-2.2)c=W;else if(d<6.4&&d>4.8&&a>.5&&a<.95)c='#fff6fb';else if((l<3||Math.abs(g-S+7)<1)&&(x+y)&1)c=W}if(c)s.back(X+x,Y+y,c)}
 for(const [x,y,p] of [[-14,-4,0],[15,-13,9],[18,1,18],[-6,17,26],[6,-17,33],[8,15,40]]){const u=(t+p)%46;if(u<14)auraS(s,X+x,Y+y,'star',u<4||u>10?0:1,p%2?'gold':'pink',1)}}));
look('aura:swallows',auraA((s,q,t,i,g,r,f)=>{const L=[];for(let k=0;k<6;k++){const a=t*.05+k/6*tau+sin(k*2.3)*.14,R=k%2?1:.86,[x,y,z]=auraE(q,a,22.5*R,17*R,-.2,1.5);L.push([x,y+sin(t*.23+k*1.7)*1.6,z,k,sin(a)>0])}
 L.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,k,l] of L)if(z<=0)auraS(s,x,y,'swal',2+((t+k*3)%9<6?0:1),k%2?'swaP':'swaW',1,l);for(const [x,y,z,k,l] of L.reverse())if(z>0)auraS(f,x,y,'swal',(t+k*3)%9<6?0:1,k%2?'swaP':'swaW',0,l)}));
look('aura:stained',auraA((s,q,t,i,g,r,f)=>{const N=12,C=['#ffb3cd','#ffd0ae','#fff0ae','#bdf0cb','#bfe3ff','#d9c6ff'],D=['#ff8fb4','#ffb27f','#ffdf73','#8fe0ac','#92cbff','#bd9cf7'],G1='#e0a030',G2='#ffe08a',on=(t>>2)%24;for(let y=-28;y<=28;y++)for(let x=-28;x<=28;x++){const d=Math.hypot(x+.5,y+.5);if(d>28||d<6)continue;const p=((Math.atan2(y+.5,x+.5)/tau+1)%1)*N,n=floor(p),e=p-n,m=Math.abs(e-.5)*2;let c;if(d>27)c=G1;else if(d>25.8)c=(n*2+(e>.5))%2?G2:'#ffd257';else if(d>25)c=G1;else{const h=17.5+1.5*Math.sqrt(1-m*m),w=d*tau/N*(1-m)/2;if(d>h){const o=((p+.5)%N),k=floor(o),r=o-k,l=Math.abs(r-.5)*2,ed=d*tau/N*(1-l)/2;if(ed<.75||d<h+.9)c=G1;else c=(on===k+12)?(d>21?W:'#fffbe8'):Math.hypot((r-.5)*d*tau/N,d-22)<1.7?W:(d>22?D:C)[k%6]}else if(w<.7||d>h-.2)c=G1;else c=on===n?W:(d<13.5?D:C)[(n+3)%6]}s.back(q.x+x,q.y+y,c)}}));
look('aura:photoframe',auraA((s,q,t,i,g,r,f)=>{const x0=5,x1=61,y0=-1,y1=57,fl=t%50,O=(x,y,p,c)=>{const r=auraP[p][0].split('/'),w=r[0].length;auraS(s,x+w/2,y+r.length/2,p,0,c,1);r.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.')for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])s.back(x+i+a,y+j+b,W)}))};
 O(x1-15,y0+2,'cam',fl%8<4?'cam':'camx');O(x0-2,y0+1,'stbow','stk');O(x0-1,y1-14,'stberry','stk');O(x1-12,y1-13,'ststar','stk');
 const T=['WWW.W...W.WWW.W...WWW','W...WW.WW..W..W...W..','WWW.W.W.W..W..W...WW.','..W.W...W..W..W...W..','WWW.W...W.WWW.WWW.WWW'];T.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.')s.back(x0+18+i,y1-8+j,'#c9487f')}));
 const F=(x,y,a,b,c,d,r)=>{const u=max(a+r-x,x-(c-1-r),0),v=max(b+r-y,y-(d-1-r),0);return x>=a&&x<c&&y>=b&&y<d&&u*u+v*v<=r*r+1};
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){if(!F(x,y,x0,y0,x1,y1,6)||F(x,y,x0+5,y0+5,x1-5,y1-10,3))continue;const o=!F(x,y,x0+1,y0+1,x1-1,y1-1,5),e=F(x,y,x0+4,y0+4,x1-4,y1-9,4);s.back(x,y,o||e?'#d9568c':F(x,y,x0+2,y0+2,x1-2,y1-2,4)?(x===x0+2||x===x1-3?(y+61)%6===0:y===y0+2&&(x+60)%6===0)?W:'#ffc4d9':'#ff9cc4')}
 if(fl>44)for(const [x,y] of [[x0+12,y0+12],[x1-14,y1-20],[x0+14,y1-20]])auraS(s,x,y,'star',fl<47?3:1,'gold',1)}));
// ---- medals: planets, pearls, a wreath, tea, doughnuts, sunshine, stars
look('aura:orbit',auraA((s,q,t,i,g,r,f)=>{const T=-.3,E=a=>auraE(q,a,24,16.5,T),
 // two planets, drawn a little smaller when they are far away: a pink one with a ring and a heart, a blue one with a tiny moon
 A=(x,y,z,o,b)=>{const k=z>0?5.4:4.4;auraG(o,x,y,'pA'+k,27,21,g=>{const X=13.5,Y=10.5,R=(a0,a1)=>{for(let a=a0;a<a1;a+=.03){const u=cos(a)*k*1.78,v=sin(a)*k*.34,x=X+u*.95+v*.3,y=Y-u*.3+v*.95-.4;g.rect(x,y,1,2,'#e09a2c');g.set(x,y,a<PI&&a>1.7?'#fff3b8':'#ffd257')}};R(PI,tau);const m=g.disc(g.mask(),X,Y,k);g.lay(m,'#c9487f','#ff9cc4',1);const l=g.disc(g.mask(),X-1.2,Y-1.3,k*.72);for(let n=0;n<m.length;n++)if(m[n]&&g.c[n]==='#ff9cc4')g.c[n]=l[n]?'#ffb9d3':'#f57fae';g.rect(X-3,Y-3.4,2,2,W);hrt(g,X+1.4,Y-1.6,'#ff5c93',0);R(0,PI)},b)},
 B=(x,y,z,o,b)=>{const u=t*.21,m=()=>{const a=x+cos(u)*8.5-1,c=y+sin(u)*2.8-1,h=b?'back':'set';for(const [i,j,k] of [[0,0,W],[1,0,'#ffe9a0'],[0,1,'#ffe9a0'],[1,1,'#f2b43a'],[2,1,'#e09a2c'],[1,2,'#e09a2c'],[2,0,'#f2b43a'],[0,2,'#f2b43a']])o[h](a+i,c+j,k)},w=sin(u)>0;if(w===b)m();auraS(o,x,y,'planB',z<-.5?1:0,'plB',b);if(w!==b)m()},
 L=[[t*.05+1.4,A],[t*.05+1.4+PI*1.02,B]],D=b=>{for(const [w,p] of L){const [x,y,z]=E(w);if((z<=0)===b)p(x,y,z,b?s:f,b)}};
 D(true);for(let i=0;i<30;i++){const [x,y,z]=E((i+.5)/30*tau),b=z<=0;(b?s:f).rect(x,y,2,z>-.6||i%3<1?2:1,i%3?'#a583ee':'#ff7fae',b)}D(false)},'#cdb0ff'));
look('aura:pearlring',auraA((s,q,t,i,g,r,f)=>{const N=22,L=[];for(let i=0;i<N;i++){const a=i/N*tau+t*.02,[x,y,z]=auraE(q,a,24,17,-.12);L.push([x,y,z,i])}L.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,i] of L)if(z<=0)auraS(s,x,y,'pearl',z<-.7?0:1,i?'prl':'prlG',1);for(const [x,y,z,i] of L.reverse())if(z>0){auraS(s,x,y,'pearl',z>.55?3:z>.2?2:1,i?'prl':'prlG')}for(const [x,y,z,i] of L)if(i===0||i===11)if((t>>1)%9<6)auraS(s,x-1,y-1,'star',i?0:(t>>1)%9<4?2:1,i?'pink':'gold',z<=0)},'#e6c2ea'));
look('aura:seasons',auraA((s,q,t,i,g,r,f)=>{const X=round(q.x),Y=round(q.y),S=70;let L=auraM.get('sea');if(!L){const g=new G(S,S),R=rng(5),C=S/2,P=(a,d=21.5)=>[C+cos(a)*d,C+sin(a)*d],B=(x,y,r,e,k,h=W)=>{g.lay(g.disc(g.mask(),x,y,r),e,k,1);g.set(x-r*.4,y-r*.4,h)},F=(...p)=>auraL(g,...p);
  // a base ring, leaves in a lane outside and a lane inside, then what blooms
  for(let k=0;k<4;k++){const m=g.mask();for(let i=0;i<34;i++)g.disc(m,...P((k+i/33)*PI/2-PI/2+.02,21.5),3);g.fill(m,['#7fd48c','#4fae6a','#c9582a','#5fb8a4'][k])}
  for(const o of [1,-1])for(let i=0;i<44;i++){const a=(i+(o>0?.5:0))/44*tau-PI/2,k=floor(((a+PI/2)/tau*4)%4),d=21.5+o*2.2,[x,y]=P(a,d),v=a+PI/2+o*-.75+(R()-.5)*.4;if(k===0)F(x,y,v,7.5,2.6,'#4fae6a','#b5edb0','#7fd48c');else if(k===1)F(x,y,v,8,2.7,'#2f8f5b','#7fd48c','#4fae6a');else if(k===2)F(x,y,v,8,3,['#c9582a','#b8452f','#c98a2b'][i%3],['#ff9f5c','#ff7f66','#ffcb5c'][i%3],['#e0702f','#d9583f','#e8a63a'][i%3]);else{for(const w of [-.5,0,.5])for(let d=0;d<7;d++)g.set(x+cos(v+w)*d,y+sin(v+w)*d,d>4?'#e6fbf6':(d+i)%2?'#3f8f7f':'#5fb8a4')}}
  for(const [u,d,r,k] of [[.1,22.5,4.4,0],[.3,20.4,3.6,1],[.5,22.6,4.6,0],[.7,20.6,3.6,1],[.9,22.6,4.2,0]]){const [x,y]=P(-PI/2+u*PI/2,d);blm(g,x,y,r,k?W:'#ffc4d9','#e0608f','#ffc94d',u*9)}
  for(const [u,r] of [[.14,4.8],[.5,5.8],[.86,4.8]]){const [x,y]=P(u*PI/2,21.5);blm(g,x,y,r,'#ffd257','#d9861e','#8a5034',u*7,9);g.fill(g.disc(g.mask(),x,y,r*.36),'#8a5034');g.set(x-1,y-1,'#c08050')}
  for(const [u,d] of [[.22,21],[.52,22.5],[.8,20.6]]){const [x,y]=P(PI/2+u*PI/2,d);if(u===.52){B(x,y,3.4,'#c9582a','#ff9f4a','#ffe0b0');g.rect(x-1,y-2,1,4,'#f07f35');g.rect(x+1,y-2,1,4,'#f07f35');g.rect(x-.5,y-5,2,2,'#4fae6a')}else{B(x,y+.6,2.5,'#8a5034','#d9995c','#ffe0b0');g.rect(x-2.4,y-2.6,5,2,'#8a5034')}}
  for(const [u,d] of [[.14,21.6],[.5,21.6],[.86,21.6]]){const [x,y]=P(PI+u*PI/2,d);for(const [a,b] of [[-1.8,.6],[1.8,.6],[0,-1.8]])B(x+a,y+b,2.2,'#b3123a','#ff4d6d')}for(const u of [.3,.7]){const [x,y]=P(PI+u*PI/2,24);for(let i=0;i<4;i++){const a=i*PI/4;for(let d=-2;d<=2;d++)g.set(x+cos(a)*d*1.2,y+sin(a)*d*1.2,W)}}
  L=[];g.c.forEach((k,n)=>{if(k)L.push([n%S-C,(n/S|0)-C,k])});auraM.set('sea',L)}
 for(const [x,y,k] of L)y<-6&&x>-10?s.back(X+x,Y+y,k):f.set(X+x,Y+y,k);
 // one small thing comes loose in every season
 for(let k=0;k<4;k++)for(let j=0;j<2;j++){const u=fr(t*.013+k*.27+j*.5),a=-PI/4+k*PI/2+(j-.5)*.7,x=q.x+cos(a)*(26+u*5)+sin(u*9+k)*2,y=q.y+sin(a)*22+u*22-4;if(y>GR+11)continue;k===0?auraS(s,x,y,'petalS',j,'petS',1):k===1?auraS(s,x,y-u*16,'star',0,'gold',1):k===2?auraS(s,x,y-6,'petalS',j,{p:'#ff9f5c',q:'#e0702f',W:'#ffcb5c'},1):auraS(s,x,y,'star',0,'sky',1)}},'#8fe0ac'));
look('aura:teatime',auraA((s,q,t,i,g,r,f)=>{const I=[['pot',0],['ccake',0],['cup',1],['macaron',0],['ccake',0],['cup',1]],L=[],E=a=>auraE(q,a,22.5,18,-.06,1);I.forEach(([p,v],j)=>{const [x,y,z]=E(j/6*tau+t*.026+.1);L.push([x,y+sin(t*.17+j*2)*.9,z,p,v,j])});L.sort((a,b)=>b[2]-a[2]);
 const D=([x,y,z,p,v,j],o,b)=>{auraS(o,x,y,p,0,p==='ccake'&&j>3?'teaL':'tea',b);if(v)for(const h of [0,1])for(let k=0;k<4;k++)o[b?'back':'set'](x-3.5+h*3+(sin(k*1.4-t*.3+h*2)>0?1:0),y-6-k-h,k<2?W:'#ffb3cd')};for(const l of L)if(l[2]<=0)D(l,s,1);for(let k=0;k<30;k++){const [x,y,z]=E((k+.5)/30*tau),b=z<=0;(b?s:f).rect(x,y,2,2,k%2?'#f08fb4':'#ffb8d2',b)}for(const l of L.reverse())if(l[2]>0)D(l,f,0)},'#ff9cc4'));
look('aura:donuts',auraA((s,q,t,i,g,r,f)=>{const C=['doP','doC','doM','doL','doY'],Z=[7.3,5.4,6.4,5.4,6.4],S=['#ff5c93','#ffd257','#6fb0ea','#5cc48a',W],L=[];for(let j=0;j<5;j++){const a=j/5*tau+t*.026+.28;L.push([q.x+cos(a)*20.5,q.y+sin(a)*20-Math.abs(sin(t*.16+j))*1.5,sin(a),j])}
 // they roll: the icing and the sprinkles turn, the light stays
 for(const [x,y,z,j] of L){const b=z<=-.25,R=Z[j],c=auraC[C[j]],n=floor(fr((t*.075+j)/tau)*20);auraG(b?s:f,x,y,'do'+j+'_'+n,19,19,g=>{const M=9.5,w=n/20*tau,h=max(1.4,R*.27),m=g.disc(g.mask(),M,M,R);g.lay(m,c.k,c.d,1);const p=[];for(let k=0;k<40;k++){const a=k/40*tau,d=R-1.5+.75*sin(a*5)+.35*sin(a*3+1);p.push([M+cos(a+w)*d,M+sin(a+w)*d])}g.fill(g.poly(g.mask(),p),c.i);for(let a=-2.75;a<-1.5;a+=.12)g.set(M+cos(a)*(R-2.4),M+sin(a)*(R-2.4),c.h);for(let a=.2;a<1.5;a+=.12)g.set(M+cos(a)*(h+1.3),M+sin(a)*(h+1.3),c.j);
  const s7=R>6?9:6;for(let k=0;k<s7;k++){const a=k/s7*tau+w,d=(R+h)/2+(k%2?.7:-.5),X=M+cos(a)*d,Y=M+sin(a)*d;g.set(X,Y,S[(k+j)%5]);if(R>6)g.set(X+(k%3?1:0),Y+(k%3?0:1),S[(k+j)%5])}g.lay(g.disc(g.mask(),M,M,h+.9),c.k,c.k,1);const o=g.disc(g.mask(),M,M,h);for(let k=0;k<o.length;k++)if(o[k])g.c[k]=null},b)}},'#ffb98a'));
look('aura:sunring',auraA((s,q,t,i,g,r,f)=>{const n=i>=9&&i<=20?i-8:0,X=round(q.x),Y=round(q.y);auraS(s,q.x,q.y-21+sin(t*.12)*.8,'sun',0,'sun',1);
 for(let y=-40;y<=40;y++)for(let x=-40;x<=40;x++){const d=Math.hypot(x,y);if(d<13||d>40)continue;const p=((Math.atan2(y,x)+t*.012)/tau*24+24)%24,k=p|0,m=Math.abs(p-k-.5)*2,L=(k%2?21.5:26)+n*1.1+sin(t*.15+k*1.7)*.8;if(d<14.6)s.back(X+x,Y+y,d<13.8?'#ffe08a':'#f5b53a');else if(d>15.6&&d<L){const w=1-(d-15.6)/(L-15.6);if(m<w*.98)s.back(X+x,Y+y,k%2?(m>w*.98-.3?'#ff9f6f':'#ffc9a0'):m>w*.98-.24?'#f5b53a':d<19.5?'#fff3b8':'#ffdf7a')}else if(n&&d>L+2&&d<L+3.2&&k%2===0&&m<.3)s.back(X+x,Y+y,'#ffd257')}},'#ffd257'));
look('aura:constell',auraA((s,q,t,i,g,r,f)=>{const P=[[[[-6,-2],[-3,-5],[0,-2],[3,-5],[6,-2],[0,5]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]],[[[-6,-4],[-6,3],[0,-1],[6,-4],[6,3],[-3,6],[3,6]],[[0,1],[1,2],[2,0],[2,3],[3,4],[4,2],[2,5],[2,6]]],[[[-5,-2],[-4,3],[0,7],[4,3],[5,-2],[-4,-6],[4,-6],[0,-3]],[[0,1],[1,2],[2,3],[3,4],[4,7],[7,0],[5,7],[6,7]]],[[[6,-4],[3,-6],[1,-3],[3,1],[1,5],[-4,5],[-6,-1]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]]],X=round(q.x),Y=round(q.y),w=t*.012,LN=(x0,y0,x1,y1,k)=>{const n=max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<=n;j++)s.back(X+round(x0+(x1-x0)*j/n),Y+round(y0+(y1-y0)*j/n),k)};
 for(let k=0;k<4;k++){const a=w+k*PI/2-PI/4,x=round(cos(a)*21.5),y=round(sin(a)*21.5),[V,E]=P[k];V.forEach(([a,b],j)=>{if((t>>3)%V.length===j)auraS(s,X+x+a+.5,Y+y+b+.5,'star',1,'gold',1);else{s.back(X+x+a,Y+y+b,W);for(const [c,d] of [[1,0],[-1,0],[0,1],[0,-1]])if((j+k)%2===0)s.back(X+x+a+c,Y+y+b+d,'#ffb52e')}});for(const [a,b] of E)LN(x+V[a][0],y+V[a][1],x+V[b][0],y+V[b][1],k%2?'#e0609a':'#7d5fd0');
  const b=a+PI/4;auraS(s,X+cos(b)*21.5+.5,Y+sin(b)*21.5+.5,'star',k%2?2:1,k%2?'gold':'pink',1);for(const o of [-.13,.13])LN(round(cos(b+o)*16),round(sin(b+o)*16),round(cos(b+o)*27),round(sin(b+o)*27),'#c0a3f5')}
 for(let y=-31;y<=31;y++)for(let x=-31;x<=31;x++){const d=Math.hypot(x+.5,y+.5);if(d>30||d<13.4)continue;const a=((Math.atan2(y+.5,x+.5)-w)/tau*48%48+48)%48|0;if(d>28.9||d<14.5)s.back(X+x,Y+y,'#9a78e0');else if(d>27.6||d<15.8)s.back(X+x,Y+y,a%2?'#cdb0ff':'#efe4ff');else s.back(X+x,Y+y,d>26.6||d<16.8?'#d9c6ff':(a*7+(d|0)*5)%37===0?W:'#ebe0ff')}},'#cdb0ff'));
// ---- treasures: they grow in four stages (g)
look('aura:flowerclock',auraA((s,q,t,i,g,r,f)=>{const D=new Date(),m=D.getMinutes()/60,h=(D.getHours()%12+m)/12,R=21.5,GE='#3f9a5f',GL='#a9eba9',
 put=(x,y,a,key,w,fn)=>{const b=sin(a)<-.3&&cos(a)>-.35;auraG(b?s:f,x,y,key,w,w,fn,b)};
 for(let n=0;n<12;n++){const a=n/12*tau-PI/2,x=q.x+cos(a)*R,y=q.y+sin(a)*R,o=n%3===0,C=o?['#ff7fae','#c9386f','#ffb3cd']:n%2?[W,'#f27fa5','#ffe3ee']:['#dcc8ff','#9a78e0','#f0e6ff'];
  if(g<2)put(x,y,a,'fcb'+n,23,G=>{const X=11.5,P=d=>[X+cos(a)*d,X+sin(a)*d];auraL(G,...P(-2),a,o?9:7.6,o?3.4:3,C[1],C[0]);G.set(...P(3),C[2]);for(const v of [-.62,.62])auraL(G,...P(-4),a+v,6.4,2,GE,GL)});
  else if(g<3)put(x,y,a,'fch'+n,25,G=>{const X=12.5,P=d=>[X+cos(a)*d,X+sin(a)*d];for(const v of [-1.2,1.2])auraL(G,...P(-3.4),a+v,7,2,GE,GL);for(const v of [-.72,.72,0])auraL(G,...P(-3.6),a+v,o?10:8.6,o?3.2:2.8,C[1],v?C[0]:C[2]);G.set(...P(5),'#ffc94d');G.set(...P(-3),GE)});
  else put(x,y,a,'fco'+n,21,G=>{blm(G,10.5,10.5,o?5.2:4.2,C[0],C[1],'#ffc94d',a)})}
 // the hands: a heart for the hour, a star for the minute
 if(g>1)for(const [v,l,k] of [[m,18.5,0],[h,15.5,1]]){const a=v*tau-PI/2,c=cos(a),e=sin(a);for(let d=q.r+1.6;d<l;d+=.5)for(const o of [-1,1,0])f.set(q.x+c*d-e*o*.9,q.y+e*d+c*o*.9,o?'#c9822a':'#ffd257');k?auraS(f,q.x+c*l,q.y+e*l,'heart',0,'hGold'):auraS(f,q.x+c*l,q.y+e*l,'star',2,'gold')}
 for(let k=0;k<72;k++){const a=k/72*tau,x=q.x+cos(a)*R,y=q.y+sin(a)*R;s.back(x,y,k%2?'#63c983':'#2f8f5b');if(g>1&&k%6===3)auraG(s,x,y,'fcl'+k,19,19,G=>{for(const v of [0,PI])auraL(G,9.5,9.5,a+v+(k%12<6?.5:-.5),7,2,GE,GL)},1)}
 // grown up, butterflies visit the flowers
 if(g>3)[[1,'flS'],[4,'flP'],[7,'flL'],[10,'flG']].forEach(([n,c],k)=>{const u=(t+k*31)%120,e=u<96?0:sin((u-96)/24*PI),a=(n+.5)/12*tau-PI/2,x=q.x+cos(a)*(28.5+e*5),y=q.y+sin(a)*(26+e*4)-e*3;auraS(s,x+sin(t*.1+k),y,'fly',e||(t+k*7)%16<4?(t>>1)&1:0,c,1)})},'#ff8fb8'));
look('aura:lanterns',auraA((s,q,t,i,g,r,f)=>{const N=[2,4,6,7][g-1],L=[];for(let j=0;j<N;j++){const a=j/N*tau+t*.018-PI/2+(g<2?.9:.35),[x,y,z]=auraE(q,a,21.5,20.5);L.push([round(x-.5)+.5,round(y+sin(t*.13+j*2))+1.5,z,j])}
 L.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,j] of L)if(z<=0)auraS(s,x,y,'lantern',(t>>3)+j&1,'lan'+j,1);for(const [x,y,z,j] of L.slice().reverse())if(z>0)auraS(s,x,y,'lantern',(t>>3)+j&1,'lan'+j);
 // they glow one after the other
 for(const [x,y,z,j] of L){const w=max(0,sin(t*.12-j*tau/N)),R=6.6+w*2.6;s.disc(x,y-1,R,'#fff3c4',1);if(w>.55)for(let k=0;k<8;k++){const a=k*PI/4+.4;s.back(x+cos(a)*(R+1.6),y-1+sin(a)*(R+1.6),'#ffc94d')}}},'#ffd257'));
look('aura:threeb',auraA((s,q,t,i,g,r,f)=>{const N=min(3,g),L=[],C=['bWild','bCrea','bChoc'];for(let j=0;j<N;j++){const a=j/3*tau+t*.045,h=Math.abs(sin(t*.2+j*1.1))*2.4,[x,y,z]=auraE(q,a,20.5+h*.4,18);L.push([x,y-h,z,j])}
 for(const [x,y,z,j] of L)if(z<=0)auraS(s,x,y,'bab',0,C[j],1);if(g>3){const B=[0,1,2].map(j=>auraE(q,(j+.5)/3*tau+t*.045,20.5,18));for(const [x,y,z] of B)if(z<=0)auraS(s,x,y+1,'bow',0,'bowP',1);for(let k=0;k<150;k++){const a=k/150*tau,w=sin(a*6-t*.27),[x,y,z]=auraE(q,a,20.5,18),f=z<=0?'back':'set',l=w>0;s[f](x,y,l?'#ff9cc4':'#ffd9e6');s[f](x,y+1,l?'#ff8fb8':'#ffc4d9');s[f](x,y-1,'#c9487f');s[f](x,y+2,'#c9487f')}for(const [x,y,z] of B)if(z>0)auraS(s,x,y+1,'bow',0,'bowP')}
 for(const [x,y,z,j] of L)if(z>0)auraS(s,x,y,'bab',0,C[j])},'#ff8fb8'));
// ---- epic: something big happens on a cheer
look('aura:candyswirl',auraA((s,q,t,i,g,r,f)=>{const n=i-9,hit=n>2&&n<9,k=n>=9&&n<12?1+(12-n)*.2:1,T=-.14,C=['#ff6fa0','#ffc94d','#7fbdf5','#6fcf97','#b48cf5'],O=[['candy','swP'],['lolly','swL'],['candy','swM'],['lolly','swP'],['candy','swG']],I=[['gum','swG'],['gum','swS'],['gum','swP'],['gum','swL']],L=[];
 O.forEach((p,j)=>{const [x,y,z]=auraE(q,j/5*tau+t*.04+.35,24*k,17.5*k,T);L.push([x,y-(p[0]==='lolly'?1:0),z,p,j])});I.forEach((p,j)=>{const [x,y,z]=auraE(q,j/4*tau-t*.055+1.4,16.5*k,13*k,T);L.push([x,y,z,p,j+5])});
 // the cheer: every sweet bursts into sugar and stars
 if(hit)for(const [x,y,z,p,j] of L){const c=auraC[p[1]],m=n-3,u=m/6;if(m<2){auraS(s,x,y,'star',4,m?'pink':'gold',1);for(let v=-4;v<=4;v++)for(let w=-4;w<=4;w++)if(v*v+w*w<20)s.back(x+w,y+v,m?'#ffe3ee':'#fff3b8')}for(let r=0;r<10;r++){const a=r/10*tau+j*1.3,d=3+m*(2.6+r%3*.5),X=x+(x-q.x)*u*.7+cos(a)*d,Y=y+(y-q.y)*u*.7+sin(a)*d*.9+m*m*.16,z=m<4?2:1;if(r%5===0)auraS(s,X,Y,'star',m<3?2:m<5?1:0,r?'gold':'pink',1);else if(r%5===1)hrt(s,X,Y,c.c,m<3?1:0,1);else{s.rect(X,Y,z,z,r%2?c.c:W,1);if(r%2===0)s.back(X+z,Y+1,c.k)}}}
 else{L.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,[p,c]] of L)if(z<=0)auraS(s,x,y,p,0,c,1);for(const [x,y,z,[p,c]] of L.reverse())if(z>0)auraS(f,x,y,p,0,c)}
 // two arms of sugar sprinkles turn between the sweets
 for(let r=0;r<2;r++)for(let j=0;j<56;j++){const u=j/56,a=r*PI+t*.04+u*5.2,g=1+(hit?(n-2)*.13:0),[x,y,z]=auraE(q,a,(10+u*19)*g,(7+u*12.5)*g,T),h=(hxx(r*61+j)-.5)*(1.5+u*2.6);if(j%9===4){auraS(s,x,y+h,'star',0,r?'gold':'pink',1);continue}s.rect(x,y+h,j%3?2:1,j%3===1?2:1,C[(j*2+r)%5],1)}},'#ff9cc4'));
look('aura:stringlights',auraA((s,q,t,i,g,r,f)=>{const n=i-9,up=n>=0&&n<12?sin((n+1)/13*PI):0,w=t*.1,G1=[],G2=[],HL=[],bulb=(o,x,y,k,b)=>{const lit=up?((k-n*1.5)%4+4)%4<2.6:(t+k*7)%26<17,p=k%3===2;auraS(o,x,y+3,'bulb',0,lit?p?'bulP':'bulb':'bul0',b);if(lit)HL.push([x,y+4,p])};
 for(let k=0;k<=140;k++){const x=-42+k,p=((x+42)%28)/28;G1.push([x+sin(w+x*.05)*up*2,-2+sin(p*PI)*8+sin(w+x*.07)*(.7+up*3.4),k])}G1.forEach(([x,y,k])=>{if(k%7===3)bulb(s,x+.5,y,k/7|0,1)});
 for(let k=0;k<180;k++){const a=k/180*tau+.12,[x,y,z]=auraE(q,a,25,14.5,.14,1);G2.push([x,y+Math.abs(sin(a*4))*1.6+sin(w*1.4+a*3)*(.4+up*3),z,k])}
 for(const [x,y,z,k] of G2)if(z<=0&&k%12===6)bulb(s,x,y,k/12|0,1);for(const [x,y,z] of G2)z<=0?s.back(x,y,'#b98ac9'):s.set(x,y,'#b98ac9');for(const [x,y,z,k] of G2)if(z>0&&k%12===6)bulb(f,x,y,k/12|0,0);for(const [x,y] of G1)s.back(x,y,'#b98ac9');
 for(const [x,y,p] of HL)for(let v=-7;v<=7;v++)for(let u=-7;u<=7;u++){const d=Math.hypot(u,v);if(d<4.4+up*1.8)s.back(x+u,y+v,p?'#ffd0e0':'#fff0bf')}if(up)for(let k=0;k<16;k++){const x=((k*47)%104)-24,y=((k*29)%20)+n*3.4-6;auraS(s,x,y,'star',(n+k)%3,k%3?'gold':'pink',1)}},'#ffd873'));
look('aura:petalwhirl',auraA((s,q,t,i,g,r,f)=>{const n=i-9,on=n>=0&&n<12,e=on?min(1,(n+1)/4)*(n>7?(12-n)/5:1):0,CO=['petA','petB','petC','petA','petB','petD'];let W0=auraM.get('whirl');
 // the way of the petals: from the ground, under the chin, behind the head and once over the top
 if(!W0){const Y=curve([[0,53,5],[.091,52,12],[.27,46.5,16],[.4545,39.5,21],[.636,27,24],[.727,17,25],[.818,3.8,25.5],[.909,.8,26],[1,-2,24]],24),o=[];let d=0;for(let k=0;k<Y.length;k++){const [v,y,R]=Y[k],a=PI-v*2.75*tau,p=[cos(a)*R,y+sin(a)*R*.2,sin(a),v];if(k)d+=Math.hypot(p[0]-o[k-1][0],p[1]-o[k-1][1]);p.push(d);o.push(p)}W0=[];for(let k=0,j=0;k<400;k++){while(j<o.length-2&&o[j+1][4]<d*k/400)j++;W0.push(o[j])}auraM.set('whirl',W0)}
 const at=w=>{const p=W0[floor(fr(w)*400)],g=1+e*(.25+.4*p[3]);return[q.x+p[0]*g,p[1]-e*6*p[3],p[2],p[3]]},N=54,L=[],go=t*.0032+(on?n*.03:0),D=(o,x,y,k,v,b)=>{if(k%9===4&&v>.15)auraG(o,x,y,'wb'+(k%2)+((t>>2)+k)%3,11,11,g=>blm(g,5.5,5.5,3.2,k%2?W:'#ffc4d9','#e8628f','#ffc94d',((t>>2)+k)%3*.42),b);else if(v>.4&&!b&&k%3<2)auraS(o,x,y,'petal',k%3,CO[k%6],b,k&1);else auraS(o,x,y,'petalM',v<.1?3+(k&1):(k+(t>>3))%3,CO[k%6],b,k&1)};
 for(let k=0;k<N;k++){const [x,y,z,v]=at(k/N+go);L.push([x,y+(k%2?1.6:-1.4)*(.3+v),z,k,v])}L.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,k,v] of L)if(z<=0)D(s,x,y,k,v,1);for(const [x,y,z,k,v] of L.reverse())if(z>0)D(f,x,y,k,v,0);
 if(on)for(let k=0;k<20;k++){const a=k*2.4,d=14+n*(2.2+k%4*.7),x=q.x+cos(a)*d,y=q.y+8+sin(a)*d*.6-n*2.2;k%3?auraS(s,x,y,'petalM',k%3,CO[k%6],1,k&1):auraS(s,x,y,'star',n<7?1:0,'gold',1)}},'#ff9cc4'));
look('aura:twoswans',auraA((s,q,t,i,g,r,f)=>{const n=i-9,X=round(q.x-1),Y=GR+4,on=n>=0&&n<12,e=on?n<3?(n+1)/3:n>9?(12-n)/3.4:1:0,L=[];
 if(e===1){hrt(s,X+.5,Y-1.5,n&1?'#ff3d7c':'#ff5c93',1);for(const k of [0,1])auraS({set:(x,y,c)=>{if(!(c==='#ffc4d9'&&Math.abs(x-X)<4&&y>Y-5&&['#ff5c93','#ff3d7c',W].includes(s.at(x,y))))f.set(x,y,c)}},X+(k?9:-8),Y-2,'swanh',0,'swan',0,!!k);for(let k=0;k<9;k++){const u=fr(n*.1+k*.31);hrt(s,X+(k-4)*7+sin(u*6+k)*2,Y-14-u*36,k%2?'#ff8fb8':'#ff5c93',u<.6?1:0,1)}}
 else for(let k=0;k<2;k++){const a=t*.032+k*PI,d=cos(a)<0?-1:1;L.push([lerp(X+cos(a)*22,X+d*12,e),lerp(Y+sin(a)*6.4,Y+4,e),sin(a),e>.2?d>0:sin(a)>0])}
 L.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,fl] of L)if(z<=0&&e<=.2)auraS(s,x,y-6.5,'swan',0,'swan',1,fl);for(const [x,y,z,fl] of L.reverse())if(z>0||e>.2)auraS(f,x,y-6.5,'swan',0,'swan',0,fl);
 for(let k=0;k<3;k++){const u=(t+k*17)%50;if(u<9)auraS(s,X+[-24,4,23][k],Y+[4,8,-2][k],'star',u<3||u>6?0:1,{o:'#8fc4f5',y:W,Y:W,W},1)}
 for(let y=-9;y<=9;y++)for(let x=-29;x<=29;x++){const r=Math.hypot(x/28,y/8.4);if(r>1||r<.42)continue;const w=fr((r*9-t*.12-(on?n*.3:0))/2)*2;s.back(X+x,Y+1+y,r>.94||r<.47?'#6fa8e8':w<.5&&(x*3+y*5+(t>>2)+99)%7<4?W:w<1?'#c4e6ff':'#a5d8ff')}},'#a5d8ff',1));
// ---- secrets
look('aura:dizzybirds',auraA((s,q,t,i,g,r,f)=>{const X=q.x+1,Y=q.y-q.r-7,L=[];for(let k=0;k<6;k++){const a=k/6*tau+t*.11;L.push([X+cos(a)*14,Y+sin(a)*4.6,sin(a),k])}L.sort((a,b)=>b[2]-a[2]);const D=([x,y,z,k],b)=>k%2?auraS(s,x,y,'star',1,k===3?'pink':'gold',b):auraS(s,x,y,'bird',(t>>1)+k&1,['biY',0,'biS',0,'biP'][k],b,z>0);for(const l of L)if(l[2]<=0)D(l,1);for(const l of L.reverse())if(l[2]>0)D(l,0)},'#ffd257'));
look('aura:twelvemoons',auraA((s,q,t,i,g,r,f)=>{const on=(t>>3)%12;for(let k=0;k<12;k++){const a=k/12*tau+PI/2+t*.006,x=round(q.x+cos(a)*22),y=round(q.y+sin(a)*21.5),b=sin(a)<-.2,p=k/12,z=k===on;auraG(b?s:f,x,y,'mo'+k+z,17,17,g=>{const m=g.disc(g.mask(),8.5,8.5,4.6),D=g.dist(m);for(let j=0;j<17;j++)for(let i=0;i<17;i++){const n=j*17+i,u=i-8,v=j-8,d=Math.hypot(u,v);if(!m[n]){if(z&&d<6.6)g.c[n]=d<5.7?'#ffe08a':(i+j)&1?'#ffd257':null;continue}const w=Math.sqrt(max(0,21-v*v)),e=min(cos(p*tau)*w,w-3.1),l=k===6||(k&&(p<.5?u>=e:u<=-e));g.c[n]=D[n]<=1?z?'#e09a2c':'#9a78e0':l?u+v<-3?W:u+v>4?'#ffe69a':'#fff3c4':z?'#d3bcff':'#c4aaf5'}if(k===6){for(const [i,j] of [[5,8],[6,9],[7,8],[9,8],[10,9],[11,8]])g.set(i,j,'#a8683c');g.set(8,11,'#d9568c');g.set(5,10,'#ffb3c4');g.set(11,10,'#ffb3c4')}},b)}for(let k=0;k<12;k++){const a=(k+.5)/12*tau+PI/2+t*.006,z=(t>>3)%12===k;auraS(s,round(q.x+cos(a)*22)+.5,round(q.y+sin(a)*21.5)+.5,'star',z?1:0,'gold',1)}},'#ffe08a'));
look('aura:heartdisco',auraA((s,q,t,i,g,r,f)=>{const X=13,Y=7,C=['#ffc4d9','#cdb0ff','#a5d8ff','#ffe3ee','#ff9cc4','#efe4ff'];for(let y=-20;y<0;y++)s.back(X,Y-6+y,'#c795c4');for(let y=-8;y<=8;y++)for(let x=-9;x<=9;x++){const u=x/8.2,v=-(y-1)/7.4,h=(u*u+v*v-1)**3-u*u*v*v*v;if(h>0)continue;const e=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const u=(x+a)/8.2,v=-(y+b-1)/7.4;return(u*u+v*v-1)**3-u*u*v*v*v>0}),tx=floor((x+20+t*.12)/3),ty=floor((y+20)/3),z=sin(tx*2.1+ty*3.7+t*.35);s.back(X+x,Y+y,e?'#8a68d4':((y+20)%3===0||floor(x+20+t*.12)%3===0)?'#b79cf2':z>.72?W:C[((tx*5+ty*3)%6+6)%6])}
 for(let k=0;k<3;k++)if((t+k*9)%27<7)auraS(s,X+[-6,5,1][k],Y+[-5,-2,5][k],'star',(t+k*9)%27<2||(t+k*9)%27>4?0:1,'gold',0);
 // hearts of light wander over the room, small ones in between
 const D=['#ffa9c8','#ffd873','#92cbff','#c0a0f5','#8fe0ac','#ffb48a'];for(let k=0;k<34;k++){const r=k%5,x=((k*37+t*(.3+r*.06))%144+144)%144-44,y=[4,15,27,40,51][r]+sin(t*.03+k*2)*3.4,b=(t+k*5)%40<30;hrt(s,x,y,b?D[k%6]:mix(D[k%6],W,.45),k%3===2?0:1+(k*7%4<2),1)}},'#ff8fbb'));
// ---- legendary: a lilac evening of clouds and sleepy sheep. r makes all of them jump and the stars fall
look('aura:sweetdreams',auraA((s,q,t,i,g,r,f)=>{const FX=54,X=x=>((x%150)+150)%150-44;
 for(let k=0;k<5;k++){const x=100-((t*.5+k*29+17)%145),d=x-FX,j=Math.abs(d)<15?cos(d/15*PI/2)*15:0,w=Math.abs(sin(t*.32+k*2))*1.2,h=max(j||w,r*(6+7*Math.abs(sin(t*.45+k*.5))));auraS(f,x,GR+6-h,'sheep',h>2.5?1:0,k===2?'shpP':'shp',0,1)}
 // a little fence, stars on threads, the moon: it sleeps until Berry moves
 auraS(s,FX,GR+5,'fence',0,'fen',1);
 [[-32,9,0],[-15,3,1],[3,8,2],[19,0,0],[70,10,1],[84,4,2]].forEach(([x,y,k])=>{const w=sin(t*.07+x)*1.4;k===2?auraS(s,x+w,y+3,'heart',0,'hPink',1):auraS(s,x+w,y+3,'star',k?2:3,'gold',1);for(let j=-9;j<y;j++)s.back(x+w*(j+9)/(y+9),j,'#f0e2ff')});
 const up=r>.4;auraG(s,51,9,'moon'+up,27,27,g=>{const m=g.disc(g.mask(),12.5,13.5,10),h=g.disc(g.mask(),18.4,9.4,8.4);for(let n=0;n<m.length;n++)if(h[n])m[n]=0;g.lay(m,'#e0a040','#ffe08a',1);const l=g.disc(g.mask(),10.6,13.4,8.6);for(let n=0;n<m.length;n++)if(m[n]&&l[n]&&g.c[n]==='#ffe08a')g.c[n]='#fff0b0';for(const [x,y] of up?[[5,12],[6,12],[5,13],[6,13],[5,14],[6,14],[9,18],[10,19],[11,19],[12,18]]:[[4,13],[5,14],[6,14],[7,13],[10,18],[11,19],[12,18]])g.set(x,y,'#a8683c');if(up)g.set(6,12,W);g.rect(4,16,2,1,'#ffa9a0');g.rect(8,16,1,1,'#ffa9a0')},1);
 for(let k=0;k<3;k++){const u=fr(t*.018+k/3),x=59+u*7+sin(u*6)*1.5,y=8-u*12;for(const [a,b] of u<.45?[[0,0],[1,0],[1,1],[0,2],[1,2]]:[[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]])s.back(x+a,y+b,W)}
 // stars fall when Berry moves
 const n=round(2+r*12);for(let k=0;k<n;k++){const u=fr(t*(k<2?.011:.05)+k*.37);if(k<2&&u>.3)continue;const v=k<2?u/.3:u,x=-34+((k*47)%112)+v*30,y=-8+((k*17)%22)+v*26;auraS(s,x+.5,y+.5,'star',k%3?0:1,'gold',1);for(let j=0;j<8;j++){s.back(x-j*1.15,y-j,j<2?W:j<5?'#fff3b8':'#ffd9a0');if(j<2)s.back(x-j-1,y-j+1,'#fff3b8')}}
 const cloud=(x,y,z,c,e)=>{for(const [a,b,w] of [[-1.15,.28,.7],[-.45,-.16,.86],[.4,-.28,1],[1.15,.24,.72]])s.disc(x+a*z,y+b*z,w*z,c,1,w*z*.82);for(const [a,b,w] of [[-1.15,.28,.7],[-.45,-.16,.86],[.4,-.28,1],[1.15,.24,.72]])s.disc(x+a*z,y+b*z+1.4,w*z+.6,e,1,w*z*.82+.4)};
 for(const [x,y,z,c] of [[-6,GR+13,9,0],[42,GR+14,9,0],[76,GR+13,9,0],[-34,GR+9,9,1],[18,GR+10,9,1],[62,GR+9,9,1],[90,GR+8,9,1],[-14,GR+6,7,0],[36,GR+7,7,0]])cloud(x+sin(t*.03+x)*.8,y+sin(t*.05+x)*.6,z,c?'#fff6fd':W,c?'#dcc6f7':'#e6d6fb');
 for(const [x,y,z,v] of [[10,6,4,.05],[60,24,5,.07],[-24,20,5,.06],[100,12,4.4,.05]])cloud(X(x+t*v),y,z,'#f6e6fc','#d9c0f5');
 s.all((x,y)=>{if(y>GR+3)return'#ecdcfc';const a=GR-5+Math.round(sin(x*.12+1)*2+sin(x*.05)*2);if(y>=a)return y<a+1?'#fbe9f8':'#e6d0f8';const h=((x*73+y*37)%223+223)%223;if(y<32&&h<2)return(t>>3)+x&3?W:'#ffe9a0';return skyP(x,y,['#b39af0','#c4a9f4','#d8baf4','#edc9ee','#ffd9e6'],40)})},'#cdb0ff',1));

// ======== faces and things on the back ========
// ---- faces. fbC: how big the face is (0 seed to 3 grown). fbEye remembers the eyes as they are now (open, blinking, hearts) and puts them back on top; fbLip lifts the mouth off and puts it back d pixels lower
const fbC=h=>h.h<2?0:h.h<3?1:h.wE<2?2:3,fbMx=h=>round((h.ex+h.X2+h.wE-1)/2-.6),
fbEye=(g,h)=>{const o=[];for(const e of [h.ex,h.X2])for(let y=h.ey-1;y<=h.ey+h.h;y++)for(let x=e-1;x<=e+h.wE;x++){const c=g.get(x,y);if(c===K||c==='#3a2f86'||c==='#f0245e'||(c===W&&h.wE>1&&x===e+1&&y===h.ey&&g.get(x-1,y)!==W))o.push([x,y,c])}return()=>o.forEach(([x,y,c])=>g.set(x,y,c))},
fbLip=(g,h)=>{const mx=fbMx(h),my=h.ey+h.h,o=[],f=g.get(mx,my);for(let y=my+1;y<my+3;y++)for(let x=mx-1;x<mx+3;x++){const c=g.get(x,y);if(c&&c!==f)o.push([x,y,c]);g.set(x,y,f)}return(d=1)=>o.forEach(([x,y,c])=>g.set(x,y+d,c))},
// painted on: only where the head is
fbIn=(h,x,y,k=.1)=>(x+.5-h.x)**2+(y+.5-h.y)**2<=(h.r+k)**2,fbOn=(g,h,x,y,q,P,k=1)=>q.split('/').forEach((r,j)=>[...r].forEach((c,i)=>{if(P[c]&&fbIn(h,x+i,y+j,k))g.set(x+i,y+j,P[c])})),
fbRB=['#ff9cc4','#ffc08f','#ffe58a','#a5e8c4','#a5d8ff','#cbb0ff'];let fbSh; // Berry's sheet of this frame, so the love beams can pass in front of a shell or wings but behind a buddy
Object.assign(FACE,{
 freckles(g,h){const c=fbC(h),y=h.ey+h.h,a='#ff3d7f',l=fbLip(g,h),f=g.get(fbMx(h),y),H=c>1?'h.h/hhh/.h.':'h.h/.h.';if(c)for(const x of [h.ex-1,h.ex-2,h.X2+h.wE,h.X2+h.wE+1])if(fbIn(h,x,y,-1))g.set(x,y,f);fbOn(g,h,h.ex-3,y,H,{h:a});fbOn(g,h,h.X2+h.wE,y,H,{h:a});if(c)rowsG(g,h.ex+h.wE+(c>2?1:0),y-(c>2?0:1),'h.h/.h.',{h:a});l(c>1?1:0);if(c>2)for(const [x,d] of [[h.ex-5,-1],[h.ex-1,4],[h.X2+h.wE-1,4]])g.set(x,y+d,'#ff6fa0')},
 flowerglass(g,h){const c=fbC(h),eye=fbEye(g,h),lip=fbLip(g,h),R=[1.7,2.2,2.6,3][c],r=[1,1.3,1.5,1.6][c],L=[1,1.3,1.6,1.9][c],Y=h.ey+h.h/2-(c>1?.5:0);g.rect(h.x-h.r*.86,h.ey+(h.h>>1),h.ex-h.x+h.r*.86-R,1,'#e0568f');for(const e of [h.X2,h.ex]){const X=e+h.wE/2,m=g.mask();for(let i=0;i<8;i++)g.disc(m,X+cos(i*PI/4)*R,Y+sin(i*PI/4)*R,r);g.disc(m,X,Y,R);g.lay(m,'#e8709c',W,1);g.fill(g.disc(g.mask(),X,Y,L,L*1.1),'#ffdf70')}eye();lip()},
 lipstick(g,h){const c=fbC(h),mx=fbMx(h),my=h.ey+h.h;if(!c){g.rect(mx,my+1,2,1,'#e0245e');return}fbLip(g,h);rowsG(g,mx-(c>1?2:1),my+1,c>1?'.RR.RR./RRddRRR/.rWrrr./..rrr..':'RR.RR/RRRRR/.rWr.',{R:'#e0245e',d:'#c21850',r:'#ee346b',W})},
 // the colours run through both glasses
 rainbowglass(g,h){const c=fbC(h),eye=fbEye(g,h),lip=fbLip(g,h),t=h.ph*.45,q=c>1?'..kkkk../.kLLLLk./kLLLLLLk/kLLLLLLk/kLLLLLLk/.kLLLLk./..kkkk..':'.kkk./kLLLk/kLLLk/kLLLk/.kkk.';g.rect(h.x-h.r*.86,h.ey+(h.h>>1),h.ex-h.x+h.r*.86-3,1,'#e0568f');for(const e of [h.X2,h.ex]){const x0=floor(e+(h.wE>1?1:.5)-(c>1?4:2.5)),y0=h.ey-(c>1?2:1);q.split('/').forEach((r,j)=>[...r].forEach((k,i)=>{if(k!=='.')g.set(x0+i,y0+j,k==='k'?'#e0568f':fbRB[((floor((x0+i+y0+j)/2-t)%6)+6)%6])}));g.set(x0+(c>1?2:1),y0+1,W);if(c>1)g.set(x0+1,y0+2,W)}eye();lip()},
 // white lace with scallops, pearls and a feather on a golden stick; a sparkle runs along the top
 lacemask(g,h){const eye=fbEye(g,h),z=h.r/8.2,a=h.ex,b=h.X2+h.wE,m=(a+b)/2,y=h.ey,B=h.h,fx=a-3.4*z,fy=y-1.4*z,s=sin(h.ph*.5)*.8,F='#fffdff';
  strand(g,[[fx,fy,1.2],[fx-2*z,fy-4*z,2.2*z],[fx-4.4*z,fy-7.4*z+s*.5,2.8*z],[fx-8.6*z,fy-8.4*z+s,2.4*z],[fx-12*z,fy-6*z+s*1.6,1.2*z]],'#9a78e0','#d9c6ff',1);for(const [u,v] of curve([[fx,fy],[fx-2*z,fy-4*z],[fx-4.4*z,fy-7*z+s*.5],[fx-8.6*z,fy-8*z+s],[fx-11.4*z,fy-6*z+s*1.6]],8))g.set(u,v,W);for(const [u,v] of [[-4.6,-3.6],[-7,-5.6],[-9.6,-5.6]])g.set(fx+u*z,fy+v*z+s*.6,'#9a78e0');
  for(let d=0;d<12*z;d+=.5){g.rect(b+2.6*z+d*.62,y+2.4*z+d,2,1,'#ffd257');g.set(b+4.6*z+d*.62,y+2.4*z+d,'#c98a2b')}
  const k=g.poly(g.mask(),[[a-5.6*z,y-4*z],[a-2*z,y-2.8*z],[m-1.6*z,y-1.6*z],[m,y-.8*z],[m+1.6*z,y-1.6*z],[b+1.6*z,y-2.8*z],[b+4.8*z,y-4*z],[b+4*z,y+.6*z],[b+2.4*z,y+B+1.2*z],[b-.4*z,y+B+1.5*z],[m+1.4*z,y+B+.6*z],[m,y+B-1*z],[m-1.4*z,y+B+.6*z],[a+.4*z,y+B+1.5*z],[a-2.8*z,y+B+1.4*z],[a-4.8*z,y+.6*z]]);for(const [u,v] of [[a-4.6*z,y+2*z],[a-3*z,y+B+1*z],[a,y+B+1*z],[b,y+B+1*z],[b+2.4*z,y+B+.8*z],[b+4*z,y+1.6*z]])g.disc(k,u,v,1.5*z);g.lay(k,'#9a78e0',F,1);
  for(let j=-4;j<9;j++)for(let i=-6;i<18;i++)if((i+j)%2===0&&(i-j+40)%4===0&&g.get(a+i,y+j)===F)g.set(a+i,y+j,'#d6c0fb');for(const e of [h.ex,h.X2])g.fill(g.disc(g.mask(),e+h.wE/2,y+B/2,h.wE/2+1.5,B/2+1.2),'#ecdfff');
  const top=u=>[lerp(a-4.6*z,b+3.8*z,u),y-3.4*z+sin(u*PI)*2.4*z];for(let i=0;i<9;i++){const [u,v]=top(i/8);g.set(u,v,i%2?'#cdb0ff':'#fffdff')}hrt(g,fx+.6,fy+.4,'#ff5c93',0);const [u,v]=top(fr(h.ph*.045));star4(g,u,v,'#ffd257',1);eye()},
 // a cat mask from the summer festival, pushed to the side, with a red cord and two bells
 catmask(g,h){const P={k:'#d9568f',w:'#fffafc',p:'#ffa9c8',e:'#8a2a5e',s:'#f3d9e8',n:'#ff5c93'},sm=h.r<7,x=round(h.x-h.r*.2-(sm?10:15.6)),y=round(h.y-h.r*.3-(sm?9:11)),s=sin(h.ph*.9),R='#e0245e';
  // the cord runs over the leaves and behind the daisy
  for(const [u,v] of curve([[x+(sm?8:12),y+(sm?5:8)],[h.x+h.r*.1,h.y-h.r*.98],[h.x+h.r*.8,h.y-h.r*.62],[h.x+h.r*.96,h.y-h.r*.1]],10)){const c=g.get(u,v);if(c&&c!==W&&c!=='#f27fa5'&&c!=='#ffc94d')g.set(u,v,R)}
  for(const [a,b,n,q] of sm?[[x+2,y+7,4,.8]]:[[x+2,y+10,6,.8],[x+7,y+11,8,1]]){for(let i=0;i<n;i++)g.set(a+s*i*.28*q,b+i,R);rowsG(g,a+s*n*.28*q-2,b+n-.4,'.kkk./kWyyk/kyyyk/kkbkk/..k..',{k:'#b8741a',y:'#ffd257',W:'#fff8d8',b:'#8a4f1a'})}
  rowsG(g,x,y,sm?'.k.....k./kpk...kpk/kpkkkkkpk/kwwwnwwwk/kewewewek/kpwwnwwpk/.kwwwwwk./..kkkkk..':'.k.........k./kpk.......kpk/kppkkkkkkkppk/kpwwwnwnwwwpk/kwwwwwnwwwwwk/kwwwwwwwwwwwk/kweewwwwweewk/kewwewwwewwek/kppwwwnwwwppk/kppwwnwnwwppk/.kwwwwwwwwsk./..kkwwwwskk../....kkkkk....',P)},
 lovebeam(g,h){fbSh=g;const c=fbC(h),r=sin(h.ph*1.2)>0?'#f0245e':'#ff3d7f',l=fbLip(g,h);for(const e of [h.X2,h.ex]){const X=e+h.wE/2+.5,Y=h.ey+h.h/2+.5;c>1?rowsG(g,X-(e===h.ex&&c>2?4:3),Y-3,'.ww.ww./wrrwrrw/wrWrrrw/wrrrrrw/.wrrrw./..wrw../...w...',{r,w:W,W:'#ffc4d9'}):hrt(g,X,Y,r,0)}l(c>1?1:0)},
 heartplast(g,h){const c=fbC(h),x=h.ex-(c>2?10:c>1?9:7),y=h.ey+h.h+(c>2?1:0),P={k:'#c9487f',o:'#ffb3cd',h:'#ffe3ee',q:'#ff5c93',W,d:'#ee8fb4'};if(h.r<7){rowsG(g,h.ex-(c?5:4),h.ey+h.h-(c?0:1),c?'.kkkkk./koqWqok/koqqqok/.kkkkk.':'.kkk./kqWqk/.kkk.',P);return}rowsG(g,x,y+1,'.kk/khh/kdo/koo/.kk',P);rowsG(g,x+3,y,'kkkkk/qWqWq/qWWWq/qqWqq/kkkkk',P);rowsG(g,x+8,y-1,'kk./ohk/odk/ook/kk.',P)},
 spaday(g,h){const c=fbC(h),lip=fbLip(g,h),P={g:'#3fa45f',L:'#dcf7c6',s:'#8fd07a',W,v:'#dcb8e4'},y=h.ey+(h.h>>1)-(c>1?1:0),q=c>1?'..ggg../.gWLLg./gWLsLLg/gLsLsLg/gLLsLLg/.gLLLg./..ggg..':'.ggg./gWLLg/gLsLg/gLLLg/.ggg.',z=c>1?3:2;rowsG(g,h.X2-(c>1?2:1),y-z,q,P);rowsG(g,h.ex-(c>2?4:3),y-z,q,P);const X=(h.ex+h.X2+h.wE)/2;if(c)rowsG(g,X-(c>1?2:1.5),h.ey+h.h-2,c>1?'.WW./WWWW/vWWv/.vv.':'.W./WWW/.v.',P);lip()},
 glitterp(g,h){const c=fbC(h),y=h.ey+h.h,n=[2,3,4,6][c],A=['#ffb52e','#ffc93f','#fff0a0','#ffa93a'],B=['#ff3d7f','#ff6fa0','#ffb3cd','#ff5c93'],f=floor(h.ph*.8),l=fbLip(g,h);
  // two swooshes that rise to the side, gold above pink
  for(const [x,k] of [[h.ex+h.wE-1,-1],[h.X2,1]])for(let i=0;i<(k<0?n:min(n,4));i++)for(let j=0;j<2;j++){const X=x+k*i,Y=y+j-(c>1&&i>1?i>3?2:1:0)+(c>1?1:0);if(fbIn(h,X,Y,1))g.set(X,Y,(j?B:A)[(i*3+j*2+f)%4])}l(c?1:0);
  if(c>1){const u=f%8;star4(g,u<4?h.ex-5:h.X2+h.wE+2,y+(u<4?-1:3),u%4<2?'#fff3b8':'#ffd257',1)}},
 clovers(g,h){const c=fbC(h),y=h.ey+h.h,P={g:'#4fbf7a',G:'#a9eba9',d:'#2f8f5b'};if(!c){g.rect(h.ex-2,y,2,2,P.g);return}if(c<2){for(const x of [h.ex-3,h.X2+h.wE])fbOn(g,h,x,y,'GdG/ddd/gdg',P);return}const q='Gg.Gg/ggdgg/.ddd./ggdgg/gg.gg/.....d';fbOn(g,h,h.ex-5,y-1,q,P);fbOn(g,h,h.X2+h.wE-1,y,q,P)},
 gifttag(g,h){const c=fbC(h),s=sin(h.ph*.8),x=round(h.ex-(c>1?5:4)),y=round(h.y-h.r*.66),P={k:'#b9786a',w:'#fff8ec',e:'#f7dfc9',o:'#ff5c93'};for(let i=1;i<4;i++)g.set(x+s*i*.3,y+i,'#8a68d4');rowsG(g,x-3+s,y+3,c>1?'...k.../..kwk../.kwowk./kwwwwwk/kwowowk/kwoooek/kwwowek/kwwweek/kkkkkkk':'..k../.kwk./kowok/kooek/kwoek/kkkkk',P);rowsG(g,x-3,y-3,'lll.lll/lLplpLl/lLLpLLl/.ll.ll.',{l:'#8a68d4',L:'#cdb0ff',p:'#efe4ff'})}
});
// ---- things on the back. fbZ: bigger bodies get only slightly bigger things. fbT: a point of the right wing on the sheet, a turns it around the shoulder, sx closes it
const fbZ=h=>(h.r+14)/23.8,fbT=(h,a=0,sx=1,ox=2,oy=-2)=>{const z=fbZ(h),c=cos(a),s=sin(a);return(x,y)=>{const u=(x-ox)*sx,v=y-oy;return[h.x+z*(ox+u*c-v*s),h.y+z*(oy+u*s+v*c)]}},
// one feather: from x, y towards a, L long, w wide, bent by c
fbFe=(g,h,T,x,y,a,L,w,c=0,tip=.62)=>{const z=fbZ(h),m=g.mask(),n=8,P=[];for(let i=0;i<=n;i++){const t=i/n,A=a+c*t*t;P.push([x+cos(A)*L*t,y+sin(A)*L*t,w*(t<.7?.6+.57*t:1-(t-.7)*(1-tip)/.3)])}for(const [X,Y,R] of curve(P,3)){const q=T(X,Y);g.disc(m,q[0],q[1],max(.7,R*z))}return m},
// a pile of masks from back to front, each [mask, fill, line]; edge runs around all of them
fbPile=(g,L,edge,rim=1.05)=>{const u=g.mask();for(const [m] of L){const b=m.b;if(b[2]<0)continue;g.grow(u,b[0],b[1],b[2],b[3]);for(let y=b[1];y<=b[3];y++)for(let n=y*g.w+b[0],e=y*g.w+b[2];n<=e;n++)if(m[n])u[n]=1}const d=g.dist(u);for(const [m,f,l] of L){const b=m.b,q=l?g.dist(m):0,E=typeof f==='function';for(let y=b[1];y<=b[3];y++)for(let n=y*g.w+b[0],e=y*g.w+b[2];n<=e;n++)if(m[n])g.c[n]=d[n]<=rim?edge:l&&q[n]<=1?l:E?f(n%g.w,n/g.w|0):f}},
// every pixel of a mask: f(x, y, distance to the edge)
fbEach=(g,m,f)=>{const d=g.dist(m),b=m.b;for(let y=b[1];y<=b[3];y++)for(let x=b[0];x<=b[2];x++){const n=y*g.w+x;if(m[n])g.c[n]=f(x,y,d[n])||g.c[n]}},
// a drawing is kept as a list of pixels once it is made: fbHold puts it on Berry's sheet (with two set it is one wing, and the other one is its mirror image), fbSpot behind everything on the stage
fbCa=new Map(),fbKeep=(key,make)=>{let q=fbCa.get(key);if(!q){const t=make();q=[];for(let n=0;n<t.c.length;n++)if(t.c[n])q.push(n%t.w-t.mx,(n/t.w|0)-t.my,t.c[n]);if(fbCa.size>160)fbCa.clear();fbCa.set(key,q)}return q},
fbHold=(g,h,key,draw,two)=>{const q=fbKeep([key,h.x,h.y,h.r,g.w].join(),()=>{const t=new G(g.w);draw(t);if(two){const w=t.w,c=t.c.slice();c.forEach((k,n)=>{const x=2*h.x-1-n%w;if(k&&x<h.x&&x>=0)t.c[n-n%w+x]=k})}return t});for(let i=0;i<q.length;i+=3)g.set(q[i],q[i+1],q[i+2])},
fbSpot=(s,x,y,q)=>{for(let i=0;i<q.length;i+=3)s.back(x+q[i],y+q[i+1],q[i+2])},
// how far wings lift while Berry leaps
fbUp=h=>cl((h.wind+2.5)*.9,0,.6),
// a heart as a shape, r half its width; a leaf with an outline; a band along points [x, y, half width] with an end like a swallow's tail
fbHe=(g,x,y,r,a=0)=>{const P=[];for(let i=0;i<30;i++){const t=i/30*tau,u=1.02*Math.pow(sin(t),3),v=-(.86*cos(t)-.32*cos(2*t)-.13*cos(3*t)-.06*cos(4*t));P.push([x+r*(u*cos(a)-v*sin(a)),y+r*(u*sin(a)+v*cos(a))])}return g.poly(g.mask(),P)},
fbLeaf=(g,x,y,a,L,H,e='#2f8f5b',k='#7fd694')=>{const P=[];for(const s of [-1,1])for(let i=0;i<=5;i++){const t=s<0?i/5:1-i/5,b=H*sin(PI*t);P.push([x+cos(a)*L*t-sin(a)*b*s,y+sin(a)*L*t+cos(a)*b*s])}g.lay(g.poly(g.mask(),P),e,k,1)},
fbBand=(g,A,cut=0,n=8)=>{const Q=curve(A,n),U=[],D=[],N=Q.length;Q.forEach(([x,y,r],i)=>{const [a,b]=Q[min(N-1,i+1)],[e,q]=Q[max(0,i-1)],an=Math.atan2(b-q,a-e);U.push([x-sin(an)*r,y+cos(an)*r]);D.unshift([x+sin(an)*r,y-cos(an)*r]);if(cut&&i===N-1)U.push([x-cos(an)*cut,y-sin(an)*cut])});return g.poly(g.mask(),[...U,...D])},
fbBow='.kkkk...kkkk./khhppk.kphhpk/khpppkkkppppk/kpppdkhkdpppk/kppdpkkkpdppk/.kkkpk.kpkkk./...kpk.kpk.../..kppk.kppk../..kkk...kkk..',fbCR=['#d99a4a','#fff0d2','#ffffff'],fbKno='.kkk.kkk./kwppkppwk/kppkhkppk/kwppkppwk/.kkk.kkk.';
Object.assign(STRAP,{bunnypack:1,ukulele:1,strawcape:1,bubbler:1,cupid:1});
Object.assign(BACK,{
 bunnypack(g,h){rowsG(g,h.x-h.r-13.6,h.y-19.4,'......g.G....../.....gGgGg...../......GgG....../...kk..g..kk.../..kffk.o.kffk../..kfpkoOokpfk../..kfpkoOokpfk../..kfpkoOokpfk../..kfpkkkkkpfk../.kkfffffffffkk./.kfhhffffffffk./kfhhfffffffffsk/kfhffffffffffsk/kffKKfffffKKfsk/kffKKffnffKKfsk/kfccffwnwffccsk/kffffwwwwwfffsk/kqqqqqqqqqqqqqk/.kPPPPhPhPPPPk./.kPPPPhhhPPPPk./..kPPPPhPPPPk../...kkkkkkkkk...',{k:'#c9487f',f:'#ffc4d9',h:'#fff3f8',s:'#ff9cc4',p:'#ff7fab',K,n:'#ff4d86',c:'#ff8fb8',w:'#fff6fa',q:'#fff3f8',P:'#ff8fb8',o:'#f0843a',O:'#ffb35c',g:'#3fa45f',G:'#8fe09a'})},
 butterkite(g,h){const z=fbZ(h),s=sin(h.ph*.5),s2=sin(h.ph*.5-1),X=h.x-22*z,Y=h.y-15.4*z+s,GO=['#d99a3c','#ffd873','#fff6d8'],bow=([x,y],k)=>{x=round(x);y=round(y);for(const q of [-1,1])g.lay(g.poly(g.mask(),[[x+.5,y+.5],[x+.5+q*4.6,y-2.6],[x+.5+q*4.6,y+3.6]]),k[0],k[1],1);g.rect(x-.5,y-.5,2,2,k[2])};
  const D=curve([[X,Y+7*z],[X-4*z+s2,Y+13*z],[X+.6*z+s2,Y+19*z],[X-5*z+s2*1.6,Y+25.4*z]],8),L=curve([[h.x+8*z,h.y-6*z],[h.x+9.4*z,h.y-14*z],[h.x+4*z,h.y-21.6*z+s*.5],[h.x-7*z,h.y-22*z+s],[X+1,Y+1]],16);for(const [x,y] of [...D,...L])g.set(x,y,'#c9487f');bow(D[8],PK);bow(D[16],GO);bow(D[23],LI);bow(L[14],PK);bow(L[37],LI);
  for(const k of [-1,1]){const T=([a,b])=>[X+k*a*z+b*.12,Y+b*z-k*a*.1],dot=(a,b)=>{const [x,y]=T([a,b]);g.rect(x-.5,y-.5,2,2,W)};g.lay(g.poly(g.mask(),blob([[1,0],[4,-7],[11,-9],[13,-3],[8,2]].map(T))),'#8a68d4','#cdb0ff',1);g.fill(g.poly(g.mask(),blob([[3,-1],[5,-5],[9.6,-6.4],[10.6,-3],[7,0]].map(T))),'#ffa9cd');g.lay(g.poly(g.mask(),blob([[1,1],[7,2],[9,7],[5,10],[2,6]].map(T))),'#4f95d8','#a5d8ff',1);dot(5.4,5.6);dot(8,-4.4);for(let i=1;i<5;i++)g.set(X+k*i*.9,Y-6*z-i*.9,'#d99a3c')}
  for(let i=-6;i<8;i++)g.rect(X-.5+i*.12,Y+i*z,2,1,i%3?'#ffd257':'#fff3b8')},
 laceparasol(g,h){const z=fbZ(h),X=h.x+3*z,Y=h.y-8*z,A=.2,R=19.5*z,H=16*z,P=(u,v)=>[X+(u*cos(A)-v*sin(A)),Y+(u*sin(A)+v*cos(A))],n=6,O=[];
  for(let d=-4;d<24*z;d+=.5){const [x,y]=P(0,d);g.rect(x,y,2,1,'#e8b98a');g.set(x+2,y,'#a8683c')}const [hx,hy]=P(0,24*z);for(let a=0;a<3.5;a+=.12){const x=hx-2.6+cos(a)*3.4,y=hy+sin(a)*3.2;g.rect(x,y,2,2,'#e8b98a');g.set(x+1,y+2,'#a8683c')}
  for(let i=0;i<=24;i++){const a=PI+i/24*PI;O.push(P(cos(a)*R,sin(a)*H))}for(let i=0;i<n;i++)for(let j=1;j<=5;j++)O.push(P(lerp(R,-R,(i+j/5.01)/n),sin(j/5*PI)*3.4*z));
  fbEach(g,g.poly(g.mask(),O),(x,y,d)=>{const a=x+.5-X,b=y+.5-Y,u=a*cos(A)+b*sin(A),v=-a*sin(A)+b*cos(A),w=v<0?u/(R*Math.sqrt(max(.02,1-(v/H)**2))):u/R,i=floor((w+1)/2*n),f=(w+1)/2*n-i;return d<=1.1?'#d9568f':v>-1.8*z?W:f<.12&&i>0?'#f08fb4':i%2?v<-H*.55?W:'#fff3f8':u<0&&v<-H*.5?'#ffc4da':'#ffa9c8'});
  for(let i=0;i<n*2;i++){const [x,y]=P(lerp(-R,R,(i+.5)/(n*2)),.6*z);g.set(x,y,'#ff8fb8')}for(let i=1;i<n;i++){const [x,y]=P(lerp(-R,R,i/n),-2.4*z);g.set(x,y,'#f08fb4')}const [tx,ty]=P(0,-H-1.8*z);g.lay(g.disc(g.mask(),tx+.5,ty,2.2,2.4),'#c98a2b','#ffd257',1)},
 heartballoon(g,h){const z=fbZ(h),t=h.ph*.5;for(const [a,b,r,e,f,l,p] of [[-10,-19,6.2,'#d99a4a','#fff0c9',W,1],[19,-15,6.6,'#8a68d4','#cdb0ff','#efe4ff',2.4],[5,-19.6,7,'#c9386f','#ff7fab','#ffd3e2',0]]){const X=h.x+a*z+sin(t+p),Y=h.y+b*z+cos(t*1.2+p),N=26,x1=h.x+2*z,y1=h.y-4*z;for(let i=0;i<=N;i++){const u=i/N;g.set(lerp(X,x1,u)+sin(u*PI)*(a>0?2:-2),lerp(Y+r*z,y1,u),e)}g.lay(fbHe(g,X,Y,r*z),e,f,1.1);g.rect(X-r*.55*z,Y-r*.4*z,2,2,l);g.set(X-r*.55*z,Y-r*.4*z+2,l);g.rect(X-1,Y+r*.98*z,2,1,e)}},
 ukulele(g,h){fbHold(g,h,'uku',g=>{const z=fbZ(h),X=h.x-16*z,Y=h.y+5.4*z,a=-.86,c=cos(a),s=sin(a),P=(u,v)=>[X+z*(u*c-v*s),Y+z*(u*s+v*c)],D=(m,u,v,r)=>{const [x,y]=P(u,v);return g.disc(m,x,y,r*z)},E='#a8683c';
  for(const [u,v] of [[32.6,-4.4],[36.4,-4.8],[32.6,4.4],[36.4,4.8]]){const [x,y]=P(u,v);g.lay(g.disc(g.mask(),x,y,1.7),'#c9487f','#ff8fb8',1)}g.lay(g.poly(g.mask(),[P(4,-2),P(31,-2),P(31,2),P(4,2)]),E,'#e0a874',1);g.lay(g.poly(g.mask(),[P(30.6,-3),P(38,-3.8),P(38.6,0),P(38,3.8),P(30.6,3)]),E,'#f6bd66',1);for(let u=17;u<30;u+=3.2)for(let v=-1;v<=1;v+=.5)g.set(...P(u,v),'#fff3b8');
  const m=g.mask();D(m,-5,0,8);D(m,6,0,5.8);D(m,1,0,4.6);g.lay(m,E,'#f6bd66',1.1);const q=g.mask();D(q,-5.8,-1.6,5.4);D(q,5,-1.2,3.4);g.fill(q,'#ffd88a');const o=g.mask();D(o,3.4,0,2.5);g.lay(o,'#fff3c8','#8a4f30',1);
  for(const v of [-.7,.9])for(let u=-6;u<9;u+=.5)g.set(...P(u,v),'#fffaf0');for(let v=-2.6;v<=2.6;v+=.4){g.set(...P(-7,v),'#8a4f30');g.set(...P(-7.8,v),'#8a4f30')}
  const [x,y]=P(-6.4,-6.4);fbLeaf(g,x,y,2.9,8*z,2.4*z);fbLeaf(g,x,y,1.7,7*z,2.2*z);blm(g,x,y,4.8*z,'#ff86b0','#c9386f','#c9386f',.2);for(let i=0;i<4;i++)g.set(x+.5+i*.8,y-1-i*.8,'#ffe08a')})},
 // a strawberry to wear: seeds, a lace hem that flutters, leaves for a collar
 strawcape(g,h){const z=fbZ(h),p=h.ph*.9,w=i=>sin(p-i*1.1),X=h.x,Y=h.y,r=h.r,C=([x,y])=>[X+x*z,Y+y*z],E='#a81d45',hem=curve([[-15,-16+w(0)*.7],[-22+w(.6),-13],[-22.6+w(1.2)*.8,-7],[-27.6+w(1.8)*1.3,-3],[-25+w(2.4),3],[-28+w(3)*1.3,8],[-22+w(3.6),12],[-18,16.4+w(4.2)]],5),lm=g.mask();let q=0;
  hem.forEach(([x,y],i)=>{const [a,b]=hem[max(0,i-1)];q+=Math.hypot(x-a,y-b);if(q>2.7||!i){q=0;const [u,v]=C([x-.4,y]);g.disc(lm,u,v,2.5*z)}});g.lay(lm,'#d9568f',W,1);
  fbEach(g,g.poly(g.mask(),[[2,-8],[-8,-12.4],...hem,[-8,14.6],[3,11]].map(C)),(x,y,d)=>{const f=sin(Math.atan2((y+.5-Y)/z-1,(x+.5-X)/z-7)*12.6+.7+w(1)*.3);return d<=1.05?E:f>.42?'#ff7f98':f<-.7?'#e0305c':'#ff5273'});
  for(const [u,v] of [[-14,-11],[-19,-10.6],[-17,-5],[-21,-4],[-14.6,.6],[-19.6,1.4],[-24,-.4],[-17,6],[-22.6,7],[-13,9.6],[-18.4,11.4]]){const [x,y]=C([u+w(-u*.12)*.5,v]);g.rect(x,y,1,2,'#fff6d8')}
  g.lay(g.disc(g.mask(),X-3*z,Y-3.6*z,r+2.8*z,r+1.8*z),E,'#ff7f98',1);g.fill(g.disc(g.mask(),X-1.4*z,Y-2.2*z,r+1.8*z,r+1*z),'#d9264f');
  for(const a of [3.56,3.06,2.56,2.06,1.58]){const at=(d,o)=>[X+cos(a)*(r+d*z)-sin(a)*o*z,Y+sin(a)*(r+d*z)+cos(a)*o*z];g.lay(g.poly(g.mask(),[at(-2,-3.6),at(2.4,-2.9),at(5,-1.5),at(8.4,0),at(5,1.5),at(2.4,2.9),at(-2,3.6)]),'#2f8f5b','#7fd694',1);for(let d=0;d<6;d+=.7)g.set(...at(d,0),'#b9f0be')}
  rowsG(g,X-6,Y+r-.4,fbBow,{k:'#c9487f',h:'#ffe3ee',p:'#ff9cc4',d:'#f0649a'})},
 // a long cape with fur at the end and a golden heart that holds it
 princecape(g,h){const z=fbZ(h)*.88,p=h.ph*.8,X=h.x,Y=h.y,C=([x,y])=>[X+x*z,Y+y*z],w=(x,k=0)=>sin(p+x*.16+k)*(-x)*.07,side=(L,k)=>L.map(([x,y])=>[x,y+w(x,k)]),end=(L,k)=>L.map(([x,y])=>[x+sin(p*1.1+y*.3)*1.2,y+w(x,k)]);
  fbEach(g,g.poly(g.mask(),curve([...side([[4,-6],[-6,-15],[-16,-20],[-26,-20.6],[-36,-22]],0),...end([[-38.6,-14],[-37,-5],[-39.4,4],[-37,12]],.2),...side([[-34,18.6],[-24,18.2],[-13,17.6],[-4,14],[4,10]],.5)],6).map(C)),(x,y,d)=>{const u=(x+.5-X)/z,v=(y+.5-Y)/z,f=sin((v-w(u,.25)+1)/(12-u*.28)*9.5+.4);return d<=1.05?'#c9487f':f>.5?'#ffb0cb':f<-.6?'#ec6c9e':'#ff8fb8'});
  const F=curve([...side([[-34,-21.6]],0),...end([[-37,-14],[-35.4,-5],[-37.8,4],[-35.4,12]],.2),...side([[-32.6,17.6]],.5)],5),f=g.mask();F.forEach((q,i)=>{const [a,c]=C(q);g.disc(f,a+(i%2?1:0),c,(i%2?3:3.6)*z)});g.lay(f,'#c98ab0',W,1);F.forEach((q,i)=>{if(i%6===3){const [a,c]=C(q);g.rect(a,c,1,2,'#b08fe0')}});
  const cx=X+2.6*z,cy=Y+h.r+2.6*z;g.lay(fbHe(g,cx,cy,4.6*z),'#c98a2b','#ffd257',1);g.rect(cx-2,cy-2,2,1,'#fff6cf')},
 butterwings(g,h){const f=round(sin(h.ph*.34)*4);fbHold(g,h,'butter'+f,g=>{const T=fbT(h,0,.86+.04*f);for(const [Q,V,D] of [[[[4,1],[14,0],[22,3],[25,11],[20,18],[12,17],[6,10]],[[20,13],[14,14],[21,7]],[[22.4,6.6],[22,13.4],[16.4,16.4]]],[[[2,-4],[5,-15],[13,-24],[22,-26],[28,-20],[26,-10],[17,-3],[7,-1]],[[20,-21],[24,-15],[18,-8],[12,-18]],[[15,-23.6],[20.6,-24],[25.6,-19.8],[25.4,-13.4],[21,-7.4]]]]){
   fbEach(g,g.poly(g.mask(),blob(Q,6).map(([x,y])=>T(x,y))),(x,y,d)=>d<=1.1?'#8a68d4':d<=3.4?'#c3a5ff':d<=4.4?'#e08fd0':d<=6.6?'#ff9cc4':'#ffc9de');
   const [rx,ry]=T(4,Q[0][1]);for(const [x,y] of V){const [a,b]=T(x,y);for(let u=.15;u<1;u+=.05)g.set(lerp(rx,a,u),lerp(ry,b,u),'#f08cc4')}for(const [x,y] of D){const [a,b]=T(x,y);g.rect(a-.5,b-.5,2,2,W)}}},1)},
 bubbler(g,h){const z=fbZ(h),X=h.x-h.r-6*z,Y=h.y+2.4*z,e='#2f9a78',pf=round(sin(h.ph*.9)),fx=X-3.4*z,fy=Y-14*z;
  for(let i=0;i<13;i++){const u=fr(h.ph*.018+i*.0769),R=(1.6+min(1,u*3)*(.6+(i*5%4)*.72))*z,x=fx+1*z-u*29*z+sin(u*9+i)*1.4,y=fy-3*z*sin(u*3)+((i*5)%13-5.4)*3.5*z*Math.pow(u,.7)+cos(u*7+i*2)*1.4;if(u<.06||x-R<1.5||y>h.y+16)continue;fbEach(g,g.disc(g.mask(),x,y,R),(a,b,d)=>{const c=g.get(a,b);return d<=1.05?i%3?'#7fb8ee':'#b894ee':c?mix(c,W,.4):'#f3faff'});g.rect(x-R*.5,y-R*.55,R>2.6?2:1,1,W);if(R>2.6)g.set(x+R*.4,y+R*.4,'#ffb3d1')}
  strand(g,[[X+1.6*z,Y-4*z,1.6*z],[X+2.4*z,Y-9*z,1.7*z],[X+.4*z,Y-12.4*z,2.2*z],[fx+1*z,fy+.4*z,3*z]],'#c98a2b','#ffd257',1);blm(g,fx,fy,(7+pf*.5)*z,'#ff9cc4','#c9487f','#8a2a5e',.5,6);g.lay(g.disc(g.mask(),fx,fy,3.2*z),'#ffdbe8','#a83a70',1);
  const x0=round(X-6*z),y0=round(Y-5*z),bw=round(12*z),bh=round(11*z);g.rect(x0+1,y0,bw-2,bh,e);g.rect(x0,y0+1,bw,bh-2,e);g.rect(x0+1,y0+1,bw-2,bh-2,'#a5ecd2');g.rect(x0+1,y0+1,bw-2,2,'#dffcf1');g.rect(x0+1,y0+bh-3,bw-2,2,'#7fd6b8');hrt(g,x0+bw/2-.6*z,y0+bh/2+.5,'#ff5c93',1)},
 // big loops of satin, their loose ends blow away with the tail
 ribbonwings(g,h){const f=round(sin(h.ph*.6)*3),w=f/3,z=fbZ(h),CR=fbCR,P=L=>L.map(([x,y,r])=>[h.x+x*z,h.y+y*z,r*z]);
  fbHold(g,h,'ribbonE'+f,g=>{for(const [A,c] of [[[[2,5,2],[7,12,2.3],[13,11+w,2.5],[19,14.4-w,2.4],[24.6,11.6+w,2.2]],LI],[[[-2,5,2],[-9,12.4,2.4],[-17,10.6-w,2.6],[-25,14.6+w,2.6],[-32,11.4-w,2.4]],CR],[[[0,6,2],[-3,13,2.4],[-10,15.6+w,2.7],[-17,18-w,2.6],[-24,17+w*1.2,2.4]],PK]]){g.lay(fbBand(g,P(A),3.4*z,9),c[0],c[1],1);curve(P(A),7).forEach(([x,y],i)=>{if(i%9<5&&i>5&&i<27)g.set(x,y-1,c[2])})}});
  fbHold(g,h,'ribbon'+f,g=>{const T=fbT(h,w*.035,1,1,0);for(const [a,L,q,c] of [[.36,21.4,6.2,LI],[-.16,25.6,7.4,CR],[-.74,28.4,8.6,PK]]){const at=(d,b)=>T(1+cos(a)*d-sin(a)*b,-1+sin(a)*d+cos(a)*b),S=(s0,s1,wd)=>{const P=[];for(const s of [-1,1])for(let i=0;i<=10;i++){const t=s<0?i/10:1-i/10;P.push(at(lerp(s0,s1,t),wd*sin(PI*Math.pow(t,1.5))**.8*s))}return g.poly(g.mask(),P)};g.lay(S(0,L,q),c[0],c[1],1.1);g.lay(S(L*.44,L-3,q*.5),c[0],mix(c[0],c[1],.62),1);
   const P=[];for(let i=0;i<=10;i++){const t=.34+i*.05;P.push(at(L*t,-q*.74*sin(PI*Math.pow(t,1.5))**.8))}for(const [x,y] of curve(P,3))g.set(x,y,c[2])}},1)},
 swanwings(g,h){fbSwan(g,h,round(sin(h.ph*.55)*3+fbUp(h)*10))},
 // gold at the body, lilac at the tips; the bands of colour breathe
 sunsetwings(g,h){const f=round(sin(h.ph*.5)*2+fbUp(h)*8),sh=round(sin(h.ph*.35)*2),C=['#fff6cf','#ffe9a0','#ffd07a','#ffab7a','#ff8b98','#fb7fb8','#dd8be0','#b48cf5'],z=fbZ(h);fbHold(g,h,'sunset'+f+'_'+sh,g=>{const T=fbT(h,.06-.022*f),L=[],[ox,oy]=T(2,-2),col=q=>(x,y)=>C[cl(floor((Math.hypot(x+.5-ox,y+.5-oy)/z+sh*.6-q)/3.1),0,7)];
  for(const [x,y,a,n] of [[4,-2.6,1.02,15],[4.4,-3.8,.74,19.4],[5,-5.2,.47,22.4],[5.4,-6.6,.2,24.6],[5.6,-7.8,-.07,25.4],[5.4,-8.8,-.32,23.4],[4.8,-9.4,-.58,20.4]])L.push([fbFe(g,h,T,x,y,a,n,3.1,-.46,.55),col(6),'#e0689a']);
  for(const [x,y,a,n] of [[4,-2.2,.94,9.6],[4.4,-3.6,.62,12],[4.8,-5,.3,13.4],[5,-6.4,-.02,14],[5,-7.8,-.34,13.4],[4.4,-8.8,-.66,12]])L.push([fbFe(g,h,T,x,y,a,n,2.7,-.32,.6),col(8.4),'#ff9a6a']);fbPile(g,L,'#9a62cf')},1)},
 // small and round like clouds
 angelwings(g,h){const f=round(sin(h.ph*.9)*3+fbUp(h)*6);fbHold(g,h,'angel'+f,g=>{const T=fbT(h,.06-f*.05),L=[],z=fbZ(h);
  for(const [x,y,a,n,w] of [[6,-3,1.2,7.4,2.8],[8,-5.6,.82,9.2,3.2],[10,-8.4,.46,10.4,3.5],[11.2,-11.4,.1,11,3.7],[11.6,-14.2,-.3,10.4,3.7]])L.push([fbFe(g,h,T,x,y,a,n,w,-.1,.95),'#fffdf6','#ffdc98']);
  for(const [x,y,a,n,w] of [[5,-3.4,1.1,4,3],[7,-6.4,.8,4.6,3.4],[9,-9.6,.4,4.8,3.6],[10,-13,0,4.6,3.6]])L.push([fbFe(g,h,T,x,y,a,n,w,0,.95),W,'#ffe6b4']);const [X,Y]=T(6.6,-9);L.push([g.disc(g.mask(),X,Y,4*z,6*z),W,0]);fbPile(g,L,'#e6a93a')},1)},
 // scales in aqua and lilac, the fin follows a little later
 mermaidtail(g,h){const f=round(sin(h.ph*.55)*4),f2=round(sin(h.ph*.55-1.1)*4);fbHold(g,h,'mer'+f+'_'+f2,g=>{const z=fbZ(h),s=f/4,X=h.x,Y=h.y,A=curve([[1,2,7.4],[-5,9.6,7],[-13,13.6+s*.3,5.8],[-21,12.4+s*.7,4.4],[-26.4,7+s*1.1,3.3],[-27.6,.6+s*1.4,2.4]],12).map(([x,y,r])=>[X+x*z,Y+y*z,r*z]),N=A.length,[ex,ey]=A[N-1];
  for(const [k,a0,L,wd] of [[1,-.98,15,5.2],[-1,-2.36,14.4,5.4]]){const a=a0+f2*.05,P=[],n=10,at=(t,o)=>{const q=a+k*t*t*.5,b=o*wd*sin(PI*Math.pow(t,1.25))**.8;return[ex+z*(cos(q)*L*t-sin(q)*b),ey+z*(sin(q)*L*t+cos(q)*b)]};for(const sd of [-1,1])for(let i=0;i<=n;i++)P.push(at(sd<0?i/n:1-i/n,sd));g.lay(g.poly(g.mask(),P),'#8a68d4','#cdb0ff',1.1);for(const o of [-.5,0,.5])for(let t=.12;t<.86;t+=.03)g.set(...at(t,o),o?'#efe4ff':'#a07fe6')}
  const m=g.mask();for(const [x,y,r] of A)g.disc(m,x,y,r);fbEach(g,m,(x,y,d)=>{let D=1e9,j=0;for(let i=0;i<N;i+=2){const q=(A[i][0]-x-.5)**2+(A[i][1]-y-.5)**2;if(q<D){D=q;j=i}}const u=j/N,c=u<.42?['#86e6d8','#5accbf','#cdf8ef','#2f9a94']:u<.7?['#9ed4f4','#74b2ea','#d9f0ff','#4f86d0']:['#c9b6fc','#a78af0','#efe4ff','#7d5fd0'],r=y%6,q=(x+(r>2?2:0))%4;return d<=1.05?c[3]:d<2.4&&y+.5<A[j][1]-1?c[2]:(r%3===0?q===0:r%3===1&&q)?c[1]:c[0]})})}
});
// three rows of feathers
const fbSwan=(g,h,f,key='swan',C=['#cfe0f7','#e8f1fd','#f8fbff',W,'#b0cbee','#7fa6dc'])=>fbHold(g,h,key+f,g=>{const T=fbT(h,.09-.02*f),L=[];
 [[8,-6.6,1.05,9.4],[9.6,-9.4,.8,12],[11.2,-12,.55,13.6],[12.6,-14.2,.3,14.4],[13.8,-16.2,.04,14],[14.6,-18,-.24,12.8],[15,-19.2,-.5,11]].forEach(([x,y,a,n],i)=>L.push([fbFe(g,h,T,x,y,a,n,2.7,-.28),C[i<2?0:i<5?1:2],C[4]]));
 [[5.6,-5.6,1.1,7.4],[7.4,-8.8,.85,9],[9.4,-11.6,.6,9.8],[11,-14.2,.3,9.8],[12.2,-16.6,0,9.2],[13.4,-18.8,-.3,7.4]].forEach(([x,y,a,n],i)=>L.push([fbFe(g,h,T,x,y,a,n,2.4,-.2),C[i<2?1:2],C[4]]));
 [[4.2,-4.4,1,5],[5.6,-7.6,.8,5.6],[7.2,-10.6,.6,5.8],[8.8,-13.4,.35,5.8],[10.4,-16,.05,5.4],[11.8,-18.4,-.3,4.6]].forEach(([x,y,a,n])=>L.push([fbFe(g,h,T,x,y,a,n,2.4,0),C[3],C[4]]));fbPile(g,L,C[5])},1);
// ---- twelve older looks, drawn anew
// draws rows for the left eye and their mirror image for the right one; column ax, row ay of the rows is the outer top corner of the eye
const fbTwo=(g,h,q,P,ax,ay)=>q.split('/').forEach((r,j)=>[...r].forEach((v,i)=>{if(P[v]){g.set(h.ex-ax+i,h.ey-ay+j,P[v]);g.set(h.X2+h.wE-1+ax-i,h.ey-ay+j,P[v])}}));
Object.assign(FACE,{
 // swept-up corners with a gem at each tip
 cateye(g,h){const c=fbC(h),eye=fbEye(g,h),lip=fbLip(g,h),P={k:'#8d2f6e',h:'#c065a4',L:'#fff4fa',W,g:'#ffd257',G:'#fff3b8'};g.rect(h.x-h.r*.86,h.ey,max(1,h.ex-h.x+h.r*.86-4),1,P.k);
  fbTwo(g,h,c>2?'gG......./kkk....../.kkkk..../..khhkkkk/..kLWLLLk/..kLLLLLk/..kLLLLLk/...kLLLk./....kkk..':c>1?'gG....../kkk...../.kkkk.../..khkkkk/..kLWLLk/..kLLLLk/..kLLLLk/...kLLk./....kk..':'g...../kkk.../.kkkkk/.kLLLk/.kLLLk/..kkk.',P,c>2?5:c>1?5:3,c>1?5:3);if(c>1){g.set(h.X2-1,h.ey-1,W);g.set(h.X2+h.wE,h.ey-1,P.L)}eye();lip(c>1?0:1)},
 heartpatch(g,h){const c=fbC(h),x=h.X2+h.wE-(c>1?5:3),y=h.ey-(c>1?3:2),k='#c2255c',P={k,h:'#ff5c93',l:'#ff8fb8',W,d:'#ee3d78'};for(const [u,v] of curve([[x+1,y+2],[h.x-h.r*.1,h.y-h.r*.42],[h.x-h.r*.72,h.y-h.r*.5],[h.x-h.r*1.02,h.y-h.r*.3]],8)){g.set(u,v,k);g.set(u,v+1,'#ff8fb8')}
  if(c>1)rowsG(g,h.x-h.r*1.02-4,h.y-h.r*.3-3,fbKno,{k,p:'#ffb3cd',w:'#ffe3ee',h:'#ff5c93'});
  rowsG(g,x,y,c>1?'.kk...kk./khhk.khhk/khWhkhhhk/khlhhhhhk/khhhhhhdk/.khhhhdk./..khhdk../...kdk.../....k....':'.kk.kk./khhkhhk/khWhhhk/.khhhk./..khk../...k...',P)},
 // lilac on the lids, three long curls at each outer corner
 lashes(g,h){const c=fbC(h),l=fbLip(g,h);fbTwo(g,h,c>2?'.K..sss./..K.SSSS/K..KKKK./.KK.KWK./....KKK./.KK..KK./K.......':c>1?'.K..ss./..K.SSS/K..KKK./.KK.KW./....KK./.KK..K./K......':c?'K..ss/.K.KK/...KK/KK..K':'K.s/.KK/.KK',{K,W,s:'#e3d3ff',S:'#bf9cff'},c>1?5:c?4:2,c>1?3:c?2:1);l(0)},
 // big eyes that shimmer, and a ring of little stars that light up one after another
 sparkleeye(g,h){const c=fbC(h),l=fbLip(g,h),z=sin(h.ph*.9)>0;for(const e of [h.ex,h.X2])c>1?rowsG(g,e-(h.wE>1||e===h.X2?1:2),h.ey-2,z?'.KK./KWWK/KWKK/KvvK/KpWK/.KK.':'.KK./KWWK/KWWK/KvvK/KppK/.KK.',{K,W,v:'#8f5ae8',p:'#ff9cd0'}):(g.rect(e,h.ey-1,2,h.h+1,K),g.set(e,h.ey-1,W));l(c>1?1:0);
  const X=h.X2+h.wE/2+.5,Y=h.ey+h.h/2,n=6,f=floor(h.ph*.55)%n;for(let i=0;i<n;i++){const a=-.72+i*.6,R=h.r*.8+1.4,d=(f-i+n)%n;star4(g,X+cos(a)*R,Y+sin(a)*R,d?d===1?'#ffb93a':'#ff8fc0':'#ffcb4a',d?1:2)}},
 starsticker(g,h){const c=fbC(h),P={w:W,y:'#ffc93f',h:'#fff0a8',d:'#f0a030'};if(c>1){rowsG(g,h.ex-(c>2?10:9),h.ey+h.h-2,'....www..../...wwyww.../...wyhyw.../wwwwyhywwww/wyyyhhyyyyw/wwyhhyyyyww/.wwyyyyyww./.wwyyyydww./.wyyddddyw./.wydwwwddw./.wwww.wwww.',P);rowsG(g,h.X2+h.wE,h.ey+h.h+1,'.www./wwyww/wyhyw/wwyww/.www.',P)}
  else rowsG(g,h.ex-5,h.ey+h.h-2,'..w../.wyw./wyyyw/.wyw./wywyw',P)},
 // satin with a lace edge and sleeping eyes stitched on
 sleepmask(g,h){const c=fbC(h),z=h.r/8.2,a=h.ex,b=h.X2+h.wE,m=(a+b)/2,B=h.h,y=h.ey-(c>1?1:0),E='#d9568f',k=g.mask(),l=fbLip(g,h),C=blob([[a-3.8*z,y-1.2*z],[a,y-2.4*z],[m,y-1.8*z],[b,y-2.4*z],[b+3.6*z,y-1.2*z],[b+4*z,y+1.6*z],[b+2*z,y+B+1*z],[b-1.4*z,y+B+1.2*z],[m,y+B-.6*z],[a+1.4*z,y+B+1.2*z],[a-2*z,y+B+1*z],[a-4*z,y+1.6*z]],4);
  strand(g,[[a-3*z,y+.8*z,1.5],[h.x-h.r*1.1,y-.4*z,1.5],[h.x-h.r*1.5,y-1.6*z,1.5]],'#c9487f','#ffd3e2',1);if(c>1)rowsG(g,h.x-h.r*1.5-6,y-4.4*z,fbKno,{k:'#c9487f',p:'#ffd3e2',w:W,h:'#ff7fab'});
  let q=9;C.forEach(([u,v],i)=>{const [e,f]=C[max(0,i-1)];q+=Math.hypot(u-e,v-f);if(q>2.2){q=0;g.disc(k,u,v,1.6)}});g.poly(k,C);g.lay(k,E,W,1);fbEach(g,g.poly(g.mask(),C.map(([u,v])=>[m+(u-m)*.93,y+B/2+(v-y-B/2)*.88])),(u,v,d)=>((u-v+200)%12<2)?'#ffdbe8':'#ffb0cd');
  for(const e of [h.ex,h.X2])rowsG(g,e+h.wE/2-(c>1?2.5:1.5),y+B/2-(c>1?1:.5),c>1?'e...e/.eee./e.e.e':'e.e/.e.',{e:'#8d2f6e'});l(c>1?1:0)},
 // nose, mouth and whiskers of a kitten
 kittyface(g,h){const c=fbC(h),m=(h.ex+h.X2+h.wE)/2,y=h.ey+h.h,M='#a02a62',Q='#93366f';fbLip(g,h);if(!c)g.rect(m-1,h.ey+1,2,1,'#ff4d86');else if(c>1){rowsG(g,m-1.5,y-1,'nWn/.n.',{n:'#ff4d86',W:'#ffb3cd'});rowsG(g,m-3.5,y+1,'m..m..m/.mm.mm.',{m:M})}else{g.rect(m-1,y-1,2,1,'#ff4d86');rowsG(g,m-2.5,y,'m.m.m/.m.m.',{m:M})}
  for(const k of [-1,1]){const x0=k<0?h.ex-2:h.X2+h.wE+1,n=round(h.r*.9);for(const [d,s] of c?[[-1,-.34],[1,0],[3,.34]]:[[0,0],[2,.3]])for(let i=0;i<n;i++)g.set(x0+k*i,y-1+d+round(i*s),Q)}}
});
Object.assign(BACK,{
 // a white bow with golden curls on the right, a quiver with three arrows on the back
 cupid(g,h){const z=fbZ(h),s=sin(h.ph*.5)*.5,X=h.x,Y=h.y,C=([x,y,r])=>[X+x*z,Y+y*z,(r||0)*z],G1='#c98a2b',GO='#ffd257';
  for(let i=0;i<=60;i++){const [x,y]=C([7+sin(i/60*PI)*s,lerp(-24,17.6,i/60)]);g.set(x,y,'#d9a24a')}
  strand(g,[[4,-22.6,1],[7.6,-25,1.3],[13,-23,1.8],[18.4,-16.6,2.3],[20,-10,2.4],[17,-5,2],[14.6,-3,1.8],[17,-1,2],[20,4,2.4],[18.4,10.6,2.3],[13,17,1.8],[7.6,19,1.3],[4,16.6,1]].map(C),G1,'#fffaf0',1);
  for(const [x,y] of curve([[13,-21.8],[17.6,-16.2],[19,-10.4]].map(C),8))g.set(x,y,'#ffe9b8');g.lay(g.poly(g.mask(),[[13,-6.6],[18.4,-5.6],[18.4,-.4],[13,.6]].map(C)),G1,GO,1);hrt(g,...C([15.9,-2.8]).slice(0,2),'#ff5c93',0);
  for(const [x,y] of [[4,-22],[4,16]]){const [a,b]=C([x,y]);g.lay(g.disc(g.mask(),a,b,1.9),G1,GO,1)}
  for(const [x,y,k,e] of [[-24,-18.6,'#ff5c93','#b3205a'],[-17,-22,'#ffb3cd','#c9487f'],[-10.4,-20,'#ff7fab','#c2306e']]){const A=C([x,y+s]),B=C([-11.4,-4]);for(let i=0;i<=40;i++){const u=i/40;g.set(lerp(A[0],B[0],u),lerp(A[1],B[1],u),'#d9a24a');g.set(lerp(A[0],B[0],u)+1,lerp(A[1],B[1],u),'#fff3c8')}g.lay(fbHe(g,A[0]+.5,A[1],4.4*z,(x+17)*.05),e,k,1);g.set(A[0]-1.4,A[1]-1.6,W)}
  g.lay(g.poly(g.mask(),[[-18.4,-9.6],[-10.6,-12],[-5.4,2.6],[-8,5.6],[-12.4,5.4]].map(C)),'#9a4a86','#e2a8dd',1);g.lay(g.poly(g.mask(),[[-19.4,-11],[-10.2,-13.8],[-9.2,-10.4],[-18.2,-7.6]].map(C)),G1,GO,1);hrt(g,...C([-11.8,-3.4]).slice(0,2),W,1)},
 // a wand with a big star, two ribbons and pearls to hold on to
 wand(g,h){const z=fbZ(h),w=sin(h.ph*.6),X=h.x,Y=h.y,C=([x,y,r])=>[X+x*z,Y+y*z,(r||0)*z],sx=17,sy=-16,P=[];
  g.lay(fbBand(g,[[14.6,-9,1.6],[21,-6+w,2.4],[20,1-w*.6,2.6],[26,6+w,2.6],[24,13-w,2.2]].map(C),3,8),PK[0],PK[1],1);g.lay(fbBand(g,[[11,-13,1.6],[5,-18-w,2.4],[-3,-15.4+w,2.6],[-11,-20-w,2.6],[-19,-18+w,2.2]].map(C),3,8),LI[0],LI[1],1);
  const a=C([13.4,-11]),b=C([-13,11.4]);g.lay(fbBand(g,[[a[0],a[1],1.9],[b[0],b[1],1.9]]),'#c98a2b','#ffe08a',1);for(let i=0;i<=24;i++){const u=i/24;if(i%6<3)g.rect(lerp(a[0],b[0],u)-1,lerp(a[1],b[1],u)-1,2,1,'#fffbe6')}
  for(let i=0;i<4;i++){const [x,y]=C([-8-i*3.4,7+i*3]);g.lay(g.disc(g.mask(),x,y,2.7*z),'#c58ad2','#fdf0fb',1);g.rect(x-1.4,y-1.4,1,1,W);g.set(x+.6,y+.6,'#efc9ee')}g.lay(fbHe(g,...C([-21.4,18.8]).slice(0,2),3.8*z,.75),'#b3205a','#ff5c93',1);
  for(let i=0;i<10;i++){const q=-PI/2+.28+w*.05+i*PI/5,d=i%2?5.6:11.4;P.push(C([sx+cos(q)*d,sy+sin(q)*d]))}const m=g.poly(g.mask(),P);for(let i=0;i<10;i+=2){const [x,y]=P[i],[u,v]=C([sx,sy]);g.disc(m,lerp(x,u,.16),lerp(y,v,.16),1.9*z)}
  fbEach(g,m,(x,y,d)=>d<=1.05?'#c98a2b':d<=2.05?'#ffeeb0':(x-X)/z+(y-Y)/z<sx+sy-2?'#ffe08a':'#ffcb45');const [u,v]=C([sx,sy]);g.lay(fbHe(g,u+.5,v+1,4.2*z,.1),'#d6336c','#ff7fab',1);g.rect(u-1.6,v-1.4,2,1,W);
  const f=floor(h.ph*.4)%3;[[4,-27],[29,-22],[28,-8]].forEach(([x,y],i)=>{const [a,b]=C([x,y]);star4(g,a,b,'#ffcb45',i===f?2:1)})},
 // two swirls that turn, crossed behind Berry
 lollipops(g,h){const z=fbZ(h),t=h.ph*.16,X=h.x,Y=h.y,C=([x,y])=>[X+x*z,Y+y*z];
  for(const k of [-1,1]){const cx=k<0?-15:17,cy=k<0?-17:-15,ex=k<0?13:-12,a=C([cx,cy]),b=C([ex,18.6]),m=fbBand(g,[[a[0],a[1],1.9],[b[0],b[1],1.9]]);g.lay(m,'#d9789f','#fffafc',1);for(let i=0;i<30;i+=4){const u=.3+i/30*.68;g.rect(lerp(a[0],b[0],u)-1,lerp(a[1],b[1],u),2,1,k<0?'#ffb3cd':'#d3bcff')}}
  for(const k of [-1,1]){const [cx,cy]=C(k<0?[-15,-17]:[17,-15]),R=10.6*z,A=k<0?['#c9386f','#ff6fa0','#ffe3ee','#ffb3cd']:['#7d57c2','#b48cf5','#f3ebff','#ffc4e0'];
   fbEach(g,g.disc(g.mask(),cx,cy,R),(x,y,d)=>{const u=x+.5-cx,v=y+.5-cy,r=Math.hypot(u,v)/R;if(d<=1.05)return A[0];const q=fr(Math.atan2(v,u)/tau*2*k+r*1.35-t),c=q<.34?A[1]:q<.5?A[3]:q<.84?A[2]:A[3];return c});
   for(const [u,v] of [[-.5,-.56],[-.36,-.66],[-.62,-.42]])g.rect(cx+u*R,cy+v*R,2,1,W);
   const x=cx+(k<0?6.6:-7.2)*z,y=cy+11*z;rowsG(g,x-4.5,y-2.5,fbKno,k<0?{k:'#7d57c2',p:'#d3bcff',w:'#f3ebff',h:'#b48cf5'}:{k:'#c9487f',p:'#ffb3cd',w:'#ffe3ee',h:'#ff5c93'})}},
 // a glossy toy heart with a golden rim
 heartshield(g,h){const z=fbZ(h),b=sin(h.ph*.5)*.35,X=h.x+1*z,Y=h.y-4.2*z+b,H=k=>{const P=[];for(let i=0;i<60;i++){const t=i/60*tau;P.push([X+k*z*1.06*Math.pow(abs(sin(t)),2.5)*Math.sign(sin(t)),Y-.93*k*z*(.84*cos(t)-.29*cos(2*t)-.1*cos(3*t)-.04*cos(4*t))])}return g.poly(g.mask(),P)};
  fbEach(g,H(25),(x,y,d)=>d<=1.05?'#c98a2b':d<=2.2?'#ffe9a0':d<=3.4?'#ffcb45':d<=4.5?'#e0982a':d>7.4&&d<=8.6?'#ffb3cd':(x+.5-X)+(y+.5-Y)*1.1<-13*z?'#ffa6c4':(x+.5-X)+(y+.5-Y)*.9>12*z?'#ff6f9f':'#ff86b0');
  for(const [x,y,w] of [[-14,-12,4],[-15.6,-10,3],[-16.4,-8,2],[10,-14,3]])g.rect(X+x*z,Y+y*z,w,2,'#ffe3ee');
  for(let i=0;i<10;i++){const t=(i+.5)/10*tau,x=X+22.4*z*1.06*Math.pow(abs(sin(t)),2.5)*Math.sign(sin(t)),y=Y-.93*22.4*z*(.84*cos(t)-.29*cos(2*t)-.1*cos(3*t)-.04*cos(4*t));g.rect(x-.5,y-.5,2,2,W)}
  const by=Y-12.6*z;for(const k of [-1,1]){g.lay(fbBand(g,[[X+k*z,by+z,1.2*z],[X+k*4*z,by+5*z,1.9*z],[X+k*6*z,by+9*z,2.1*z]],2,4),LI[0],LI[1],1);g.lay(g.poly(g.mask(),blob([[X,by],[X+k*4.4*z,by-4.6*z],[X+k*9*z,by-4*z],[X+k*9.4*z,by+1.6*z],[X+k*4.4*z,by+2.4*z]],4)),LI[0],LI[1],1);g.rect(X+k*5.6*z-1,by-2.6*z,3,1,W)}
  g.lay(g.poly(g.mask(),[[X-3.4*z,by],[X,by-3.8*z],[X+3.4*z,by],[X,by+4*z]]),'#3f8fd0','#a5e0ff',1);g.set(X-1,by-1,W);
  // the tip below Berry carries a second gem
  const ty=Y+16.6*z;g.lay(g.disc(g.mask(),X+.2,ty,2.6*z),'#3f8fd0','#a5e0ff',1);g.set(X-.6,ty-1,W)},
 // a long pennant that waves from a golden pole
 lovebanner(g,h){const z=fbZ(h),p=h.ph*.7,X=h.x,Y=h.y,px=8,w=x=>sin(p+x*.17)*(8-x)*.07+(8-x)*.02,C=([x,y])=>[X+x*z,Y+y*z];
  g.lay(fbBand(g,[[...C([px+1,-24]),1.9],[...C([px-3,18]),1.9]]),'#c98a2b','#ffd257',1);for(let i=0;i<8;i++){const u=i/8;const [a,b]=C([lerp(px+1,px-3,u),lerp(-23,18,u)]);g.rect(a-1,b,2,1,'#fff3b8')}
  const top=[],bot=[];for(let x=px;x>=-37;x-=2){const u=(px-x)/45,hh=lerp(15,8.6,u);top.push([x,-25+w(x)+u*5]);bot.unshift([x,-25+hh+w(x)+u*5])}const E=[[-31.5,(top[top.length-1][1]+bot[0][1])/2]];
  // golden fringes under the lower edge
  for(const [x,y] of bot)for(const o of [0,1]){const [a,b]=C([x+o,y]);g.rect(a,b,1,3+(round(x+o)&1),o?'#ffd257':'#d99a3c')}
  const m=g.poly(g.mask(),[...top,...E,...bot].map(C));fbEach(g,m,(x,y,d)=>{const u=(x+.5-X)/z,f=sin(p+u*.17-.9);return d<=1.05?'#c9487f':d<=2.05?'#ffd9e6':f>.55?'#ffb3cd':f<-.6?'#f0709f':'#ff8fb8'});
  for(const [x,n] of [[1.4,2],[-9.6,2],[-19.4,1],[-27,0]]){const u=(px-x)/45,[a,b]=C([x,-25+lerp(15,8.6,u)/2+w(x)+u*5]);hrt(g,a+.5,b+.5,n?W:'#ffeef5',n);if(n>1)g.set(a-2,b-2,'#ffd9e6')}
  g.lay(fbHe(g,...C([px+1.2,-26]),3.8*z),'#c98a2b','#ffd257',1);const [a,b]=C([px,-27]);g.set(a,b,W)}
});
// ---- on the stage. fbSt: a star (n 1 big), fbFl: a feather in one of three positions, fbPe: a pearl, fbEase: 0 to 1 and gently in between
const fbST=['..s../ssWss/.sss./ee.ee','...s.../..sss../ssWWsss/.sssss./..sss../.ee.ee.'],fbSt=(s,x,y,k,e,n=0,b=1)=>spr(s,x-2-n,y-2,fbST[n],{s:k,e,W},b),
fbFE=['.....bb./...bbWWb/..bWWWlb/.bWWWlb./.bWllb../bqbbb.../q.......','..bbbbb../.bWWWWWb./qbWWlllWb/..bbbbbb.','bb....../bWWb..../.bWWWb../.bllWWb./..bllWb./...bbbqb/.......q'],fbFl=(s,x,y,n,e='#7fa6dc',l='#cfe0f7',b=1)=>spr(s,x-4,y-3,fbFE[((floor(n)%3)+3)%3],{b:e,q:e,l,W},b),
fbPe=(s,x,y,b=1)=>spr(s,x-2,y-2,'.kkk./kWwwk/kwwwk/kwwsk/.kkk.',{k:'#c58ad2',W,w:'#fdf0fb',s:'#efc9ee'},b),fbEase=v=>{v=cl(v);return v*v*(3-2*v)},
fbCOL=[['#ffd257','#f0a93a'],['#ff9cc4','#f0709f'],['#cbb0ff','#a07fe6']];
look('face:stareyes',{fx(s,q,t,i){
 if(i>=9&&i<=20){const n=i-9;for(let k=0;k<58;k++){const v=5.2+hxx(k)*2.4,y=-10-hxx(k+50)*62+n*v,x=-34+hxx(k+9)*150-n*2.4;if(y<-9||y>GR+3)continue;const C=fbCOL[k%3],b=k%4===0&&n>2;fbSt(s,x,y,C[0],C[1],b?1:0);for(let d=3;d<9;d++){s.back(x+d*.45,y-d,d<5?C[0]:mix(C[0],BG,.55));if(b)s.back(x+1+d*.45,y-d,mix(C[0],BG,.55))}}for(let k=0;k<8;k++){const a=k*.785+.4,d=16+n*3.6;star4(s,q.x+cos(a)*d,q.y+sin(a)*d*.8,'#ffd257',n<7?2:1,1)}}
 else for(let k=0;k<15;k++){const u=fr(t*(.0042+hxx(k+3)*.0034)+hxx(k)),x=-30+k*8.6+sin(t*.05+k)*2-u*6,y=-12+u*60;if(y>GR+1)continue;k%3?fbSt(s,x,y,'#ffd257','#f0a93a',k%5===1?1:0):star4(s,x,y,(t>>2)%5===k%5?'#fff0b0':'#f7bf45',1,1)}
},crest:'#ffd257'});
for(const [k,r] of [['butterwings',62],['wand',65],['lollipops',62],['heartshield',60],['cupid',56],['heartballoon',60]])look('back:'+k,{r});
// the wings unfold a second time, large and made of light, and feathers fly
look('back:swanwings',{fx(s,q,t,i){
 if(i>=9&&i<=20){const n=i-9;for(let k=0;k<22;k++){const a=k*2.4+.4,d=14+n*(2+hxx(k)*2.6),x=q.x+cos(a)*d*1.2,y=q.y-6+sin(a)*d*.8+n*n*.1;if(y<GR+2)fbFl(s,x,y,k+(n>>1))}
  if(n>2)fbSpot(s,q.x-75,q.y-75,fbKeep('swanbig'+n,()=>{const g=new G(150);fbSwan(g,{x:75,y:75,r:23.8*(1.12+fbEase((n-2)/6)*.62)-14},round(-2+fbEase((n-2)/7)*13),'sb'+n,['#e3eefc','#f1f7ff','#fafcff',W,'#d5e5f9','#a9c8f0'].map(c=>mix(c,BG,cl((n-6)*.19))));return g}))}
 else for(let k=0;k<4;k++){const u=fr(t*.0055+k*.27+hxx(k)*.1);fbFl(s,[1,58,12,51][k]+sin(t*.12+k*2)*3.4,18+u*(GR-16),1+sin(t*.12+k*2)*1.4)}
},r:64,crest:'#a5c8f5'});
// rings of evening light run outwards
look('back:sunsetwings',{fx(s,q,t,i){const C=['#d9b8fb','#f2b3e6','#ffb0c4','#ffc3a0','#ffd996','#ffedb8','#fff8e0'];
 if(i>=9&&i<=20){const n=i-9,R=12+n*11.5,r0=n>6?(n-6)*13.5:0;s.all((x,y)=>{const a=x+.5-q.x,b=(y+.5-q.y+2)*1.08,d=Math.hypot(a,b);if(d>R||d<r0)return;if(d>R-2)return'#c79af5';const v=((floor((Math.atan2(b,a)+n*.05)/tau*20)%2)+2)%2,c=C[min(6,floor((R-d)/8))];return v?c:mix(c,W,.42)})}
 else for(let k=0;k<11;k++){const u=fr(t*.011+k*.0909),x=q.x-32+hxx(k)*64+sin(u*9+k)*2,y=GR+2-u*54;star4(s,x,y,u<.4?'#ffb347':u<.7?'#ff9a8f':'#e79be0',(t>>2)%6===k%6?2:1,1)}
},r:64,crest:'#ffb35a'});
// three ribbons spiral out from Berry
look('back:ribbonwings',{fx(s,q,t,i){if(i<9||i>20)return;const n=i-9,A=[PK,fbCR,LI],P=[];for(let k=0;k<3;k++)for(let j=0;j<=130;j++){const u=j/130;if(u>(n+1)/6||u<(n-7)/5)continue;const a=k*tau/3+u*5.6-n*.16,d=14+u*42;P.push([q.x+cos(a)*d*1.08,q.y+sin(a)*d*.8,1.3+(sin(u*26+k)+1)*.8,A[k],(u*13+n*.3)%1<.3])}for(const [x,y,w,c,l] of P){if(l)s.disc(x-.4,y-.5,w*.6,c[2],1);s.disc(x,y,w,c[1],1)}for(const [x,y,w,c] of P)s.disc(x,y,w+1,c[0],1)},r:62,crest:'#ff9cc4'});
look('back:princecape',{fx(s,q,t,i){const hit=i>=9&&i<=20,N=hit?24:12;for(let k=0;k<N;k++){const u=fr(t*(hit?.05:.024)+hxx(k)),x=q.x-32+hxx(k+20)*28-u*4+sin(u*7+k)*1.6,y=q.y+3+hxx(k+40)*11+u*(hit?30:20);if(y>GR+7||u>.94)continue;k%3===2?hrt(s,x,y,'#ff6fa0',0,1):star4(s,x,y,'#ffbf3a',u<.6&&k%2?2:1,1)}for(let k=0;k<(hit?8:4);k++){const u=fr(t*.05+k*.29),a=hxx(k+floor(t*.05+k*.29)),b=hxx(k*3+7+floor(t*.05+k*.29));if(u<.55)star4(s,q.x-30+a*15,q.y-15+b*28,'#fff3b8',u>.15&&u<.4?1:0)}}});
// a soft light with a few feathers
look('back:angelwings',{fx(s,q,t,i){const hit=i>=9&&i<=20,n=i-9,R=24+(hit?24*sin(PI*n/11):0)+sin(t*.12)*1.2;
 for(let k=0;k<(hit?14:3);k++){const u=hit?0:fr(t*.007+k*.33),a=k*2.4;fbFl(s,hit?q.x+cos(a)*(15+n*3.6):[2,58,9][k]+sin(t*.13+k*2)*3,hit?q.y-4+sin(a)*(12+n*2.4)+n*n*.08:20+u*(GR-18),1+sin(t*.13+k*2)*1.4,'#e6a93a','#fff0c8')}
 for(let k=0;k<6;k++){const a=k/6*tau+t*.03;star4(s,q.x+cos(a)*(R+3),q.y-2+sin(a)*(R+1)*.88,'#ffcb4a',(t>>2)%6===k?2:1,1)}
 s.all((x,y)=>{const a=x+.5-q.x,b=(y+.5-q.y+2)*1.08,d=Math.hypot(a,b);if(d>R+3)return 0;const v=fr((Math.atan2(b,a)-t*.02)/tau*14),e=abs(v-.5);return d<R*.62?e<.3?'#fffbee':'#fff4dc':d<R+(floor((Math.atan2(b,a)-t*.02)/tau*14)&1?3:-2)&&e<.27?d>R-3?((x+y)&1?'#fff4dc':0):'#fff7e4':0})
},crest:'#ffd257'});
// a wave rises, curls over and carries pearls
const fbWave=n=>fbKeep('wave'+n,()=>{const g=new G(136,72,40,8),v=[.3,.55,.8,.96,1.04,1.08,1.06,1,.86,.62,.36,.14][n],m=(n-5)*1.5,Y=y=>50-(50-y)*v,X=x=>x-m,L=(P)=>g.poly(g.mask(),P.map(([x,y])=>[X(x),y>60?y:Y(y)])),foam=(P,r)=>{const f=g.mask();curve(P,3).forEach(([x,y],j)=>g.disc(f,X(x),Y(y),(r+(j%3)*.7)*min(1,v+.2)));g.lay(f,'#8fc4ea',W,1)};
 g.lay(L([[-60,64],[-60,30],[-48,24],[-34,25],[-24,32],[-10,43],[8,49],[24,50],[24,64]]),'#6fb4ea','#b5e3f8',1);foam([[-60,30],[-48,24],[-34,25],[-26,31]],2);
 const M=L([[14,64],[16,51],[30,49.4],[41,46],[48,40],[52.4,32],[53,24],[50,16.6],[45.6,13],[41,13.6],[38,18],[36.6,22],[34,16.6],[35.4,9.6],[41,3.4],[50,-1],[61,-2],[73,2],[85,9],[102,17],[102,64]]),cx=X(45),cy=Y(25);fbEach(g,M,(x,y,d)=>{const R=Math.hypot(x-39.5-cx,(y-7.5-cy)*1.05),b=floor(R/3.4-n*.5);return d<=1.05?'#5aa4dc':d<2.5?'#e2f7fd':b%3===0?'#c4ebf8':b%3===1?'#9ad6f2':'#83c6ec'});
 foam([[37,21],[35,15.6],[36.6,8.6],[42,2.8],[50.6,-1.4],[61,-2.2],[72,1.6]],2);return g});
look('back:mermaidtail',{fx(s,q,t,i){
 if(i>=9&&i<=20){const n=i-9,F=[2,5,8,10,10,9,8,7,3,-3,-9,-14][n];for(let k=0;k<14;k++){const v=5.6+hxx(k)*4,x=-18+k*7.4+(hxx(k+7)-.5)*n*4,y=GR+4-n*v+n*n*.55;if(n<1||y>GR+4)continue;k%2?(s.rect(x,y,2,3,k%4===1?'#8fcdf2':'#86e6d8',1),s.back(x,y-1,W)):fbPe(s,x,y)}
  for(let x=-40;x<96;x++){const y0=round(max(q.y+q.r+4,GR+6-F*(.55+.45*sin(x*.13+n*.6))));for(let y=y0;y<64;y++){const d=y-y0;s.set(x,y,d<1?W:d<3?'#dffaf4':((x*3+y*5+n*2)%13+13)%13<2?'#c4f3ea':d<8?'#8fe3d9':'#7ad0de')}}fbSpot(s,0,n>8?(n-8)*8:0,fbWave(n));return}
 const u=(t%22)/22,x0=q.x-20;for(let k=0;k<8;k++){const a=-PI*(.12+.76*k/7),d=u*15,x=x0+cos(a)*d*1.2,y=GR+1+sin(a)*d*1.25+u*u*14;if(y<GR+3&&u<.92)s.rect(x,y,k%3?1:2,2,k%2?'#6fb4ea':'#4cc4b6',1)}
 for(let k=0;k<30;k++){const a=k/30*tau,R=5+u*12;if((k+(u*9|0))%4)s.back(x0+cos(a)*R,GR+3+sin(a)*R*.24,u<.6?'#5fbce4':'#a5dcf5')}
 for(let k=0;k<4;k++){const v=fr(t*.016+k*.27),x=[-4,8,51,58][k]+sin(v*9+k)*2,y=GR-v*42;spr(s,x,y,k%2?'.bbb./bWwwb/bwwwb/bwwWb/.bbb.':'.bb./bWwb/bwwb/.bb.',{b:'#7fc0ee',W,w:'#e6f6ff'},1)}
},r:58,crest:'#7ad0de'});
// ---- the two that take over the stage
// a funfair at dusk: a wheel with cabins and lights turns behind Berry, heart fireworks go up on every move
const fbCAB='....e..../..eeeee../.eCwCwCe./eCwCwCwCe/eeeeeeeee/eLLLLLLLe/eLgLLLgLe/eCCCCCCCe/.eeeeeee.',fbCBC=[['#d9568f','#ff9cc4','#ffeaf2'],['#d99a3c','#ffd873','#fffae6'],['#3f9f80','#9be9c8','#effdf7'],['#5a94d8','#a5d8ff','#f0f9ff'],['#8a68d4','#cdb0ff','#f7f1ff']],
fbTent=(s,x,w,h,C,f)=>{const X=round(x),t=GR+2,r=floor(h*.5);for(let j=0;j<h*.36;j++)for(let i=-3;i<=3;i++)if(abs(i)<min(3.5,1+j*.8))s.back(X+i,floor(t-h*.36)+j,abs(i)<2?'#9a78d8':'#7d5fc4');for(let j=0;j<h;j++){const k=j<r?(j/r)**1.35*w*.5+.6:w*.5-1.5;for(let i=-floor(k);i<=k;i++){const e=abs(i)>k-1,c=floor((i/(k+.01)+1)*2.5+.5)%2;s.back(X+i,t-h+j,j===r?i&1?C[2]:C[0]:j===r+1?C[0]:e?C[0]:c?C[1]:'#fff6fb')}}s.rect(X,t-h-6,1,6,C[0],1);for(const [a,b] of f?[[1,0],[2,0],[3,1],[1,1],[2,1],[1,2]]:[[1,0],[2,1],[3,1],[1,1],[2,2],[1,2]])s.back(X+a,t-h-6+b,C[2])};
look('back:ferris',{fx(s,q,t,i,g,r){const cx=36,cy=20,R=25,n=10,a0=t*.018+(i>=0?PI*(1-cos(PI*min(1,i/20)))/2:r*.5);
 if(r>.06)for(let k=0;k<7;k++){if(k>r*9)continue;const p=t*.085+k*.39,u=fr(p),X=[2,63,-14,50,82,18,-30][k]+(floor(p)*17%11),Y=[8,6,15,1,12,3,8][k],C=['#ff4d86','#ffd257','#fff0f6','#a5ecd2','#ff8fbb','#e2ccff','#ffd257'][k];
  if(u<.3){const y=lerp(GR,Y,Math.sqrt(u/.3));s.rect(X,y,1,3,W,1);s.rect(X,y+3,1,5,C,1)}
  else{const v=(u-.3)/.7,z=3+v*12;for(let j=0;j<32;j++){const a=j/32*tau,x=z*1.02*Math.pow(sin(a),3),y=-z*(.86*cos(a)-.32*cos(2*a)-.13*cos(3*a)-.06*cos(4*a))+v*v*4;if(v>.72&&j%2)continue;s.rect(X+x,Y+y,v<.6?2:1,v<.6?2:1,v<.2?W:C,1);if(v<.55&&j%3===0)s.rect(X+x*.55,Y+y*.55,1,1,'#fff3b8',1)}}}
 for(let k=0;k<n;k++){const a=a0+k/n*tau,C=fbCBC[k%5];spr(s,cx+cos(a)*R-4+sin(t*.12+k)*.5,cy+sin(a)*R-1,fbCAB,{e:C[0],C:C[1],w:W,L:C[2],g:(t>>3)%5===k%5?'#ffc94d':'#fff3c0'},1)}
 // rim with lights, spokes and legs
 for(let j=0;j<150;j++){const a=a0+j/150*tau,l=j%15===7;s.rect(cx+cos(a)*R-.5,cy+sin(a)*R-.5,2,2,l?((t>>2)+j)%3?'#ffe27a':W:'#fff0f7',1)}for(const d of [R+1.4,R-1.8])for(let j=0;j<190;j++){const a=j/190*tau;s.back(cx+cos(a)*d,cy+sin(a)*d,'#f07fb0')}
 for(let j=0;j<120;j++){const a=a0+j/120*tau;s.back(cx+cos(a)*(R-6),cy+sin(a)*(R-6),j%12===6?'#ffe27a':'#ffb3d1')}for(let k=0;k<n;k++){const a=a0+k/n*tau;for(let d=6;d<R-1;d+=.7)s.back(cx+cos(a)*d,cy+sin(a)*d,'#ffd9e9')}
 for(const k of [-1,1])for(let d=0;d<GR+3-cy;d+=.5)s.rect(cx-1+k*(1+d*.56),cy+d,2,1,floor(d/3)%2?'#ff8fbb':'#fff4fa',1);
 const f=(t>>2)%2;fbTent(s,-1,21,22,['#d9568f','#ff9cc4','#ffd257'],f);fbTent(s,75,25,26,['#3f9f80','#9be9c8','#ffd257'],!f);fbTent(s,-29,25,27,['#8a68d4','#d3bcff','#ffd257'],!f);fbTent(s,99,20,21,['#d9568f','#ff9cc4','#ffd257'],f);
 for(const [x0,x1,y0,d] of [[-44,10,2,9],[10,64,-4,6],[64,118,2,9]])for(let x=x0;x<x1;x++){const u=(x-x0)/(x1-x0),y=y0+sin(u*PI)*d;if((x-x0)%6===3){const k=(x-x0-3)/6,on=(k+(t>>2))%4;s.rect(x-1,y+1,3,2,on?['#ffd257','#ff9cc4','#9be9c8','#fff6d8'][k%4]:W,1);s.back(x,y+3,W)}s.back(x,y,'#8a68c8')}
 s.all((x,y)=>{if(y>=GR+2){const v=y-GR-2;return v<1?'#f6e2fb':abs(x-34)<14+v*1.6?(((x+y*3)%11)+11)%11<1?'#ffeef6':'#f8d3e8':(((x*5+y*3)%17)+17)%17<2?'#cda6f3':'#bf94ea'}
  const h=33+round(sin(x*.09)*3+sin(x*.23+1)*1.6);if(y>=h)return y<h+1?'#dcbdf6':'#cba6f2';if(y<22&&(((x*73+y*37)%199)+199)%199<1)return(t>>3)%7===((x%7)+7)%7?'#ffe9a6':W;return skyP(x,y,['#b196f2','#c8abf5','#e2bcf3','#f9cce7','#ffdfe5'])})
},r:64,crest:'#ffd257'});
// heart eyes with two broad rainbow beams that swing on every move, full of hearts
const fbIH=(u,v)=>{const a=u*u+v*v-1;return a*a*a-u*u*v*v*v<=0};
look('face:lovebeam',{fx(s,q,t,i,g,r){const C=['#ff9cc4','#ffc79a','#fff0a8','#b5f0cc','#b0ddff','#d3bcff'],sw=sin(t*.09)*.07,z=q.r/8.2,w0=(1.8+r*2)*min(1,z),B=[[q.x+z,q.y-.5,-.3+sw-r*.42,.17+r*.11],[q.x+7*z,q.y+1,.13-sw*.8+r*.34,.15+r*.1]],ed=floor(q.x+q.r),
  last=q.r===12&&q.y===30,put=(x,y,k)=>{const c=s.at(x,y);if(c&&fbSh&&x>ed&&c!=='shadow'){if(last&&x<52){s.set(x,y,k);return}for(let v=-1;v<2;v++)for(let u=-1;u<2;u++)if(fbSh.get(46.5+x-q.x+u,46.5+y-q.y+v)===c){s.set(x,y,k);return}}s.back(x,y,k)};
 for(let b=0;b<2;b++){const [x0,y0,a,sp]=B[b];for(let k=0;k<6;k++){const u=fr(t*.022+r*.3+k/6+b*.08),d=12+u*70,o=sin(k*2.4+u*5)*(w0+d*sp)*.42,x=x0+cos(a)*d-sin(a)*o,y=y0+sin(a)*d+cos(a)*o;if(x>ed+3)hrt({back:put},x,y,k%2?'#ff4d86':W,u>.55?2:u>.2?1:0,1)}}
 // the light starts right at the eyes
 if(i<0||i>13)for(let k=0;k<3;k++)for(let y=-1;y<2;y++)s.set(ed-1+k,q.y+1+y+k*.1,C[1+(y+1)*2]);
 for(const [x0,y0,a,sp] of B){const ca=cos(a),sa=sin(a);for(let x=ed-3;x<96;x++){const m=y0+(x-x0)*sa/ca,k=(w0+(x-x0)/ca*sp)/ca*1.3+3;for(let y=floor(max(-8,m-k));y<min(64,m+k);y++){const dx=x+.5-x0,dy=y+.5-y0,d=dx*ca+dy*sa,v=-dx*sa+dy*ca,w=w0+d*sp;if(d>4&&abs(v)<=w+1)put(x,y,abs(v)>w?W:C[cl(floor((v/w+1)*3),0,5)])}}}
 const L=[[-24,16,11],[4,1,9],[28,41,10],[60,-3,12],[72,38,13],[-10,40,9],[90,18,10]].map(([x,y,z],k)=>[x,y+sin(t*.04+k*1.7)*2.4,z*(1+r*.16)]);
 s.all((x,y)=>{const f=GR+5-abs(sin(x*.13+.4))*3.4-abs(sin(x*.071))*2;if(y>=f)return y<f+1.4?W:y<f+4?'#fff4f9':y<f+8?'#ffe6f1':'#fbd9ee';for(let k=0;k<7;k++){const [a,b,z]=L[k],u=(x-a)/z,v=(b-y)/z+.1;if(abs(u)<1.3&&abs(v)<1.3&&fbIH(u,v)){const e=z/(z-2.4);return fbIH(u*e,v*e)?k%2?'#ffd6e8':'#f6d3fa':k%2?'#ffc4de':'#ecc2f6'}}return skyP(x,y,['#ffc9e2','#ffd6e8','#ffe2ed','#fff0f3','#fff6ee'],50)})
},x:-8,r:68,crest:'#ff5c93'});

// ==== hats1: crowns, hair, clips and hats, and new drawings for seven older ones ====
const h1A=Math.atan2,h1Q=Math.hypot;
// tones from dark to light: outline, shade, base, light
const h1G=['#b8752a','#f0b040','#ffd55e','#fff3b8'],h1K=['#c9487f','#f2709f','#ff9cc4','#ffd0e2'],h1L=['#8a68d4','#b092f2','#d3bcff','#f1e8ff'],h1W=['#d58fb3','#f3d6e5',W,W],h1H=['#7d3a4f','#b0656c','#d18c88','#efbcae'],h1b2=['#cf8a3a','#f7bf6a','#ffe09a','#fff6d6'],h1b3=['#3f9f6c','#7fd49a','#b5edbd','#e9fce6'],h1b4=['#5a94dc','#8cc4f5','#b9e2ff','#f0faff'],h1Y=['#b8752a','#e9ac4e','#ffd584','#fff0c0'];
// h1S paints a mask in four tones with the light from the top left; a and z say how wide light and shade are. The outline is softer on the lit side
const h1S=(g,m,C,a=1,z=2)=>{const d=g.dist(m),b=m.b,q=mix(C[0],C[1],.5),o=(x,y)=>x<0||y<0||x>=BW||y>=BW?0:d[y*BW+x],e=(x,y)=>o(x,y)<=1.1;for(let y=b[1];y<=b[3];y++)for(let x=b[0];x<=b[2];x++){const n=y*BW+x;if(m[n])g.c[n]=d[n]<=1.1?(!o(x-1,y)||!o(x,y-1))&&o(x+1,y)&&o(x,y+1)?q:C[0]:z&&(e(x+1,y+z)||e(x+z,y+1))?C[1]:a&&(e(x-1,y-a)||e(x-a,y-1))?C[3]:C[2]}return m};
// h1B a band that follows the head, from y0 to y1, bent by c; h1M a smooth shape of points around x, y; h1h whole pixels around a middle pixel
const h1B=(g,x,w,y0,y1,c=1,m=g.mask())=>{const A=[],B=[];for(let i=-8;i<=8;i++){const u=i/8,k=c*(1-u*u);A.push([x+u*w,y0+k]);B.unshift([x+u*w,y1+k])}return g.poly(m,[...A,...B])};
const h1M=(g,x,y,s,L,m=g.mask(),f=1)=>g.poly(m,(f?blob:p=>p)(L.map(([a,b])=>[x+a*s,y+b*s]))),h1h=v=>max(0,round(v-.5))+.5;
// h1C a line of single pixels along a soft curve, only inside mask m when there is one; h1N a thick line as a mask
const h1C=(g,P,k,m)=>{for(const [x,y] of curve(P,12)){const i=floor(x),j=floor(y);if(!m||m[j*BW+i])g.set(i,j,k)}},h1N=(g,P,m=g.mask())=>{for(const [x,y,w] of curve(P,12))g.disc(m,x,y,w);return m};
// a pearl, 5, 6 or 4 pixels wide with its outline; the outline is only drawn where the pearl stands out of a hat
const h1p=(g,x,y,n=1)=>{const q=['ppppp','.pp./pwwp/pwqp/.pp.','.ppp./pwwqp/pwwqp/pqqqp/.ppp.','..pp../.pwwp./pwwwqp/pwwqqp/.pqqp./..pp..'][n].split('/'),z=q.length;x=round(x-z/2);y=round(y-z/2);q.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.'&&(c!=='p'||!g.get(x+i,y+j)))g.set(x+i,y+j,{w:W,q:'#f0bfd6',p:'#d98fb4'}[c])}))};
// h1v the first n rows of Berry's own leaves, moved by dy, for hats that leave the top free
const h1v=(g,h,dy=0,n=10)=>h.tale||rowsG(g,h.x-6,min(h.y-h.r*.5-5,h.ey-10)+dy,'......d....../.....dgd...../.dd..dgd..dd./dGgd.dgd.dgGd/dgGGgdgdgGGgd/.dgGGgggGGgd./.dggGgGgGggd./dggdgggggdggd/.dd.dgggd.dd./.....ddd.....'.split('/').slice(0,n).join('/'),{d:'#2f8f5b',g:'#63c983',G:'#a9eba9'});
// h1u gives a band or a trim fluffy edges: small bumps, n pixels apart, above and below
const h1u=(m,n=3,a=0)=>{const [x0,y0,x1,y1]=m.b;for(let x=x0;x<=x1;x++){let t=-1,b=-1;for(let y=y0;y<=y1;y++)if(m[y*BW+x]){if(t<0)t=y;b=y}if(t<0)continue;if((x+a)%n)m[(t-1)*BW+x]=1;if((x+a+1)%n)m[(b+1)*BW+x]=1}m.b[1]--;m.b[3]++;return m};
// h1R a band around the head between y0 and y1 (pixels from its middle), k wider than the head
const h1R=(g,h,y0,y1,c=1.5,k=1,m=g.mask())=>{const R=h.r+k;g.grow(m,h.x-R,h.y-R,h.x+R,h.y+R);for(let y=floor(h.y-R);y<=h.y+R;y++)for(let x=floor(h.x-R);x<=h.x+R;x++){const a=(x+.5-h.x)/R,b=(y+.5-h.y),v=c*(1-a*a);if(a*a+(b/R)**2<=1&&b>=y0+v&&b<=y1+v)m[y*BW+x]=1}return m};
// h1E a dome: an ellipse around x, y, cut off below y1 (bent by c)
const h1E=(g,x,y,a,b,y1,c=1.5,m=g.mask())=>{g.grow(m,x-a,y-b,x+a,y1+c+1);for(let j=floor(y-b);j<=y1+c;j++)for(let i=floor(x-a);i<=x+a;i++){const u=(i+.5-x)/a,v=(j+.5-y)/b;if(u*u+(v<0?v*v:0)<=1&&j+.5<=y1+c*(1-u*u))m[j*BW+i]=1}return m};
// h1f one feather or petal as a mask: from x, y towards a, L long and H wide to each side, u 0-1 where it is widest
const h1f=(g,x,y,a,L,H,m=g.mask(),u=1.3)=>{const P=[];for(const s of [-1,1])for(let i=0;i<=8;i++){const t=s<0?i/8:1-i/8,b=H*sin(PI*t**u);P.push([x+cos(a)*L*t-sin(a)*b*s,y+sin(a)*L*t+cos(a)*b*s])}return g.poly(m,P)};
// h1b a fluffy ball: small tufts around a disc
const h1b=(g,x,y,r,C,n=10,a=0)=>{const m=g.disc(g.mask(),x,y,r*.84);for(let i=0;i<n;i++){const w=a+i/n*tau;g.disc(m,x+cos(w)*r*.72,y+sin(w)*r*.72,r*.32)}h1S(g,m,C,1,2)};
// h1y a small flower, 7 pixels; h1o a sprite with a pale rim around it, like a sticker
const h1y=(g,x,y,k=W,e='#df86ab',m='#ffc94d')=>rowsG(g,x-3.5,y-3.5,'..k.k../.kWkWk./kWWWWWk/.kWyWk./kWWWWWk/.kWkWk./..k.k..',{k:e,W:k,y:m}),h1o=(g,x,y,rows,pal,k='#fff8ec')=>{const R=rows.split('/');x=round(x);y=round(y);R.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(((R[j+b]||'')[i+a]||'.')==='.')g.set(x+i+a,y+j+b,k)}));rowsG(g,x,y,rows,pal)};
// h1r a pleated frill under a hat: from x-w to x+w, v rows high, bent by c
const h1r=(g,x,w,y,v,c,e='#dc78a4',C=[W,W,'#ffe0ea','#f7afca'])=>{w=round(w);x=round(x);for(let i=-w;i<=w;i++){const p=((i+w)%4+4)%4,t=round(y+c*(1-(i/w)**2)),b=t+v-(p===3?1:0),z=abs(i)===w;for(let j=t;j<b;j++)g.set(x+i,j,z?e:j===t?mix(C[p],e,.35):C[p]);g.set(x+i,b,e)}};
// h1e takes the eyes away (for glasses and heart eyes) and tells where the middle between them is
const h1e=(g,h)=>{const c=round((h.ex+h.X2+h.wE)/2),P=[[0,1],[0,3],[-1,2],[1,0],[0,5]].map(([a,b])=>g.get(c+a,h.ey+b)),n=k=>P.filter(v=>v===k).length,k=P.reduce((a,b)=>n(b)>n(a)?b:a);for(const x of [h.ex,h.X2])g.rect(x-1,h.ey-2,h.wE+2,h.h+2,k);return c};
Object.assign(WEAR,{
 tiara(g,h){const s=h.r/9.84,X=h.x+1.5,Y=round(h.y-h.r*.6),m=g.mask(),a=round(8*s);
  for(const k of [-1,1])h1M(g,X,Y,s,[[4*k,1],[5*k,-5],[8*k,-9.6],[11.4*k,-7.4],[10.6*k,-2],[8.6*k,2]],m);h1M(g,X,Y,s,[[-4,0],[-4.6,-7],[-2.6,-12],[0,-13.4],[2.6,-12],[4.6,-7],[4,0]],m);h1B(g,X,h1h(9*s),Y-3.5,Y+2,1.6,m);h1S(g,m,h1G,1,1);
  for(let i=-8;i<=8;i++)g.set(X+i*s,Y-1.5+1.6*(1-(i/9)**2),h1G[1]);
  for(let i=-3;i<=3;i++)g.set(X+i*round(2.4*s),Y+.6+1.6*(1-(i/3.6)**2),i%2?'#ff5c93':W);
  for(const k of [-1,1])h1p(g,X+k*4.4*s,Y-4*s);
  hrt(g,X,Y-7.5*s,'#ff5c93',1);for(const k of [-1,1])hrt(g,X+k*a,Y-5.5*s,'#ff5c93',0)},
 weekcr(g,h){const s=WS>3?min(1.12,h.r/9.84):h.r/9.84,X=h.x+1.5,Y=min(round(h.y-h.r*.52),h.ey-5),V=['#d6447c','#ee6397','#ff86b0','#ffb9d2'],t=(h.ph*.5|0)%7;
  const L=[0,0,[[-9.6,0],[-11,-6],[-10,-6.6],[-5.2,-2.2],[-.7,-8],[.7,-8],[5.2,-2.2],[10,-6.6],[11,-6],[9.6,0]],[[-9.6,0],[-12,-8.4],[-11,-9],[-7.6,-3.4],[-6.1,-10.4],[-5.1,-10.4],[-2.7,-3.4],[-.6,-12],[.6,-12],[2.7,-3.4],[5.1,-10.4],[6.1,-10.4],[7.6,-3.4],[11,-9],[12,-8.4],[9.6,0]],0][WS],m=g.mask();
  if(WS<2)h1v(g,h);if(WS===3)h1S(g,h1M(g,X,Y,s,[[-8.4,-1],[-9,-5],[-5,-8],[0,-8.8],[5,-8],[9,-5],[8.4,-1]]),V,1,2);
  if(WS>3){h1S(g,h1M(g,X,Y,s,[[-9.4,-2],[-11.8,-7.6],[-10.4,-12.4],[-6,-14.6],[0,-13.6],[6,-14.6],[10.4,-12.4],[11.8,-7.6],[9.4,-2]]),h1G,1,1);
   for(const k of [-1,1])h1S(g,h1M(g,X,Y,s,[[1.8*k,-2],[1.8*k,-10.6],[5*k,-12],[8.2*k,-10.4],[9*k,-7],[7.6*k,-2]]),V,1,2);for(const [x,y] of [[-10,-6.6],[-8,-12],[0,-10],[8,-12],[10,-6.6]])g.rect(X+x*s-.5,Y+y*s,1,1,W)}
  if(L)h1M(g,X,Y,s,L,m,0);h1B(g,X,h1h(9.6*s),Y-(WS>3?6:2),Y+(WS>1?2.4:2),1.6,m);h1S(g,m,h1G,1,1);
  if(WS===2)for(const [x,y] of [[-10.6,-7.4],[0,-9],[10.6,-7.4]])h1p(g,X+x*s,Y+y*s,2);if(WS===3)for(const [x,y] of [[-11.6,-9.6],[-5.6,-11.4],[0,-13],[5.6,-11.4],[11.6,-9.6]])h1p(g,X+x*s,Y+y*s,1);
  if(WS>3){const e=h1B(g,X,h1h(10.4*s),Y-1,Y+3,1.6);h1S(g,e,['#d58fb3','#f3d6e5',W,W],0,1);for(let i=-3;i<=3;i++)g.rect(X+i*3*s-.5,Y+1.6-i*i*.16,1,2,'#ff8fb8');
   hrt(g,X,Y-17*s,'#ff5c93',1);['#ff5c93','#a07fe6','#ff5c93','#6fb0ea','#ff5c93'].forEach((k,i)=>g.rect(X-.5+[-7,-4,-1,3,6][i],Y-4+[0,1,2,1,0][i],i===2?3:2,2,t===i?W:k))}
  else hrt(g,X,Y+.6,'#ff5c93',1)},
 scoops(g,h){const s=min(h.r,10.2)/9.84,X=h.x+1.5,Y=round(h.y-(h.r-9.84*s)*.6),w=sin(h.ph*.8),v0=min(s,1-(h.y-Y)/25.9),C=[['#c9487f','#f2709f','#ff9cc4','#ffd0e2','#e0508a'],['#cf9a52','#f3d29a','#fff0cc',W,'#e3b061'],['#3f9f6c','#86d9a0','#bdf0c4','#edfde8','#8a5a48'],[...h1L,'#8a68d4']],at=(i,u,v)=>[round(X-.5+w*[0,.5,1.1,1.8][i])+.5+u,Y-[7.4,12.2,16,19.2][i]*v0+v];
  for(let i=0;i<WS;i++){const a=[9.2,7.6,6,4.6][i]*s,b=[5.6,4.7,3.9,3.2][i]*v0,[x,y]=at(i,0,0),m=g.mask();if(WS>3&&i===2)g.lay(h1N(g,[[x+3*s,y,1.6],[x+9.4*s,y-7*s,1.6]]),'#b0672f','#ffd9a0',1);
   g.disc(m,x,y,a,b);for(let j=-2;j<=2;j++)g.disc(m,x+j*a*.44,y+b*.62+(j%2?.6:0),a*.25,b*.36);h1S(g,m,C[i],2,2);for(const [u,v] of [[-.1,-.3],[.5,-.05],[-.55,.2],[.1,.4]].slice(0,4-(i>1)))g.set(x+u*a,y+v*b,C[i][4]);g.rect(x-a*.5,y-b*.6,i<2?2:1,1,W)}
  const m=h1B(g,X,h1h(10.4*s),Y-5.6*s,Y-2,1.2);h1S(g,m,['#b0672f','#d98f4a','#f2c07e','#ffe3b0'],1,1);for(let y=-8;y<0;y++)for(let x=-12;x<=12;x++){const n=floor(Y+y)*BW+floor(X+x);if(m[n]&&g.c[n]!=='#b0672f'&&((x+y+40)%4===0||(x-y+40)%4===0))g.c[n]='#d98f4a'}
  if(WS>3){for(const [i,u,v,k] of [[0,-6,-1,'#6fc3ff'],[0,4,1,'#ffd257'],[0,7,-2,W],[1,-3,1,'#ff5c93'],[1,3,-1,'#8f74e0'],[2,-3,0,'#ff5c93'],[2,1,2,'#ffd257'],[3,1,1,'#ffd257'],[3,-2,1,'#6fe0b0']]){const [x,y]=at(i,u*s,v);g.rect(x,y,(u+v)%2?2:1,(u+v)%2?1:2,k)}
   const [x,y]=at(3,.5,-4.2*v0);h1S(g,g.disc(g.mask(),x,y,2.5),['#a81d45','#e02f5c','#ff5578','#ffb3c4'],1,1);g.set(x-1,y-1,W);g.set(x+1,y-3,'#6b9a4a');g.set(x+2,y-4,'#6b9a4a');g.set(x+3,y-4,'#6b9a4a')}},
 sweatb(g,h){const q=h.ey-h.y,t=h.r<9?1:0;h1v(g,h,-2,7);const m=h1u(h1R(g,h,q-9.4+t,q-5.2,3,1.4));h1S(g,m,h1K,1,1);
  for(let y=-12;y<1;y++)for(let x=-12;x<=12;x++)if((x+2*y+60)%5===0){const n=(h.y+y)*BW+h.x+x;if(g.c[n]===h1K[2])g.c[n]=h1K[3]}
  rowsG(g,h.x-1,h.y+q-8,'.kk.kk./kWWkWWk/kWWWWWk/kWWWWsk/.kWWsk./..kWk../...k...',{k:'#e0608f',s:'#ffe0ec',W})},
 ballbun(g,h){const s=h.r/9.84,X=h.x,Y=h.y,m=h1M(g,X,Y,s,[[-10.4,3],[-11,-2.6],[-8.6,-8.2],[-3,-11],[3,-11],[8.6,-8.2],[11,-2.6],[10.6,2],[9,-1.4],[6,-4.4],[2,-6.6],[-2,-4.4],[-5.6,-2],[-7.8,2]]);h1S(g,m,h1H,1,1);
  for(const [x,y,k] of [[-8.6,0,0],[-6.4,-2,1],[-4,-3.6,0],[-1,-5.6,1],[4.6,-5.4,1],[7,-4,0],[9.4,-1.4,1]])h1C(g,[[X+x*s,Y+y*s],[X+x*.84*s,Y+(y*.6-4)*s],[X+1+x*.3*s,Y-10.6*s]],k?'#96505c':h1H[3],m);
  const bx=X+1,by=Y-14.4*s,b=g.disc(g.mask(),bx,by,6*s,5.6*s);h1S(g,b,h1H,2,2);h1C(g,[[bx-3.6*s,by+2.4*s],[bx-2.4*s,by-2.6*s],[bx+2*s,by-2.8*s],[bx+3*s,by+1*s],[bx-.4*s,by+2*s],[bx-.6*s,by-.4*s]],'#96505c',b);
  h1S(g,h1B(g,X+1,4.6*s,Y-11.4*s,Y-9*s,1.2),h1K,1,1);rowsG(g,X+3*s,Y-13*s,'.kk...kk./khbk.khbk/khbbkbbsk/kbbskbbsk/.kkk.kkk./.kbk.kbk./kbk...kbk/kk.....kk',{k:'#c9487f',h:'#ffd0e2',b:'#ff9cc4',s:'#f2709f'});
  for(const [k,x] of [[-1,-9.8],[1,10]])for(const [o,c] of [[0,h1H[2]],[1,h1H[0]]])h1C(g,[[X+x*s+o,Y],[X+(x+k*.7)*s+o,Y+4*s],[X+x*s+o,Y+7*s],[X+(x-k*1.8)*s+o,Y+8*s]],c)},
 sunvisor(g,h){const s=h.r/9.84,X=h.x,Y=h.ey,q=Y-h.y;h1v(g,h,-3,7);const m=h1M(g,X,Y,s,[[-8.8,-7],[-4,-5.6],[2,-5],[7,-5.8],[10.4,-6.8],[14,-6],[16.6,-3.8],[15.4,-1.4],[10,-.5],[3,-.8],[-4,-2.2],[-8.8,-5]]),d=g.dist(m);
  for(let n=0;n<m.length;n++)if(m[n]){const x=n%BW-X,y=(n/BW|0)-Y,u=x+y;g.c[n]=d[n]<=1.1?'#d9407c':u>7*s&&u<8.6*s||u>-6*s&&u<-5*s?mix(g.c[n]||W,W,.75):mix(g.c[n]||'#ffe3ee','#ff86b8',.72)}
  h1S(g,h1R(g,h,q-11.6,q-7.4,3,1),h1W,0,1);hrt(g,X-3.5*s,Y-6.4,'#ff5c93',0)},
 wingclip(g,h){const s=h.r/9.84,f=sin(h.ph*.8)*.15;for(const k of [-1,1]){const x=h.x+k*8.6*s,y=h.y-4.6*s,m=g.mask(),L=[[-1.28,13,2.5],[-.86,12.4,2.6],[-.44,10.6,2.5],[-.02,8,2.2]],w=a=>k>0?a-f:PI-a+f;for(const [a,l,b] of L)h1f(g,x,y,w(a),l*s,b*s,m,1.9);h1S(g,m,['#a98bd0','#e3d9f6',W,W],1,1);
   for(const a of [-1.07,-.65,-.23])for(let d=5;d<11*s;d++){const c=w(a),i=floor(x+cos(c)*d),j=floor(y+sin(c)*d);if(m[j*BW+i])g.set(i,j,'#cdbcec')}hrt(g,x+.5,y+.5,'#ff5c93',1)}},
 spacebuns(g,h){const s=h.r/9.84,X=h.x,Y=h.y,D='#9a7ade';for(const k of [-1,1]){const x=X+k*7.8*s,y=Y-12*s,b=h1S(g,g.disc(g.mask(),x,y,5.6*s,5.4*s),h1L,2,2);h1C(g,[[x-3.4*s,y+2*s],[x-2*s,y-2.8*s],[x+2.2*s,y-2.4*s],[x+2.6*s,y+1.4*s],[x-.4*s,y+1.6*s]],D,b)}
  const m=h1M(g,X,Y,s,[[-9.6,4.6],[-11.4,2],[-11,-3],[-8.6,-8.2],[-3,-11],[3,-11],[8.6,-8.2],[11,-3],[11.4,2],[10,4],[9,1],[8.4,-2],[5.6,-1.6],[3,-5],[.6,-1.8],[-2,-1.2],[-4,-3.4],[-5.6,-.4],[-8,-.6],[-8.4,2]]);h1S(g,m,h1L,1,1);
  for(const [x,y,x1,k] of [[-7.4,-2,-6,D],[-4.6,-4,-3.2,h1L[3]],[-1,-3,0,D],[5,-3.4,3,D],[7.4,-3.6,5,h1L[3]]])h1C(g,[[X+x*s,Y+y*s],[X+(x*.6+x1*.5)*s,Y+(y-3.4)*s],[X+x1*.4*s+1,Y-10*s]],k,m);for(const k of [-1,1])rowsG(g,X+k*6.6*s-3,Y-10.6*s,'...k.../..kyk../kkyWykk/kyyyyyk/.kyyyk./kyykyyk/kk...kk',{k:'#c98222',y:'#ffd257',W})},
 starstud(g,h){const s=min(1.1,h.r/9.84),x=round(max(h.x+h.r*.92,h.X2+h.wE+3))+.5,y=round(min(h.y-h.r*.72,h.ey-8))+.5;for(const [a,b] of [[1.35,14.4],[.66,13.8]]){const c=cos(a),d=sin(a),X=x+c*b*s,Y=y+d*b*s,p=2.4*s;h1S(g,g.poly(g.mask(),[[x+d*p,y-c*p],[X+d*p,Y-c*p],[X-c*2.4,Y-d*2.4],[X-d*p,Y+c*p],[x-d*p,y+c*p]]),h1K,0,1)}
  const m=g.mask(),n=11;for(let i=0;i<n;i++){const a=i/n*tau-1.57;g.disc(m,x+cos(a)*5.6*s,y+sin(a)*5.6*s,2*s)}g.disc(m,x,y,6*s);const d=g.dist(m);for(let i=0;i<m.length;i++)if(m[i]){const u=i%BW+.5-x,v=(i/BW|0)+.5-y,a=(((h1A(v,u)+1.57)/tau+1)*n+.5)%1;g.c[i]=d[i]<=1.1?h1K[0]:abs(a-.5)<.3?v+u<1?'#ffe3ee':'#ffc4d9':v+u<-3?h1K[2]:h1K[1]}
  g.fill(g.disc(g.mask(),x,y,4.9),'#fff8ea');rowsG(g,x-3.5,y-3.5,'...k.../..kyk../kkyWykk/kyyyysk/.kyysk./kyskysk/kk...kk',{k:'#c98222',y:'#ffd257',s:'#f0b040',W})},
 moonwreath(g,h){const s=h.r/9.84,u=(h.ph*.13)%5,c=(x,y,k)=>rowsG(g,x-4,y-4,'...kkk.../.kkWWWkk./.kWWlWWk./kWWWlWWWk/kWllyllsk/kWWWlWWsk/.kWlWlsk./.kkssskk./...kkk...',k),d=(x,y,k)=>rowsG(g,x-3,y-3,'..kkk../.kWlWk./kWWlWWk/kllylsk/kWlWlsk/.kWssk./..kkk..',k);
  for(const [a,b] of [[-3.05,.5],[-2.55,-.3],[-1.98,.5],[-1.98,-.4],[-1.16,.4],[-1.16,-.5],[-.59,.3],[-.09,-.5]]){const [x,y]=arc(h,a,1.1),w=a+b,m=h1f(g,x,y,w,6.4*s,2*s);h1S(g,m,['#668edb','#a0c4fa','#c3dcff','#e8f3ff'],1,0)}
  for(const i of [0,4,1,3,2]){const v=(u-i+5)%5,l=v<1?2:v<1.5?1:0,[x,y]=arc(h,-PI/2+(i-2)*.6,1.08),X=round(x),Y=round(y),P=[{k:'#8193e0',W,l:'#c9d4ff',y:'#ffd257',s:'#e6ebff'},{k:'#c9a5c0',W:'#fffbe0',l:'#ffe9a0',y:'#ffc94d',s:'#fff0c0'},{k:'#e6a83a',W:'#fff8c4',l:'#ffdf70',y:'#ff9a4a',s:'#ffeb9a'}][l];
   if(l>1)for(let j=0;j<8;j++){const a=j/8*tau+h.ph*.1,q=(i===2?6.6:5.6)+(j%2)*1.4;const p=X+.5+cos(a)*q,r=Y+.5+sin(a)*q;if(r<h.ey-1||p<h.ex-2||p>h.X2+h.wE+1)g.set(p,r,j%2?'#fff3b8':'#ffd873')}(i===2?c:d)(X,Y,P)}},
 candlecup(g,h){const X=round(h.x+1),Y=min(round(h.y-h.r*.38),h.ey-4),f=floor(h.ph*.8)%4,y=Y-17;
  rowsG(g,X-2,Y-14,'kWak/kabk/kbWk/kWak',{k:'#4f88d8',W,a:'#b9e2ff',b:'#8cc4f5'});
  rowsG(g,X-8,Y-11,'......ookoo....../....oollkccoo..../...ollwcccccso.../..oolsssssscsoo../.ollllccyccccsso./oolccccsssssbccoo/ollbcccwccccyccso/occcccycccccccsso/.oosssssssssssoo.',{o:'#d45f95',l:'#ffe6f0',c:'#ffb3d1',s:'#f486b3',w:W,y:'#ffe27a',b:'#a5d8ff',k:'#d45f95'});
  rowsG(g,X-6,Y-2,'pLwLwLwLwLwLp/pLwLwLwLwLwLp/.pwLwLwLwLwp./.pwLwLwLwLwp./..ppppppppp..',{p:'#8a68d4',w:'#f6efff',L:'#c4a4fa'});
  for(let j=-4;j<=5;j++)for(let i=-4;i<=5;i++)if(h1Q(i-.5,j-.5)<4.4&&(i+j)%2===0&&!g.get(X+i,y+j))g.set(X+i,y+j,'#fff3c4');
  rowsG(g,X-2,y-2,['..r../.rr../.ryr./royyr/royWr/.roo.','.r.../.rr../.ryr./royyr/roWyr/.oor.','..r../..r../.rrr./royyr/royWr/.roo.','...r./..rr./.ryr./ryyor/rWyor/.oor.'][f],{r:'#ff8a4d',o:'#ffb52e',y:'#ffe27a',W});
  for(let i=0;i<2;i++){const u=(h.ph*.14+i*.5)%1;if(u<.86)g.rect(X+sin(u*7+i*2)*1.6,y-4-u*6,u<.4?2:1,1,u<.5?'#e3c6de':'#f0dcea')}},
 bowtower(g,h){const X=round(h.x+1),w=sin(h.ph*.6)*.5;[['..kkkk...........kkkk../.khhhbkk.......kkhhhbk./khhbbbbbkk.k.kkhbbbbbsk/khbsssbbbkkhkkbbbsssbsk/kbbsssssbkkbkkbsssssbsk/kbbbbbbbkkkskkkbbbbbbsk/.kbbbkkk..kkk..kkkbbsk./..kkk.............kkk..',8,h1K],['.kkkk.........kkkk./khhhbkk.....kkhhhbk/khbbbbbkkkkkhbbbbsk/kbbsssbbkhbkbsssbsk/kbbbbbkkkskkkkbbbsk/.kkkkk..kkk..kkkkk.',13,h1b2],['.kkk.......kkk./khhbkk...kkhhbk/khbbbbkkkhbbbsk/kbsssbkhkbsssbk/kbbbkkkskkkbbsk/.kkk..kkk..kkk.',18,h1b3],['.kkk...kkk./khhbkkkhhbk/kbssbkhbssk/kbbkkskkbsk/.kk..k..kk.',21,h1b4],['.kk.kk./khbkhbk/kbskbsk/.kk.kk.',24,h1L]].forEach(([r,y,C],i)=>rowsG(g,X-(r.indexOf('/')>>1)+w*i,h.ey-y,r,{k:C[0],s:C[1],b:C[2],h:C[3]}))},
 partyhat(g,h){const s=min(1.08,h.r/9.84),X=h.x+1,Y=h.ey,m=h1M(g,X,Y,s,[[-8.8,-4],[-7,-7.6],[2,-19],[3.6,-19],[8,-7.6],[9,-4],[4,-2.6],[-4,-2.6]],g.mask(),0);h1S(g,m,['#5a94dc','#8cc4f5','#b9e2ff','#ecf8ff'],1,2);
  for(const [x,y] of [[-4,-7.8],[2,-7],[-.4,-11.6],[5,-10.6],[2.6,-15]])hrt(g,round(X+x*s)+.5,round(Y+y*s)+.5,'#ff5c93',0);h1r(g,X,h.r+.4,Y-7.4,3,2.4);
  rowsG(g,round(X+2.8*s)-4,round(Y-20*s)-4,'.k.kkk.k./khkhhhkbk/.khhhhbk./khhWhbbbk/khhhhbbsk/khbhbbbsk/.kbbbbsk./kbkbsskbk/.k.kkk.k.',{k:'#dd8d34',h:'#fff3b8',b:'#ffe07a',s:'#ffc24d',W})},
 santa(g,h){const s=h.r/9.84,X=h.x,Y=h.ey,w=sin(h.ph*.6)*.6,b=h1S(g,h1M(g,X,Y,s,[[9.8,-5],[9,-10.6],[5,-15.6],[-1.6,-18],[-9,-16.6],[-14,-11.6],[-16,-5.6],[-13,-4.6],[-10.4,-7.6],[-9.6,-4],[0,-2.4]]),['#c9487f','#f2709f','#ff94bf','#ffc9de'],2,2);
  h1C(g,[[X-10.4*s,Y-8*s],[X-7.6*s,Y-11.4*s],[X-3*s,Y-12.6*s]],'#e0608f',b);h1C(g,[[X-9*s,Y-13.4*s],[X-5*s,Y-15.4*s],[X-1*s,Y-15.6*s]],'#ffe3ee',b);
  h1b(g,X-15.6*s+w,Y-2.4*s,4.3*s,h1W,10,.2);h1S(g,h1u(h1R(g,h,Y-h.y-8.6,Y-h.y-4.6,3,2),3),h1W,0,1);
  rowsG(g,X-11.6*s+w,Y-4.4*s,'.k./kyk/yyo/yyo/.K.',{k:'#c98222',y:'#ffd257',o:'#eca93c',K:'#8a5030'})},
 minihat(g,h){const s=min(1.12,h.r/9.84),X=h.x+4*s,Y=h.ey-7*s,a=.2,c=cos(a)*s,d=sin(a)*s,R=L=>L.map(([x,y])=>[X+x*c-y*d,Y+x*d+y*c]),C=['#8f3f63','#c26f91','#e09ab4','#f7cfdc'],M=(L,m=g.mask())=>g.poly(m,R(L)),el=(x,y,p,q)=>{const P=[];for(let i=0;i<20;i++)P.push([x+cos(i/20*tau)*p,y+sin(i/20*tau)*q]);return P};
  const t=g.mask();for(const [x,y,r] of [[-9,2,3],[-12.6,-1.6,2.8],[-13.4,3,3],[-10,5.6,2.6]]){const [[p,q]]=R([[x,y]]);g.disc(t,p,q,r*s)}h1S(g,t,['#e39ab8','#ffe3ee','#fff6fa',W],0,0);for(let n=0;n<t.length;n++)if(t[n]&&g.c[n]!=='#e39ab8'){const x=n%BW,y=n/BW|0;if((x+y)%4===0||(x-y+84)%4===0)g.c[n]='#ffc4d9'}
  h1S(g,M(el(0,0,10,2.9)),C,1,1);h1S(g,M([[-5.4,.4],[-5.6,-5],[-6.6,-10.4],[6.6,-10.4],[5.6,-5],[5.4,.4],[0,1.4]]),C,1,2);h1S(g,M(el(0,-10.4,6.6,1.8)),[C[0],C[2],C[3],C[3]],0,0);
  h1S(g,M([[-5.6,-4.2],[5.6,-4.2],[5.6,-.4],[0,.8],[-5.6,-.4]]),['#a82f5f','#d9487f','#f2709f','#ffb3cd'],0,1);
  const [[x,y]]=R([[-5.4,-2]]),o=floor((.5+.5*sin(h.ph*.2))*2.99);for(const a of [2.4,3.5,1.2])h1S(g,h1f(g,x,y,a,6.6*s,2.1*s),['#2f8f5b','#63c983','#a9eba9','#d6f7cf'],0,0);
  rowsG(g,round(x)-[3,4,5][o],round(y)-[3,4,5][o],['.kkkk./khhbbk/khkkbk/kbbksk/kbkbsk/.kkkk.','..kkkk../.khhbbk./khbkkbbk/khkhbkbk/kbkbkkbk/kbbkbbsk/.kssssk./..kkkk..','...kkkkk.../..khhhbbk../.khhbbbbbk./khhbkkkbbbk/khbkhhbkbbk/kbbkhkbkbsk/kbbkbkkbbsk/kbbbkbbbssk/.kbbbbbssk./..kksssskk./....kkkk...'][o],{k:'#b52a62',h:'#ffd6e4',b:['#ff6f9f','#ff86b0','#ff9cc4'][o],s:'#f0568a'})},
 witchy(g,h){const s=min(1.12,h.r/9.84),X=h.x+.5,Y=h.ey,w=sin(h.ph*.5)*.5,b=h1S(g,h1M(g,X,Y,s,[[9,-5],[7.4,-9.6],[5.4,-14],[1.6,-18.4],[-4,-20.6],[-9.6,-18.8+w],[-10.4,-16+w],[-7,-16.6],[-4.4,-14.4],[-6.6,-9.6],[-8.4,-5]]),h1L,1,2);h1C(g,[[X-2.6*s,Y-15.6*s],[X+.4*s,Y-14.4*s],[X+3.4*s,Y-15*s]],h1L[1],b);h1C(g,[[X-4.6*s,Y-11*s],[X-1*s,Y-10.4*s]],h1L[1],b);
  h1S(g,h1M(g,X,Y,s,[[-17,-6],[-15.4,-7.6],[-9,-7],[0,-5.4],[9,-7],[15,-8.4],[17.4,-7.4],[16,-4],[9,-1.6],[2,-1],[-6,-1.4],[-13,-3]]),['#7d5bc9','#a487ec','#d3bcff','#f1e8ff'],1,2);
  const r=h1B(g,X,8.8*s,Y-9*s,Y-6*s,2.2);h1S(g,r,['#c9487f','#f2709f','#ff9cc4','#ffd0e2'],0,1);rowsG(g,X-1,Y-8.4*s-1,'..kkk../.kyyWk./kyyk.k./kyk..../kyyk.k./.koyyk./..kkk..',{k:'#b8752a',y:'#ffd55e',o:'#f0b040',W:'#fff3b8'});
  for(const [x,y,z] of [[1.6,-12.6,1],[-6.6,-18,0],[-12,-5,0],[12.6,-5.4,0],[5,-10.6,0]])z?rowsG(g,X+x*s-2,Y+y*s-2,'..y../.yWy./yWWWy/.yyy./.y.y.',{y:'#ffd257',W:'#fff3b8'}):g.set(X+x*s,Y+y*s,'#ffe27a')},
 scrunchie(g,h){const s=h.r/9.84,X=h.x,Y=h.y,w=sin(h.ph*.7),P=[[X-1*s,Y-11*s,2.6*s],[X-4.6*s,Y-16*s,4*s],[X-11*s,Y-16*s,4.7*s],[X-16.6*s,Y-(10-w*.6)*s,4.3*s],[X-(18.6+w*.8)*s,Y-(3-w)*s,3*s],[X-(18+w*2)*s,Y+(2.6+w)*s,1.6*s],[X-(15.6+w*2.4)*s,Y+(5.6+w)*s,.7]],p=h1N(g,P);h1S(g,p,h1Y,2,2);
  for(const [o,k] of [[-.42,'#fff6d8'],[.05,'#d99a3a'],[.45,'#d99a3a']])h1C(g,P.slice(1,-1).map(([x,y,r],i)=>[x+r*o*[-.2,.4,.9,1,1][i],y+r*o*[1,.9,.4,.1,0][i]]),k,p);
  const m=h1M(g,X,Y,s,[[-9.8,4.6],[-11.4,1],[-11,-3],[-8.6,-8.2],[-3,-11],[3,-11],[8.6,-8.2],[11,-3],[11.2,1],[10,3.6],[8.8,0],[7,-3.6],[4.6,-1.6],[1,-1.2],[-3,-2.4],[-5.6,-1],[-8,.6],[-8.6,2]]);h1S(g,m,h1Y,1,1);
  for(const [L,k] of [[[[-8,-1],[-6,-5.4],[-2,-9.4]],'#d99a3a'],[[[-4.6,-2.6],[-1.4,-5.4],[0,-9.6]],'#d99a3a'],[[[1.6,-2],[4,-5],[3,-9.4]],'#d99a3a'],[[[8.4,-2.4],[7,-6],[4,-9.4]],'#fff6d8'],[[[-6.4,-2.4],[-3.8,-6],[-1.4,-9]],'#fff6d8']])h1C(g,L.map(([x,y])=>[X+x*s,Y+y*s]),k,m);
  const c=g.mask();for(const [x,y,r] of [[-4,-11.4,2],[-1.6,-12.8,2.3],[1.4,-12.9,2.3],[3.8,-11.6,2],[0,-11.6,2.4]])g.disc(c,X+x*s,Y+y*s,r*s);h1S(g,c,h1K,1,1);for(const [x,y] of [[-2.8,-11.6],[.2,-12.4],[2.8,-11.4]])g.rect(X+x*s,Y+y*s,1,2,'#e0608f')},
 strawhat(g,h){const s=h.r/9.84,X=h.x,Y=h.ey,C=['#a82458','#dd4377','#f55c8e','#ff9ebc'],m=h1E(g,X,Y-5*s,h.r+1.2,10.4*s,Y-5,2.4);h1S(g,m,C,1,2);
  for(let n=0;n<m.length;n++)if(m[n]&&g.c[n]!==C[0]){const x=n%BW-X+60,y=(n/BW|0)-Y+60,v=(x+(y%2))%4;if(v===0)g.c[n]=mix(g.c[n],'#a82458',.3)}
  for(const [x,y] of [[-6,-8],[-1,-7],[4,-7.4],[8,-9],[-3.4,-11.4],[2,-11],[6.4,-11.6]])rowsG(g,X+x*s,Y+y*s,'yy/.y',{y:'#fff6d0'});
  const c=h1u(h1R(g,h,Y-h.y-8.6,Y-h.y-4.6,3,2),4);h1S(g,c,['#d9789c','#ffd3e2','#fff1f6',W],0,1);
  for(const a of [-2.7,-2.1,-1,-.42])h1S(g,h1f(g,X+.5,Y-14.6*s,a,7*s,2.2*s),['#2f8f5b','#63c983','#8fdc9c','#d2f5c8'],1,0);h1S(g,h1N(g,[[X+.5,Y-14*s,1.3],[X+.6,Y-17.4*s,1.3],[X+2.4*s,Y-19*s,1.2]]),['#2f8f5b','#63c983','#8fdc9c','#d2f5c8'],1,0)},
 pompoms(g,h){const s=h.r/9.84,z=min(1.12,s),X=h.x,Y=h.ey,C=['#c08a62','#eccdae','#fff3e2',W],m=h1E(g,X,Y-5*s,h.r+1.2,10*s,Y-5,2.4);
  for(const k of [-1,1]){const b=abs(sin(h.ph*.55+(k>0?1.3:0)))*5.4,x=round(X+k*(7.2+b*.3)*s),y=round(Y-(13.6+b)*z);for(const o of [0,1])h1C(g,[[X+k*4*s+o,Y-10*z],[X+k*(5.2+b*.2)*s+o,Y-(11.6+b*.6)*z],[x+o,y]],o?'#c08a62':'#fff3e2');
   rowsG(g,x-4,y-4,'.k.kkk.k./khkhhhkbk/.khhhhbk./khhWhbbbk/khhhhbbsk/khbhbbbsk/.kbbbbsk./kbkbsskbk/.k.kkk.k.',{k:'#d6588f',h:'#ffd0e2',b:'#ffa3c8',s:'#f57fab',W})}
  h1S(g,m,C,1,2);for(let n=0;n<m.length;n++)if(m[n]&&g.c[n]!==C[0]){const x=n%BW-X+60,y=(n/BW|0)-Y;if((x%3===0)&&y<-11)g.c[n]=mix(g.c[n],'#d9a87f',.35)}
  const e=(u)=>2.4*(1-u*u);for(let i=-3;i<=3;i++){const u=i*3*s/(h.r+1.2),x=round(X+i*3*s),y=round(Y-10.6*s+e(u));rowsG(g,x-1,y-1,i%2?'.k./kkk/.k.':'k.k/kkk/.k.',{k:i%2?'#ffb3cd':'#ff6fa0'})}
  const c=h1R(g,h,Y-h.y-8.4,Y-h.y-4.2,3,2);h1S(g,c,['#d98aa8','#ffc9dc','#ffe6ef',W],0,1);for(let n=0;n<c.length;n++)if(c[n]&&g.c[n]!=='#d98aa8'&&n%BW%2)g.c[n]='#ffbfd5'},
 fairycr(g,h){const R=h.r+.6,n=7,u=(h.ph*.22)%n;h1v(g,h);for(let a=-PI-.02;a<=.02;a+=.035)for(const [o,k] of [[1,'#8f5f3f'],[-1,'#c08d63']]){const r=R+o*sin(a*9)*1.1;g.rect(h.x+cos(a)*r-.5,h.y-1+sin(a)*r-.5,1,o>0?2:1,k)}
  for(let i=0;i<n;i++){const [e,k]=[['#d6447c','#ff8fb8'],['#d9962b','#ffd257'],['#4f88d8','#9fd2ff'],['#d6447c','#ff8fb8'],['#7d5bc9','#c9adfb'],['#3f9f6c','#96e4b0'],['#e07a45','#ffb98a']][i],a=-PI/2+(i-3)*.44,c=cos(a),d=sin(a),x=round(h.x+.5+c*(R+3.8)-.5),y=round(h.y-1+d*(R+3.8)),v=(u-i+n)%n,l=v<1.1;
   for(let q=.5;q<4;q+=.5)g.set(h.x+.5+c*(R+q),h.y-.5+d*(R+q),'#8f5f3f');if(l)for(let j=-5;j<=5;j++)for(let q=-5;q<=5;q++){const z=h1Q(j,q);if(z>2.6&&z<4.9&&(j+q)%2===0)g.set(x+j,y+q,mix(k,W,z<3.8?.4:.7))}
   rowsG(g,x-2,y-2,'.kkk./kcWck/kWcck/kccck/.kkk.',l?{k,c:mix(k,W,.78),W}:{k:e,c:k,W:mix(k,W,.7)})}},
 clover(g,h){const x=h.x+h.r*.95-7,y=min(h.y-h.r*.9-7,h.ey-16);h1o(g,x,y,'....kkk.kkk....../...kllbkbbbk...../...klbbbbbbk...../.kkkbllbllskkk.../kllbkbblbskbbbk../klbbbkbbskbblsk../kbblbbkbkbblbsk../.kbblbkmkbblsk.../kbblbskbkbblbsk../kbbbskbbskbblsk../kbbskbblbbkbssk../.kkkbbllblskkkk../...kbbbsbbskgk.../...kbbsksssk.kgk./....kkk.kkk..kgk./.............kgk./............kgk../..........kkgk.../..........kkk....',{k:'#23805a',l:'#d6f7cf',b:'#8adf9c',s:'#53c07c',m:'#ffd257',g:'#8adf9c'});
  rowsG(g,round(x)+1,round(y)+9,'.b../bWb./bWab/baab/.bb.',{b:'#4f9be8',W,a:'#b9e2ff'})},
 hairpins(g,h){const p=(a,k,e,q=.62,z=1.2)=>{const c=cos(a),d=sin(a),P=[];for(let i=0;i<=8;i++){const u=lerp(q,z,i/8)*h.r,v=z>1.2?sin(i*1.35)*1.5:0;P.push([h.x+c*u-d*v,h.y+d*u+c*v,1.5])}g.lay(h1N(g,P),e,k,1);return[round(h.x+c*h.r*1.36),round(h.y+d*h.r*1.36)]};
  p(-.46,'#a9eec2','#3f9f6c',.78,1.75);const [x1,y1]=p(-1.66,'#ff9cc4','#c9487f');rowsG(g,x1-4,y1-4,'.kkk.kkk./khhkkhbbk/khWbbbbsk/khbbbbbsk/kbbbbbssk/.kbbbssk./..kbssk../...ksk.../....k....',{k:'#c02c62',h:'#ffc4d9',b:'#ff5c93',s:'#e03a78',W});
  const [x2,y2]=p(-1.04,'#ffe27a','#d98a2b');rowsG(g,x2-4,y2-4,'....k..../...kyk.../kkkkykkkk/kWyyyyysk/.kyyyysk./.kyyyysk./.kyskysk./.kkk.kkk.',{k:'#d98a2b',y:'#ffd257',s:'#f0b040',W:'#fff3b8'});
  const [x4,y4]=p(.16,'#d3bcff','#8a68d4',(h.X2+h.wE+2.4-h.x)/h.r);h1y(g,x4+.5,y4+.5,'#efe4ff','#8a68d4')},
 teddyears(g,h){const s=h.r/9.84,C=['#96562f','#c98a55','#e8b684','#f9dfb8'];for(const k of [-1,1]){const x=h.x+k*7.9*s,y=h.y-9*s,m=g.disc(g.mask(),x,y,5.6*s),q=g.disc(g.mask(),h.x,h.y,h.r-.6);for(let i=0;i<14;i++){const a=i/14*tau;g.disc(m,x+cos(a)*5*s,y+sin(a)*5*s,1.5*s)}for(let i=0;i<m.length;i++)if(q[i])m[i]=0;h1S(g,m,C,1,2);
   const n=g.disc(g.mask(),x-k*.5,y+.6*s,3.3*s,3.4*s);for(let i=0;i<n.length;i++)if(q[i])n[i]=0;h1S(g,n,['#d98f86','#ffc2c0','#ffe3cf',W],1,0);for(const [i,j] of [[-4,-2.4],[-1.6,-4.4],[2.4,-4],[4.2,-1]])g.set(x+i*s,y+j*s,C[1])}},
 heartmuffs(g,h){const m=g.mask(),a=h.ex-13,b=h.X2+h.wE+2;h1v(g,h);for(let u=0;u<=1;u+=.01){const c=-PI*(1-u),x0=a+8.5,x1=b+2.5;g.disc(m,(x0+x1)/2+cos(c)*(x1-x0)/2,h.y-1+sin(c)*(h.r+1.6),1.6)}h1S(g,m,h1L,1,0);
  for(const x of [a,b]){rowsG(g,x,h.y-3,'.kkk...kkk./khhhk.khhbk/khWbbkbbbbk/khbhbbbbhsk/kbbbbhbbbsk/kbbhbbbbssk/.kbbbbhbsk./..kbbbbsk../...kbssk.../....ksk..../.....k.....',{k:'#d6447c',h:'#ffd6e4',b:'#ffa3c4',s:'#ff7fab',W});for(const [i,j] of [[-1,2],[11,2],[-1,4],[11,4],[1,7],[9,7]])g.set(x+i,h.y-3+j,'#d6447c')}},
 sunhat(g,h){const s=min(1.12,h.r/9.84),X=h.x+.5,Y=h.ey,C=['#bf8a4e','#efd09a','#fff0cc',W],w=sin(h.ph*.5)*.7,t=m=>{for(let n=0;n<m.length;n++)if(m[n]&&(g.c[n]===C[2]||g.c[n]===C[3])){const x=n%BW,y=n/BW|0;if((x+y*2)%4===0)g.c[n]='#f7dfae'}};
  t(h1S(g,h1M(g,X,Y,s,[[-9.4,-5],[-9.8,-11],[-6.6,-15.6],[0,-17.2],[6.6,-15.6],[9.8,-11],[9.4,-5]]),C,1,2));
  t(h1S(g,h1M(g,X,Y,s,[[-19,-4.6+w],[-14,-7.4],[-8,-7],[0,-5.6],[8,-7],[14,-8],[19,-6-w],[17.6,-2.6-w],[12.6,-3.4],[8,-1],[3,-2],[-2,-.9],[-7,-2.6],[-12,-1],[-17.4,-1.6+w]]),C,1,2));
  h1S(g,h1B(g,X,9.6*s,Y-11.6*s,Y-7.6*s,2.2),h1K,0,1);blm(g,round(X-6*s),round(Y-9*s),3.7,W,'#e58db0','#ffc94d',.25);h1y(g,X+.8*s,Y-7*s);
  rowsG(g,X+3*s,Y-14*s,'.kkkk...kkkk./khhhbk.khhhbk/khbssbkhbssbk/kbssbkhbkssbk/kbbbbkbskbbsk/.kkkkkkkkkkk./...kbsk.kbsk./..khbk..kbsk./..kbk...kbk../...k.....k...',{k:'#c9487f',h:'#ffd9e8',b:'#ff9cc4',s:'#f2709f'})},
 hshades(g,h){const c=h1e(g,h),y=h.ey-4,P={k:'#a81f54',l:'#ffa3c4',p:'#ff5c93',q:'#dd3a74',W};for(let x=round(h.x-h.r+1);x<c-11;x++)g.rect(x,y+3,1,1,P.k);for(const x of [c-11,c+1])rowsG(g,x,y,'.kkk...kkk./klllk.kllpk/klWWlkllppk/klWpppppppk/kpWppppppqk/.kpppppqqk./..kppppqk../...kpqqk.../....kqk..../.....k.....',P);g.rect(c-1,y+3,3,1,P.k);const n=floor(h.ph*.9)%46;for(let j=0;j<8;j++)for(const x of [c-11,c+1])for(let i=1;i<10;i++)if(i+j===n&&[P.p,P.l,P.q].includes(g.get(x+i,y+j)))g.set(x+i,y+j,'#ffd9e6')},
 starglass(g,h){const c=h1e(g,h),y=h.ey-7,P={k:'#d9497f',y:'#ffd257',l:'#fff3b8',o:'#f2a93b',W};for(let x=round(h.x-h.r+1);x<c-10;x++)g.set(x,y+5,P.k);for(const x of [c-11,c+1])rowsG(g,x,y,'.....k...../....klk..../....klk..../kkkklyykkkk/klWWyyyyyok/.klWyyyyok./..kyyyyok../.klyyyyyok./.kyyokoyok./.kkkk.kkkk.',P);g.rect(c-1,y+4,3,1,P.k)},
 hearteyes(g,h){const c=h1e(g,h),u=fr(h.ph/8),z=WS>1&&(u<.2||(u>.32&&u<.52)),m=WS>3&&!z?2:WS-1,r=['.r.r./rrrrr/rrrrr/.rrr./..r..','.rr.rr./rWWrrrr/rWrrrrd/.rrrrd./..rrd../...d...','.kkk.kkk./krrrkrrrk/krWWrrrdk/krWrrrrdk/.krrrrdk./..krrdk../...kdk.../....k....','..kkk.kkk../.kllrkrrrk./klWWlrrrrdk/klWWrrrrrdk/klWrrrrrrdk/krrrrrrrddk/.krrrrrddk./..krrrddk../...krddk.../....kkk....'][m],w=r.indexOf('/');
  for(const x of [c-w,c+1])rowsG(g,x,h.ey-1-m,r,{r:z&&WS<4?'#ff4d7d':'#f5285f',d:'#c9123f',k:'#a80f3c',l:'#ff7a9c',W});if(m>2)for(const x of [c-3,c+w-1])star4(g,x,h.ey-3,'#ffd0de',1)},
 kitty(g,h){const s=h.r/9.84,q=g.disc(g.mask(),h.x,h.y,h.r-.5),cut=m=>{for(let i=0;i<m.length;i++)if(q[i])m[i]=0;return m},tw=((h.ph*.2)%6)<.5?1:0;for(const k of [-1,1]){const x=h.x+.5*k,y=h.y-(k<0?tw:0),m=h1M(g,x,y,s,[[k*.4,-8.2],[k*2.6,-12],[k*5.8,-15.8],[k*9.2,-19.4],[k*11.2,-16.6],[k*12.6,-11],[k*12.2,-4],[k*6,-6]]);for(const [a,b] of [[1.2,-9.6],[12.7,-6.6],[12.8,-10.4]])g.disc(m,x+k*a*s,y+b*s,1.1*s);h1S(g,cut(m),h1L,1,2);
   const n=h1S(g,cut(h1M(g,x,y,s,[[k*3.8,-8.6],[k*6,-12.2],[k*8.8,-14.6],[k*10.2,-12],[k*9.9,-6],[k*6,-6.4]])),['#ee7ba8','#ff94bd','#ffb0cd','#ffc9dd'],0,1);for(const [a,L] of [[4.8,3],[6.6,4],[8.6,3.4]])for(let d=0;d<L;d++){const X=floor(x+k*(a+d*.3)*s),Y=floor(y-(7.4-a*.12+d)*s);for(let e=0;e<(d<1?2:1);e++)if((n[Y*BW+X+e]||d<2)&&!q[Y*BW+X+e])g.set(X+e,Y,W)}}
  rowsG(g,h.x+7.4*s,h.y-9.4*s,'.kk...kk./khhk.khbk/khbbkbbsk/kbbskbbsk/kbbk.kbsk/.kk...kk.',{k:'#c9487f',h:'#ffd0e2',b:'#ff94bf',s:'#f0649a'})},
 blossompins(g,h){const s=h.r/9.84,T=(x,y,L,p)=>{for(let i=0;i<L.length*5;i++){const v=sin(h.ph*.7-i*.14+p)*i*.1,X=round(x+v),q=i%5===3&&L[i/5|0];if(!q)g.set(X,y+i,'#dd9f38');else rowsG(g,X-1,y+i-1,q>1?'.pp./pWqp/pqqp/.pp.':'hb./bbs/.sd',{p:'#dd93b4',W,q:'#f7dce8',h:'#ffd6e4',b:'#ff8ab2',s:'#ee5f92',d:'#d6447c'})}};
  for(const k of [-1,1]){const x=round(h.x+k*9.4*s),y=round(h.y-8*s);T(x+k*7,y+2,[1,2],k+1);T(x+k*3,y+4,[2,1,1],k);for(let q=-6;q<11*s;q+=.5){const X=x+k*q*.86,Y=y+.5-q*.52;g.set(X,Y,'#ffd257');g.set(X,Y+1,'#c98222')}h1S(g,g.disc(g.mask(),x+.5+k*9.8*s,y-5.2*s,2.1),['#d98fb4','#f3d6e5',W,W],1,1);
   rowsG(g,x-6,y-6,'....kk.kk..../...khhkhhk.../...khhbbhk.../.kkkkbbbkkkk./khhhkbpbkhhhk/khhbbpypbbbhk/kkbbpycypbbkk/.kkbbpypbbkk./.khbbbpbbbsk./khhbbkkkbbbsk/khhkbk.kbkssk/.kk.k...k.kk.',{k:'#d6547f',h:'#ffeaf2',b:'#ffbdd5',p:'#ff82ae',y:'#ffd257',c:'#c9306c',s:'#ff9cc0'})}},
 rosecrown(g,h){const s=h.r/9.84,Z=max(1.04,10.4/h.r),R=['..kkkk../.khhbbk./khbccbbk/khchbcbk/kbcbccbk/kbbcbbsk/.kssssk./..kkkk..','..kkkkk../.khhhbbk./khbbbbbbk/khbcccbbk/kbchhbcbk/kbchccbsk/kbbcbbbsk/.kbbsssk./..kkkkk..','...kkkkk.../..khhhbbk../.khhbbbbbk./khhbcccbbbk/khbchhbcbbk/kbbchcbcbsk/kbbcbccbbsk/kbbbcbbbssk/.kbbbbbssk./..kksssskk./....kkkk...'],C=[['#c47f4e','#e0ac74',W,'#fff3dc','#f6d9b0'],['#cf5a86','#e87fa6','#fff0f5','#ffd0e0','#ffabc6'],['#8c1444','#b32259','#ff9db9','#ee4579','#c92a62']];
  for(const [a,b] of [[-3.05,-.2],[-2.72,.5],[-2.24,-.12],[-1.98,.35],[-1.16,-.35],[-.9,.12],[-.42,-.5],[-.09,.2]]){const [x,y]=arc(h,a,.98);h1S(g,h1f(g,x,y,a+b,8.6*s,2.5*s),['#2f8f5b','#5cc47e','#a0e8a4','#d9f8d2'],1,1)}
  for(const i of [0,4,1,3,2]){const [x,y]=arc(h,-PI/2+(i-2)*.61,Z+(i%4?0:.14)),o=floor((.5+.5*sin(h.ph*.22+i*1.25))*2.99),k=C[i===2?2:i%2?1:0],r=R[o],n=r.indexOf('/');rowsG(g,round(x-n/2),round(y-n/2),r,{k:k[0],c:k[1],h:k[2],b:k[3],s:k[4]})}},
 crystaltiara(g,h){const s=h.r/9.84,X=h.x+1.5,Y=min(round(h.y-h.r*.56),h.ey-5),n=floor(h.ph*.5)%8,K=(x,y,a,L,w,[e,l,b,d],i)=>{const c=cos(a),q=sin(a),pt=(u,v)=>[x+c*v-q*u,y+q*v+c*u],m=g.poly(g.mask(),[pt(-w*.8,-1),pt(-w,L*.66),pt(0,L),pt(w,L*.66),pt(w*.8,-1)]),D=g.dist(m);for(let j=0;j<m.length;j++)if(m[j]){const u=(j%BW+.5-x)*-q+((j/BW|0)+.5-y)*c,v=(j%BW+.5-x)*c+((j/BW|0)+.5-y)*q;g.c[j]=D[j]<=1.05?e:v>L*.68?(u<.2?W:b):u<-w*.24?l:u<w*.3?b:d}if(n===i){const [p,r]=pt(-w*.2,L*.7);star4(g,p,r,W,1)}};
  const I=['#4f86d6','#eaf7ff','#a9d8ff','#7ab4f0'],V=['#7a58cc','#f3eaff','#cbb0ff','#a585ee'],P=['#d0467f','#fff0f6','#ffb3d1','#ff86b0'];
  for(const [x,a,L,w,C,i,y] of [[-9,-2.18,9.6,2.3,I,0,-.4],[9,-.96,9.6,2.3,I,4,-.4],[-5.2,-1.86,13,2.7,V,1,.6],[5.2,-1.28,13,2.7,V,3,.6],[0,-1.571,16.4,3.2,P,2,1]])K(X+x*s,Y+y,a,L*s,w*s,C,i);
  h1S(g,h1B(g,X,h1h(10*s),Y-1.4,Y+2.6,1.8),['#7787bd','#b7c4ea','#e6ecff',W],1,1);for(let i=-3;i<=3;i++){const y=Y+.2+1.8*(1-(i/3.6)**2),k=['#ff6fa3','#7cc0ff','#b48cf5'][(i+3)%3];g.rect(X+i*2.8*s-1,y,2,2,k);g.set(X+i*2.8*s-1,y,W)}}
});
Object.assign(HIDE,{tiara:9,weekcr:9,scoops:9,sweatb:9,ballbun:9,sunvisor:9,wingclip:8,spacebuns:9,starstud:8,moonwreath:9,candlecup:9,bowtower:9,partyhat:9,santa:9,minihat:9,witchy:9,scrunchie:9,strawhat:9,pompoms:9,fairycr:9,clover:8,hairpins:8,teddyears:8,heartmuffs:9,sunhat:9,hshades:0,starglass:0,hearteyes:0,kitty:8,blossompins:8,rosecrown:9,crystaltiara:9});
// what they do on the stage: pearls and gold rise around the little crown, rays of light behind the full crown, falling sprinkles, stardust from the tip of the magic hat, hearts that rise with the beat
look('wear:tiara',{fx(s,q,t){for(let n=0;n<8;n++){const u=fr(t*.016+n*.13),k=n%2?1:-1,x=q.x+k*(12+hxx(n)*6)+sin(t*.09+n*2)*1.6,y=q.y+2-u*27;if(n%4<2){s.back(x,y,W);s.back(x+1,y,W);s.back(x,y+1,W);s.back(x+1,y+1,'#f0bfd6');for(const [i,j] of [[0,-1],[1,-1],[-1,0],[2,0],[-1,1],[2,1],[0,2],[1,2]])s.back(x+i,y+j,'#e3a3c2')}else star4(s,x,y,u>.75?'#ffe59a':'#ffc94d',u>.2&&u<.75?2:1,1)}},crest:'#ffd257'});
look('wear:weekcr',{fx(s,q,t,i,g){if(g<4)return;const X=q.x+1,Y=q.y-9;for(let y=-34;y<=34;y++)for(let x=-34;x<=34;x++){const d=h1Q(x,y);if(d<9||d>33||(d>17&&(x+y)&1)||(d>25&&(x&1)))continue;if(fr((h1A(y,x)+t*.012)/tau*12)<.44)s.back(X+x,Y+y,d<17?'#fff1bd':'#ffe6a0')}},crest:'#ffd257'});
look('wear:scoops',{fx(s,q,t,i,g){if(g<4)return;for(let n=0;n<16;n++){const u=fr(t*.011+hxx(n*3)),x=q.x-27+n*3.6+sin(t*.07+n)*2,y=-9+u*(GR+8),k=['#ff5c93','#ffc94d','#6fc3ff','#8f74e0','#5fd0a0','#ff9cc4'][n%6],w=fr(t*.05+n*.3)<.5;s.rect(x,y,w?3:1,w?1:3,k,1)}},crest:'#ff9cc4'});
look('wear:witchy',{fx(s,q,t){const z=min(1.12,q.r/9.84),x0=q.x-10*z,y0=q.y-18.6*z;for(let n=0;n<20;n++){const u=fr(t*.018+n/20),x=x0-u*17-u*u*13+sin(u*9+n*2)*(.8+u*1.6),y=y0-sin(min(1,u*1.5)*1.57)*7+u*2+cos(u*8+n*1.7)*(1.4+u*3),k=['#ffc94d','#b99af5','#ff8fbb'][n%3];if(u>.95)continue;if(n%3===0&&u<.76)star4(s,x,y,k,u>.12&&u<.5?2:1,u>.2);else u<.55?(s.back(x,y,W),s.rect(x-(n&1),y,2,n&1?1:2,k,1)):s.back(x,y,k)}}});
look('wear:hearteyes',{fx(s,q,t,i,g){if(g<2)return;const n=[0,0,3,5,9][g],b=fr(t*.1),hit=b<.2||(b>.32&&b<.52);if(g>3&&hit)for(let a=0;a<tau;a+=.05){const R=q.r+4+b*8;if((a*20|0)%3)s.back(q.x+cos(a)*R,q.y+sin(a)*R*.92,'#ffb3cd')}for(let k=0;k<n;k++){const u=fr(t*.02+k/n),d=k%2?1:-1,x=q.x+d*(q.r+2+hxx(k)*9)+sin(u*7+k)*2,y=q.y+8-u*34;hrt(s,x,y,u<.6?k%3?'#ff5c93':'#ff8fb8':'#ffb3cd',u<.15||u>.8?0:g>3&&k%4===0&&u<.6?2:1,1)}},crest:'#ff6fa0'});

// ---- hats, the second half. h2…: helpers of my own ----
// h2L lays a mask in four tones [edge, shade, base, light], lit from the top left. h2D joins discs and h2P is a polygon, both in units of the head. h2cut keeps the pixels f says yes to, h2pat paints over a mask.
const h2ceil=Math.ceil,h2L=(g,m,C,a=2,b=2,rim=1.1)=>{const w=g.w,d=g.dist(m),B=m.b;for(let y=B[1];y<=B[3];y++)for(let x=B[0];x<=B[2];x++){const n=y*w+x;if(m[n])g.c[n]=d[n]<=rim?C[0]:a&&!m[n+a+a*w]?C[1]:b&&!m[n-b-b*w]?C[3]:C[2]}return m},
 h2D=(g,h,L,m=g.mask())=>{for(const [x,y,a,b] of L)g.disc(m,h.x+x*h.r,h.y+y*h.r,a*h.r,(b||a)*h.r);return m},
 h2P=(g,h,L,m=g.mask())=>g.poly(m,U(h,L)),
 h2cut=(m,f,w=BW)=>{for(let n=0;n<m.length;n++)if(m[n]&&!f(n%w,n/w|0))m[n]=0;return m},
 h2pat=(g,m,f)=>{const B=m.b;for(let y=B[1];y<=B[3];y++)for(let x=B[0];x<=B[2];x++){const n=y*g.w+x;if(m[n]){const k=f(x,y,g.c[n]);if(k)g.c[n]=k}}return m},
 h2ln=(g,h,L,k,w=1)=>{for(const [x,y] of curve(U(h,L),12))g.rect(x,y,w,w,k)},
 // a pile of puffs [x, y, r]: one outline around all of them, every puff with its own light and shade. C is one set of tones or one for each puff; a fifth tone draws the crease around a puff. h2pf counts in pixels, h2puf in units of the head
 h2pf=(g,L,C,s=1.6,l=1.4,rim=1.1)=>{const w=g.w,u=g.mask();for(const [x,y,a,b] of L)g.disc(u,x,y,a,b||a);const d=g.dist(u);L.forEach(([x,y,A,B=A],i)=>{const c=typeof C[0]==='string'?C:C[i],S=s<1?max(1,A*s):s,Q=l<1?max(1,A*l):l,X=x+g.mx,Y=y+g.my,o=(p,q)=>((p+.5-X)/A)**2+((q+.5-Y)/B)**2>1;for(let q=max(0,floor(Y-B));q<=Y+B&&q<g.h;q++)for(let p=max(0,floor(X-A));p<=X+A&&p<w;p++)if(!o(p,q)){const n=q*w+p;g.c[n]=d[n]<=rim?c[0]:c[4]&&(o(p-1,q)||o(p+1,q)||o(p,q-1)||o(p,q+1))?c[4]:o(p+S,q+S)?c[1]:o(p-Q,q-Q)?c[3]:c[2]}});return u},
 h2puf=(g,h,L,C,s,l)=>h2pf(g,L.map(([x,y,a,b=a])=>[h.x+x*h.r,h.y+y*h.r,a*h.r,b*h.r]),C,s,l),
 h2lf=(g,x,y,a,L,H,C=['#2f8f5b','#63c983','#a9eba9'])=>{const P=[];for(const s of [-1,1])for(let i=0;i<=7;i++){const t=s<0?i/7:1-i/7,b=H*sin(PI*t**.85);P.push([x+cos(a)*L*t-sin(a)*b*s,y+sin(a)*L*t+cos(a)*b*s])}h2L(g,g.poly(g.mask(),P),[C[0],C[1],C[1],C[2]],1,1);for(let d=1;d<L*.8;d++)g.set(x+cos(a)*d,y+sin(a)*d,C[0])},
 // a sprite on Berry's own sheet; fl turns it around
 h2rows=(g,x,y,rows,pal,fl)=>{const R=rows.split('/'),w=max(...R.map(r=>r.length));x=round(x);y=round(y);R.forEach((r,j)=>{for(let i=0;i<w;i++){const c=pal[r[fl?w-1-i:i]];if(c)g.set(x+i,y+j,c)}})},
 // true while Berry cheers, drinks or is poked: at rest the wind sways a little around -2.6, in a move it stands still or blows from elsewhere
 h2go=h=>h.wind!==-1.57&&(h.wind===-2.6||abs(h.wind+2.6)>.085),
 // tall hats don't grow with the very big heads, they only move up with them
 h2cap=(h,m)=>h.r>m?{...h,r:m,y:h.y-(h.r-m)*.9}:h,
 // a small ribbon bow with tails that flutter: C [edge, ribbon, light]
 h2bow=(g,x,y,C,w=0,n=4,sm=0)=>{x=round(x);y=round(y);for(const k of [-1,1])for(let i=0;i<n;i++){const X=x+k*(1+i*.5)+(i>1?w:0);g.rect(X,y+2+i,2,1,C[1]);g.set(k<0?X-1:X+2,y+2+i,C[0]);if(i>n-2)g.rect(X,y+3+i,2,1,C[0])}sm?rowsG(g,x-3,y-1,'.kk.kk./khpkphk/kppkppk/.kk.kk.',{k:C[0],p:C[1],h:C[2]}):rowsG(g,x-5,y-2,'.kkk...kkk./khhpk.kphhk/kppppkppppk/.kkkk.kkkk.',{k:C[0],p:C[1],h:C[2]})};
// ---- stages of the legendary hats. A picture as big as the stage is painted once, from far to near, and kept; near pictures go in first
const H2C=new Map(),h2pic=(s,id,f)=>{let L=H2C.get(id);if(!L){const g=new G(136,72,40,8);f(g);L=[];g.c.forEach((k,n)=>{if(k)L.push(n,k)});H2C.set(id,L)}const b=s.b;for(let i=0;i<L.length;i+=2){const n=L[i],r=b[n/136|0],x=n%136,k=r[x];if(!k)r[x]=L[i+1];else if(k==='shadow')r[x]=mix(L[i+1],'#b03a72',.26)}},
 h2B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],
 // flat bands that melt into each other: v from 0 to 1 over the colours C
 h2band=(x,y,C,v,k=.5)=>{v=cl(v)*(C.length-1);const i=min(C.length-2,floor(v)),f=(v-i-.5)/k+.5;return C[i+(f>(h2B[(y&3)*4+(x&3)]+.5)/16?1:0)]},
 h2fill=(g,f)=>{for(let y=-8;y<64;y++)for(let x=-40;x<96;x++){const k=f(x,y);if(k)g.set(x,y,k)}},
 // plump clouds out of balls [x, y, r]: the front ones have a bright rim, the whole heap a soft outline on top. C [outline, shade, body, light]. Below cut nothing is drawn; without it everything under the heap is filled
 h2cl=(g,L,C,cut)=>{const w=g.w,I=new Int16Array(w*g.h),fl=cut===undefined;L.forEach(([X,Y,r,q=r],i)=>{X+=g.mx;Y+=g.my;for(let y=max(0,floor(Y-q));y<=Y+q&&y<g.h;y++){const e=1-((y+.5-Y)/q)**2;if(e<=0)continue;const u=r*Math.sqrt(e);for(let x=max(0,h2ceil(X-u-.5));x+.5<=X+u&&x<w;x++)I[y*w+x]=i+1}});
  for(let y=0;y<g.h;y++)for(let x=0;x<w;x++){const n=y*w+x,i=I[n];if(!i){if(fl&&y>L[0][1]+L[0][2]*.5+g.my)g.c[n]=C[1];continue}if(!fl&&y>cut+g.my)continue;const [X,Y,r,q=r]=L[i-1],u=y?I[n-w]:i,e=(x+.5-X-g.mx)/r*.5+(y+.5-Y-g.my)/q*.86;g.c[n]=!u||(x&&!I[n-1])||(x<w-1&&!I[n+1])?C[0]:u!==i&&y<Y+g.my||e<-.5?C[3]:e>.22?C[1]:C[2]}},
 h2sea=(g,y,C,z,n)=>{const R=rng(n),L=[];for(let x=-48;x<108;x+=z*1.45)L.push([x+R()*z*.4,y+z*.7+R()*z*.4,z*(.85+R()*.4),z*(.8+R()*.3)]);const o=L.filter((_,i)=>i%2),e=L.filter((_,i)=>!(i%2));h2cl(g,[...o,...e],C)},
 // the last forms bring a round glow of their own; it makes room for the stage of a hat
 h2glo=new Set(['#fff3cf','#ffe6ee','#ffeaf2','#e6e9ff','#dfe0ff','#e9e6ff']),h2clr=(s,q)=>{if(q.x===28&&q.y===30)for(let y=8;y<64;y++){const r=s.b[y];for(let x=40;x<96;x++)if(h2glo.has(r[x]))r[x]=null}},
 h2face=(q,x,y,k=1)=>((x-q.x-1.5)/(q.r*k))**2+((y-q.y-2)/(q.r*.86*k))**2<1; // where Berry's face is: nothing may pass in front of it
// small pictures around their own middle, painted once and kept; h2at puts one on the stage, behind what is there (b) or in front
const h2spr=(id,w,h,f)=>{let L=H2C.get(id);if(!L){const a=w>>1,b=h>>1,g=new G(w,h,a,b);f(g);L=[];g.c.forEach((k,n)=>{if(k)L.push(n%w-a,(n/w|0)-b,k)});H2C.set(id,L)}return L},
 h2at=(s,L,x,y,b=1,fl=0)=>{x=round(x);y=round(y);for(let i=0;i<L.length;i+=3){const u=x+(fl?-1-L[i]:L[i]),v=y+L[i+1];b?s.back(u,v,L[i+2]):s.set(u,v,L[i+2])}};
// a cherry blossom: C [edge, petals, crease between them, light]
const h2sak=(g,x,y,r,rot=0,C=['#d2558a','#ffc0d8','#f07fab','#ffe3ee'])=>{const m=g.mask(),n=g.mask();for(let i=0;i<5;i++){const a=rot-PI/2+i*tau/5;g.disc(m,x+cos(a)*r*.58,y+sin(a)*r*.58,r*.5);if(r>3.4)g.disc(n,x+cos(a)*r*.62-.4,y+sin(a)*r*.62-.4,r*.2)}g.lay(m,C[0],C[1],r>2.2?1.05:.9);g.fill(n,C[3]);for(let i=0;i<5;i++){const a=rot-PI/2+(i+.5)*tau/5;for(let d=.24;d<.6;d+=.12)g.set(x+cos(a)*r*d,y+sin(a)*r*d,C[2])}g.fill(g.disc(g.mask(),x,y,r*.3),C[2]);if(r>3.4){g.rect(x-1,y-1,2,2,'#ffd257');g.set(x-1,y-1,'#fff3b8')}else g.set(x,y,'#ffd257')};
Object.assign(WEAR,{
 // a baker's hat that rises like dough
 baker(g,h){const q=h.ph*.5,u=i=>.045*sin(q+i*1.6),C=['#bd7ba3','#ecd0e2','#fff6fb',W],R=min(h.r,11);h={...h,r:R};
  h2puf(g,h,[[0,-1,.74,.5],[-.8,-1.38,.48+u(0)],[.82,-1.38,.47+u(1)],[.4,-1.76+u(2),.52+u(2)],[-.34,-1.8+u(3),.54+u(3)],[.02,-1.3,.5]],C);
  for(const [x,l] of [[-.5,.3],[-.16,.42],[.2,.42],[.54,.3]])for(let d=0;d<l*R;d++)g.set(h.x+(x+x*.3*d/R)*R,h.y-.9*R-d,C[1]);
  const m=h2L(g,h2P(g,h,[[-.88,-.42],[-.92,-.9],[.92,-.9],[.88,-.42]]),['#c9487f','#f0649a','#ff8fb8','#ffc4d9'],1,1);h2pat(g,m,(x,y,k)=>k==='#c9487f'?0:(x+(y>>1<<1))%4<2&&k==='#ff8fb8'?'#ffaecb':0);
  rowsG(g,h.x-4,h.y-R*1.12,'..wwwww../.wdgdgdw./wdgggggdw/wrrlrrrrw/wrrrrlrrw/.wrlrrrw./..wrrrw../...wrw.../....w....',{w:W,g:'#63c983',d:'#2f8f5b',r:'#ff4d6d',l:'#fff0b0'})},
 // a peach with a leaf that waves
 peachhat(g,h){const w=sin(h.ph*.5)*.05,R=h.r,C=['#d2606c','#ff9a86','#ffb996','#ffdcb8'];
  h2L(g,h2P(g,h,blob([[-.04,-1.76],[.34,-1.94],[.82,-1.76],[1.08,-1.26],[.96,-.74],[.5,-.4],[-.08,-.34],[-.6,-.42],[-1,-.76],[-1.08,-1.28],[-.82,-1.76],[-.38,-1.92]].map(([x,y])=>[x+w*(-y-.4),y]))),C,2,3);
  h2pat(g,h2D(g,h,[[.56+w,-.92,.42,.38]]),(x,y,k)=>k===C[2]||k===C[1]?k===C[2]?'#ff9d9c':'#ff8490':0);
  h2ln(g,h,[[-.04+w,-1.74],[-.26+w,-1.46],[-.34+w,-1.08],[-.22+w,-.66]],'#e8787a');h2ln(g,h,[[-.18+w,-1.5],[-.22+w,-1.1]],'#ffdcb8');
  g.rect(h.x+(-.66+w)*R,h.y-1.52*R,3,1,W);g.rect(h.x+(-.8+w)*R,h.y-1.4*R,1,2,W);
  h2ln(g,h,[[-.02+w,-1.76],[.02+w,-1.98],[.14+w,-2.14]],'#a8683c',2);
  h2lf(g,h.x+(-.02+w)*R,h.y-1.84*R,PI+.42-w*5,R*.86,R*.24);h2lf(g,h.x+(.08+w)*R,h.y-1.86*R,-.3+w*5,R*1.14,R*.32)},
 // a duckling around the face
 duckhood(g,h){const R=h.r,C=['#d38c22','#f8c84c','#ffe07a','#fff4b8'],op=h.ph%8>6,bl=h.ph%6.2>5.6,s=sin(h.ph*.6)*.09;
  for(const k of [-1,1]){const f=op?sin(h.ph*4)*.2:0;h2L(g,h2P(g,h,blob([[k*1.02,-.04],[k*1.46,.04-f],[k*1.84,.42-f*2],[k*1.52,.82],[k*1.04,.76]])),C,1,1)}
  const f=g.disc(g.mask(),h.fx,h.fy+.2,R*(R<8.6?.84:.76),R*.68),m=h2P(g,h,blob([[-.26,-1.4],[-.4+s,-1.78],[-.14+s,-1.74],[.04+s*1.6,-2.14],[.2+s,-1.74],[.48+s,-1.8],[.34,-1.4]]));
  const fc=g.get(h.fx,h.ey-2);h2pat(g,f,(x,y,k)=>k!==K&&k!=='#f0245e'&&((x+.5-h.fx)/(R*.65))**2+((y+.5-h.fy)/(R*.53))**2>1?fc:0);h2L(g,h2cut(h2D(g,h,[[.02,-.38,1.18,1.24],[.02,.06,1.2,1.08]],m),(x,y)=>!f[y*BW+x]),C);
  for(const x of [-.46,.6]){const X=round(h.x+x*R),Y=round(h.y-1.16*R);if(R<7){g.rect(X,Y,1,2,K);continue}bl?g.rect(X-1,Y+1,4,1,K):(g.rect(X,Y,2,3,K),g.set(X,Y,W));g.rect(X+(x<0?-2:2),Y+3,2,1,'#ffab8a')}
  R<7?rowsG(g,h.x-1.4,h.y-1.06*R,'.kk./klak/.kk.',{k:'#d9682a',l:'#ffd79a',a:'#ffa94f'}):rowsG(g,h.x+.14*R-3.6,h.y-1.02*R,op?'..kkkk../.kllaak./kaaaaaak/krrrrrrk/.kppppk./..kkkk..':'..kkkk../.kllaak./klaaaabk/.kmmmmk./..kkkk..',{k:'#d9682a',l:'#ffd79a',a:'#ffa94f',b:'#ff9238',m:'#ff9238',r:'#c9485a',p:'#ff8fa0'})},
 // a knitted hat with flaps and long braids
 nordic(g,h){const R=h.r,b=round(h.y-R*.42),B=['#4f86cc','#86b9f0','#a5d0fb','#d3ebff'],P=['#c9487f','#ff86b0','#ff9cc4','#ffd3e2'];
  for(const k of [-1,1]){const y0=round(h.y+R*.3),n=round(R*.44),x=i=>round(h.x+k*R*1.1+sin(h.ph*.5-i*.5)*i*i*.1);
   for(let i=0;i<n;i++)rowsG(g,x(i)-2,y0+i*3,i%2?'kwkpk/kwwpk/.kwk.':'kpkwk/kppwk/.kpk.',{k:'#d2608e',p:'#ffa3c6',w:W});
   const X=x(n),Y=y0+n*3;h2puf(g,h,[[(X-1-h.x)/R,(Y+1.6-h.y)/R,.2,.24],[(X+2-h.x)/R,(Y+1.6-h.y)/R,.2,.24],[(X+.5-h.x)/R,(Y+3-h.y)/R,.24]],B,1,1);
   {const o=k>0?R<8.6?.24:.1:0;h2L(g,h2P(g,h,[[k*(.72+o),-.5],[k*(1.2+o),-.5],[k*(1.28+o),-.06],[k*(1.2+o),.34],[k*(1.02+o),.42],[k*(.82+o),.06]]),B,1,1)}}
  const m=h2cut(h2D(g,h,[[0,-.44,1.14,1.2]]),(x,y)=>y<b);h2L(g,m,B);
  const cx=round(h.x),cy=round(h.y-1.12*R),S=['x..x..x','.x.x.x.','..xxx..','xxx.xxx','..xxx..','.x.x.x.','x..x..x'];h2pat(g,m,(x,y,k)=>{if(k===B[0])return 0;const X=((x-cx+3)%11+11)%11,Y=y-cy+3,o=S[Y]&&S[Y][X]==='x';return o?W:0});
  const t=h2P(g,h,[[-1.22,-.34],[-1.2,-.8],[1.2,-.8],[1.22,-.34]]);g.lay(t,P[0],'#fff6fa',1);h2pat(g,t,(x,y,k)=>k===P[0]?0:[(x)%4===0,(x)%4===1||x%4===3,x%4===2][(y-b+4+3)%3]?P[2]:0);
  h2puf(g,h,[[-.14,-1.74,.26],[.16,-1.76,.26],[0,-1.94,.28],[0,-1.66,.24]],[P[0],'#ffb0cd','#ffe3ee',W],1,1)},
 // hair made of cotton candy
 curls(g,h){const R=h.r,T=[['#d65a9b','#ff93c2','#ffb2d4','#ffe0ee','#ee7db2'],['#a868d2','#d6a8f6','#e6cbff','#f8eeff','#c08ae8'],['#5f8cdc','#96bdfb','#b8d8ff','#e8f5ff','#7ba6ee']],w=i=>sin(h.ph*.5+i*1.3)*.045;
  const L=[[-.98,.98,.32,2],[1.3,.96,.3,2],[-1.24,.52,.42,2],[1.46,.48,.38,2],[-1.3,-.08,.44,1],[1.44,-.1,.4,1],[-1.16,-.64,.42,1],[1.24,-.64,.4,1],[-.78,-1.14,.42,0],[.84,-1.14,.42,0],[.04,-1.4,.5,0],[-.66,-.6,.34,0],[.76,-.62,.3,0],[.08,-.76,.44,0]].map(([x,y,s,t],i)=>[x,y+w(i),s,s,t]);
  h2puf(g,h,L,L.map(l=>T[l[4]]),1.2,1.2);
  for(const [x,y,s,,t] of L)for(let a=-2.4;a<1.9;a+=.25)g.set(h.x+x*R+.4+cos(a)*s*R*.34,h.y+y*R+.4+sin(a)*s*R*.34,T[t][4])},
 // a frilled band of lace
 lacehead(g,h){const R=h.r,C=['#b06a99','#ecd3e5','#fffafd',W,'#dfb4d0'],n=7,L=[],at=(a,q,k=1)=>[cos(a)*q*1.02,sin(a)*q*k];
  for(let a=-2.9;a<-.24;a+=.1)L.push([...at(a,.86),.2]);
  for(const i of [0,6,1,5,2,4,3]){const a=-PI/2+(i-3)*.43;L.push([...at(a,1.24,1.12+.03*sin(h.ph*.7+i)),.36])}h2puf(g,h,L,C,1.2,1);
  for(let i=0;i<n;i++){const a=-PI/2+(i-3)*.43,[x,y]=at(a,1.32,1.12+.03*sin(h.ph*.7+i));g.rect(h.x+x*R-1,h.y+y*R-.5,2,2,'#f07fab')}
  for(let a=-2.86;a<-.28;a+=.03){const [x,y]=arc(h,a,.9);g.rect(x,y-1,1,2,'#ff86b0');g.set(x,y+1,'#d9568c')}
  for(let i=0;i<9;i++){const [x,y]=arc(h,-PI/2+(i-4)*.31,.72);g.set(x,y,'#dfb4d0')}
  for(const k of [-1,1])h2bow(g,h.x+k*(R*1.1+(R<9.2?1.8:0))+(k>0?1.4:0),h.y-R*.5,['#5a2749','#ff6fa6','#ffd3e2'],sin(h.ph*.7+k)*.9,R<9.2?3:4,R<9.2)},
 // one big butterfly that opens and closes its wings
 butterclip(g,h){const R=min(h.r,10.8),f=.67+.33*sin(h.ph*.55),sm=R<9?1.5:0,X=h.x+.68*R+sm,Y=h.y-.98*R-sm-(h.r-R)*1.2,a=.34,T=(P,k,z=1,q=[0,0])=>P.map(([x,y])=>{const u=k*(q[0]+(x-q[0])*z)*f*R,v=(q[1]+(y-q[1])*z)*R;return[X+u*cos(a)-v*sin(a),Y+u*sin(a)+v*cos(a)]}),
   A=blob([[.04,-.06],[.16,-.66],[.6,-1.12],[1.1,-1.06],[1.2,-.56],[.86,-.1],[.34,.06]]),B=blob([[.06,.02],[.5,.04],[.94,.3],[.9,.76],[.54,.92],[.22,.56]]);
  for(const k of [-1,1])for(const [P,q,C] of [[B,[.1,.1],['#8a68d4','#ff94c6','#ffc4dc','#fff3c8']],[A,[.1,-.1],['#8a68d4','#b99cf5','#ffa6d0','#ffe3b8']]]){g.lay(g.poly(g.mask(),T(P,k)),C[0],C[1],1.1);g.fill(g.poly(g.mask(),T(P,k,.68,q)),C[2]);g.fill(g.poly(g.mask(),T(P,k,.36,q)),C[3])}
  for(const k of [-1,1])for(const [x,y] of [[.96,-.92],[1.06,-.62],[.72,-.98],[.76,.68]]){const [[u,v]]=T([[x,y]],k);g.set(u,v,W)}
  for(const k of [-1,1]){const L=curve([[0,-.3],[.12,-.8],[.36,-1.2],[.62,-1.3]].map(([x,y])=>[x*k,y]),8).map(([x,y])=>[X+x*R*cos(a)-y*R*sin(a),Y+x*R*sin(a)+y*R*cos(a)]);for(const [x,y] of L)g.set(x,y,'#7a56b8');const [x,y]=L[L.length-1];g.rect(x-.5,y-.5,2,2,'#ffc94d')}
  const b=[];for(let t=-.34;t<=.5;t+=.06)b.push([X-t*R*sin(a),Y+t*R*cos(a)]);const m=g.mask();for(const [x,y] of b)g.disc(m,x,y,1.5);g.lay(m,'#6b4a9a','#9a78e0',.9)},
 // strawberry milk tea with pearls that bounce
 bobahat(g,h){const R=min(h.r,10.2),go=h2go(h),z=R/9.84,X=h.x+.3,yb=h.y-.6*R,ht=12.2*z,C=['#c9487f','#ff9cc0','#ffc0d6','#ffe3ee'],w=t=>lerp(7,9,t)*z,P=(...L)=>g.poly(g.mask(),L);
  for(let d=0;d<8.4*z;d++){const x=X+1.6+d*.42,y=yb-ht-1*z-d;g.rect(x-2,y,5,1,'#c9487f');g.rect(x-1,y,3,1,(d>>1)%2?W:'#ff6fa6')}
  const dm=h2cut(g.disc(g.mask(),X,yb-ht-1,7.4*z,5.2*z),(x,y)=>y<yb-ht-1);h2pat(g,dm,(x,y,k)=>k?mix(k,'#eef8ff',.6):'#e9f5ff');const dd=g.dist(dm);for(let n=0;n<dm.length;n++)if(dm[n]&&dd[n]<=1.1)g.c[n]='#c9487f';g.rect(X-5*z,yb-ht-3.4*z,1,2,W);g.rect(X-4*z,yb-ht-4.4*z,2,1,W);
  const m=h2L(g,P([X-w(0),yb],[X-w(1),yb-ht],[X+w(1),yb-ht],[X+w(0),yb]),C,2,2),sl=(x,y)=>{const n=floor(y)*BW+floor(x);return m[n]&&g.c[n]!==C[0]};
  h2pat(g,m,(x,y,k)=>k!==C[0]&&y<yb-ht+2.6*z+sin(x*.8+h.ph*.6)*.8?'#fff6fa':0);
  // the pearls
  for(let i=0;i<7;i++){const v=i>3,x=round(X+(v?(i-5)*3.4:(i-1.5)*3.3)*z-1),y=round(yb-(v?4.8:2.6)*z-abs(sin(h.ph*(go?1.3:.62)+i*1.3))*(go?5:v?1.5:.9)*z);for(const [a,b,k] of [[0,0,'#8a5078'],[1,0,'#5e2c50'],[0,1,'#5e2c50'],[1,1,'#4f2445']])if(sl(x+a,y+b))g.set(x+a,y+b,k)}
  for(const k of [-1,1]){g.rect(X+k*3.4*z-(k>0?1:0),yb-10.4*z,1,2,K);g.rect(X+k*5.2*z-1,yb-8.6*z,2,1,'#ff6fa6')}g.rect(X-1,yb-8.6*z,2,1,K);
  g.rect(X-w(.8)+1.6,yb-ht*.86,1,4*z,W);h2L(g,P([X-9.8*z,yb-ht+1],[X-9.8*z,yb-ht-1.6],[X+9.8*z,yb-ht-1.6],[X+9.8*z,yb-ht+1]),['#c9487f','#ff8fb8','#ffd3e2',W],0,1)},
 // a carousel that goes round; in a move all its lights are on
 carousel(g,h){const R=min(h.r,10.2),go=h2go(h),z=R/9.84,q=-h.ph*(go?.42:.2),X=h.x+.3,Y=h.y-.54*R,H=['.....ma../....maaka/....maaaa/m..aaaa../m.aassaa./m.aaaaaa./..aa..aa./.bb....bb','.....ma../....maaka/....maaaa/m..aaaa../m.aassaa./m.aaaaaa./...aaaa../...bb.bb.'],E=(x,y,a,b)=>g.disc(g.mask(),X+x*z,Y+y*z,a*z,b*z);
  h2L(g,E(0,1.4,13,3),['#c9487f','#f0649a','#ff8fb8','#ffc4d9'],1,0);h2L(g,E(0,0,13,2.8),['#c9487f','#ffd9c0','#fff0dc',W],1,1);
  const wall=g.poly(g.mask(),[[X-9.6*z,Y-9.6*z],[X+9.6*z,Y-9.6*z],[X+9.6*z,Y-.4*z],[X+6*z,Y+1*z],[X-6*z,Y+1*z],[X-9.6*z,Y-.4*z]]);h2pat(g,wall,(x,y)=>(x-floor(X)+42)%5===0?'#cbb0ff':'#efe6ff');
  const hs=[0,1,2].map(i=>{const a=q+i*tau/3;return{x:cos(a)*8.6,z:sin(a),i}}).sort((a,b)=>a.z-b.z),dr=o=>{const bk=o.z<0,c=[['#ff86b0','#fff0b0','#ffd257','#c9487f'],['#8a7cf0','#ffd3e2','#ff9cc4','#5f4fc8'],['#4fa8ec',W,'#ffd257','#2f78c0']][o.i],f=v=>bk?mix(v,'#efe6ff',.5):v,x=X+o.x*z,y=Y-4.4*z+o.z*1.5+sin(h.ph*.55+o.i*2.1)*1.3;for(let v=Y-10*z;v<Y+o.z*1.6;v++)g.set(x,v,bk?'#ecc983':'#f2b93a');h2rows(g,x-4,y-4,H[(floor(h.ph*.5)+o.i)%2],{a:f(c[0]),m:f(c[1]),s:f(c[2]),b:f(c[3]),k:bk?f(K):K},bk)};
  hs.filter(o=>o.z<0).forEach(dr);g.rect(X-1,Y-9.6*z,3,10*z,'#e0982a');g.rect(X-1,Y-9.6*z,1,10*z,'#ffe9a6');hs.filter(o=>o.z>=0).forEach(dr);
  for(const k of [-1,1])for(let v=-10;v<1;v++)g.set(X+k*11.4*z-(k>0?1:0),Y+v*z,'#ffd257');
  const m=h2P({w:g.w,poly:g.poly.bind(g),mask:g.mask.bind(g)},{x:X,y:Y,r:z},[[-13.6,-10],[-7,-13.6],[0,-17.4],[7,-13.6],[13.6,-10]]);h2L(g,m,['#c9487f','#ff8fb8','#ff8fb8','#ffb3d0'],0,0);h2pat(g,m,(x,y,k)=>k==='#c9487f'?0:floor((x+.5-X)/((y+1-Y+17.4*z)*.44+.6)+50.5)%2?'#fff8fb':0);
  for(let i=0;i<8;i++){const x=(i-3.5)*3.5;h2L(g,E(x,-9.6,2.2,2.1),i%2?['#c9487f','#ff8fb8','#ff8fb8','#ffc4d9']:['#c9487f','#fff8fb','#fff8fb',W],0,1);const on=go||(floor(h.ph*.6)+i)%4===0;g.rect(X+x*z-.5,Y-9.8*z,2,2,on?'#fff6b0':'#ffc94d');if(go)g.set(X+x*z-.5,Y-9.8*z,W)}
  for(let i=-3;i<=3;i++){const on=go||(floor(h.ph*.6)+i+4)%3===0;g.rect(X+i*3.3*z,Y+(3.2-i*i*.12)*z,1,1,on?'#fff6b0':'#ffc94d')}
  g.rect(X,Y-20.4*z,1,4*z,'#d9922e');for(let i=0;i<5;i++)g.rect(X+1+i,Y-20.4*z+(sin(h.ph-i*.8)>.2?1:0),1,i<3?3:2,'#a98af0')},
 // a rainbow between two clouds, with charms that swing under them
 rainbowpuff(g,h){h=h2cap(h,10.4);const R=h.r,w=sin(h.ph*.45)*.05,y0=-1.12+w,C=['#e0709f','#ff8fb8','#ffb98f','#ffe58a','#a5e8c4','#a5d8ff','#b79cf2'];
  for(const [x0,l,n] of [[-1.4,.62,0],[-1.04,1.02,1],[1.26,1.0,1],[1.64,.62,0]]){const x=h.wind===-1.57?x0*1.3:x0;const e=sin(h.ph*.6+x*3)*.1;for(let d=0;d<l*R;d++)g.set(h.x+(x+e*d/R)*R,h.y+(y0+.1)*R+d,'#b79cf2');const X=round(h.x+(x+e*l)*R),Y=round(h.y+(y0+.1+l)*R);n?rowsG(g,X-3,Y-1,'...o.../..oyo../ooyyyoo/oylyyyo/.oyyyo./oyyoyyo/.oo.oo.',{o:'#d9922e',y:'#ffd257',l:'#fff6cf'}):rowsG(g,X-2,Y-1,'.o.o./oloao/oaaao/.oao./..o..',{o:'#c9487f',a:'#ff7fab',l:'#ffe3ee'})}
  const rr=1.3*R;for(let j=-h2ceil(rr);j<=0;j++)for(let i=-h2ceil(rr);i<=rr+1;i++){const d=Math.hypot(i,j),k=floor((rr-d)/(R*.112));if(k>=0&&k<7)g.set(h.x+.5+i,h.y+y0*R+j,C[k])}
  for(const k of [-1,1]){const x=k*1.06;h2puf(g,h,[[x-.4,y0+.08,.27],[x+.4,y0+.08,.27],[x-.1,y0-.12,.38],[x+.14,y0+.12,.32]],['#8f9fe6','#d6e0fb','#f8fbff',W],1,1);const X=round(h.x+x*R),Y=round(h.y+y0*R);g.set(X-2,Y,K);g.set(X+1,Y,K);g.rect(X-1,Y+1,2,1,'#e0709f');g.set(X-3,Y+1,'#ffb3cd');g.set(X+2,Y+1,'#ffb3cd')}
  for(let i=0;i<3;i++){const a=PI+fr(h.ph*.03+i/3)*PI,z=fr(h.ph*.3+i*.4);star4(g,h.x+.5+cos(a)*rr*.86,h.y+y0*R+sin(a)*rr*.86,z<.5?W:'#fff3b8',z<.5?2:1)}},
 // a jellyfish that sways
 jellyhat(g,h){const R=h.r,q=h.ph*.5,b=-.5,C=['#8262d0','#b79bf2','#d6c4ff','#f3ecff'];
  for(const k of [-1,1])for(const [x,l,w,c] of [[1.28,1.6,0,'#a98af0'],[1.02,1.2,1,0]]){const P=[];for(let i=0;i<=6;i++)P.push([h.x+(k*(x+(k>0?.07:0)+(R<9?.12:0))+sin(q-i*.8+x*3+k)*.05*i*(.5+i*.12))*R,h.y+(b+.1+i*l/6)*R,c?1:1.9-i*.18]);c?strand(g,P,c,c,0):strand(g,P,'#d66fb4','#ffc4e4',1)}
  const m=h2cut(h2D(g,h,[[0,b,1.24,1.38+.05*sin(q)]]),(x,y)=>y<h.y+b*R),d=g.dist(m);h2pat(g,m,(x,y,k)=>{const n=y*BW+x,c=d[n]<=1.1?C[0]:!m[n+2+2*BW]||!m[n+3+BW]?C[1]:!m[n-2-2*BW]||!m[n-3-3*BW]?C[3]:C[2];return k&&c!==C[0]?mix(k,c,.86):c});
  // light glows inside, dots shine on the bell
  g.fill(h2D(g,h,[[.02,-.92,.62,.34]]),'#ecdfff');for(const [x,y,s] of [[-.6,-1.02,2],[.06,-1.36,2],[.7,-.98,2],[.06,-.84,1],[-.3,-1.5,0],[.44,-1.5,0],[-.3,-.86,0],[.4,-.84,0],[-.9,-.74,0],[.96,-.7,0]]){const X=round(h.x+x*R),Y=round(h.y+y*R);s?rowsG(g,X-2,Y-2,s>1?'.ppp./plppp/ppppp/ppppp/.ppp.':'...../.pp../plpp./pppp./.pp..',{p:'#ff8ac0',l:'#ffe6f2'}):g.rect(X,Y,1,1,'#ff8ac0')}g.rect(h.x-.86*R,h.y-1.3*R,1,3,W);g.rect(h.x-.72*R,h.y-1.5*R,1,2,W);
  for(let i=0;i<8;i++)h2L(g,h2D(g,h,[[(i-3.5)*.34,b+.02+.05*sin(q+i*.9),.22,.2]]),['#d66fb4','#ffabd9','#ffcbe8',W],0,1)},
 // three chicks in a nest: they peep in turn, and all at once when Berry moves
 birdnest(g,h){const R=h.r,q=h.ph*.42,go=h2go(h);
  [[-.72,['#d38c22','#f8c84c','#ffe07a','#fff4b8']],[.74,['#4f86cc','#86b9f0','#a5d0fb','#d8edff']],[0,['#d2558a','#ff93bd','#ffb0cf','#ffdbe8']]].forEach(([x,C],i)=>{const s=go?1.5+.5*sin(h.ph*2+i*2):max(0,sin(q-i*2.1+.6)),up=s>.35,y=-1.22-.32*s,X=round(h.x+x*R),Y=round(h.y+y*R);
   if(go)for(const k of [-1,1])h2lf(g,X+k*3,Y+1,k>0?-.5+sin(h.ph*3)*.5:PI+.5-sin(h.ph*3)*.5,R*.42,R*.14,[C[0],C[1],C[3]]);
   for(const o of [-1,0,1])g.rect(X+o,Y-R*.44-(o?0:1.4),1,2,C[0]);h2L(g,h2D(g,h,[[x,y,.43,.45]]),C,1,1);g.set(X-2,Y-1,K);g.set(X+2,Y-1,K);
   up?rowsG(g,X-1,Y-1,'.o./ooo/rrr/.o.',{o:'#ff9d3c',r:'#d9485a'}):rowsG(g,X-1,Y,'ooo/.o.',{o:'#ff9238'});g.set(X-3,Y,'#ff9f9f');g.set(X+3,Y,'#ff9f9f')});
  const m=h2cut(h2D(g,h,[[0,-.98,1.24,.64]]),(x,y)=>y>h.y-1.02*R);h2L(g,m,['#8a5330','#b57a48','#d19a62','#ebc08c'],2,1);const R0=rng(5);for(let i=0;i<16;i++){const x=(R0()-.5)*2,y=-.94+R0()*.44,l=.3+R0()*.3,t=(R0()-.5)*.24,k=i%3===0?'#8a5330':i%3===1?'#ebc08c':'#b57a48';for(let d=0;d<l*R;d++){const X=h.x+(x-l/2)*R+d,Y=h.y+(y+t*(d/R/l-.5)+.12*(1-x*x))*R;if(m[floor(Y)*BW+floor(X)])g.set(X,Y,k)}}
  for(const [x,y,a,l] of [[-1.14,-.98,-2.7,.4],[1.16,-.96,-.5,.42],[1.06,-.7,.2,.36],[-1.04,-.68,3,.34]])for(let d=0;d<l*R;d++)g.set(h.x+x*R+cos(a)*d,h.y+y*R+sin(a)*d,'#a8683c');
  h2lf(g,h.x+.8*R,h.y-.62*R,.5,R*.5,R*.16);blm(g,h.x+.68*R,h.y-.66*R,R*.3,'#ffd3e2','#e0608f')},
 // a music box with a dancer
 musicbox(g,h){const R=min(h.r,10.2),z=R/9.84,X=round(h.x),Y=round(h.y-.98*R),P=(L,C,a,b)=>h2L(g,g.poly(g.mask(),L.map(([x,y])=>[X+.5+x*z,Y+y*z])),C,a,b),S=['#c9487f','#f0649a','#ff8fb8','#ffc4d9'],f=floor(h.ph*.5)%4;
  P([[-8.6,0],[-9.4,-9],[-7.6,-13],[-3,-15],[3,-15],[7.6,-13],[9.4,-9],[8.6,0]],S,1,1);const m=P([[-6.4,0],[-7,-8.6],[-5.6,-11.4],[-2.4,-12.8],[2.4,-12.8],[5.6,-11.4],[7,-8.6],[6.4,0]],['#d9922e','#a9d3f7','#c3e2fb','#c3e2fb'],0,0);h2pat(g,m,(x,y,k)=>k==='#d9922e'?0:(x+y)%12<3?'#eaf6ff':0);
  h2rows(g,X-4,Y-12,['...s.s.../..s.h.s../.s.hhh.s./.s.sss.s./..sppps../...ppp.../.ttttttt./ttuutuutt/.ttuuutt./....l..../....l..../....z....','......s../...h..s../..hhh.s../..sss.s../.sppps.../s.ppp..../.tttttt../ttuuuttt./.ttuutll./...l..ll./...l....z/...z.....','...s.s.../..s.h.s../.s.hhh.s./.s.hhh.s./..sppps../...ppp.../.ttttttt./ttuutuutt/.ttuuutt./....l..../....l..../....z....','......s../...h..s../..hhh.s../..sss.s../.sppps.../s.ppp..../.tttttt../ttuuuttt./.ttuutll./...l..ll./...l....z/...z.....'][f],{s:'#ffd6bf',h:'#8a5444',p:'#ff5c93',t:W,u:'#ffb9d4',l:'#ffc9b0',z:'#ff5c93'},f===3);
  P([[-10,.6],[-9.4,7.4],[9.4,7.4],[10,.6]],S,1,1);g.rect(X-10*z,Y-.4,21*z,1,'#fff3b8');g.rect(X-10*z,Y+.6,21*z,1,'#ffc94d');g.rect(X-10*z,Y+1.6,21*z,1,'#d9922e');
  for(const k of [-1,1])for(const [a,b] of [[4,3],[5,4],[6,3],[7,4],[5,5],[6,5]])g.set(X+k*a*z,Y+b*z+.6,'#ffe3a0');hrt(g,X+.5,Y+4.4*z,'#fff0b0',1);
  const c=sin(h.ph*.7)*2.4;g.rect(X+9.6*z,Y+3.6*z,3,1,'#d9922e');g.rect(X+12*z,Y+3.6*z+min(0,c),1,abs(c)+1,'#d9922e');g.rect(X+12*z,Y+3.6*z+c-.5,2,2,'#ffd257');
  for(let i=0;i<3;i++){const u=fr(h.ph*.035+i*.34),k=i%2?1:-1,x=X+k*(12.6+u*4)*z+sin(u*8),y=Y-(5+u*12)*z;if(u<.88)rowsG(g,x-1,y-3,i===1?'.kkkk/.k..k/kk.kk/kk.kk':'.kk/.k./.k./kk./kk.',{k:['#c9487f','#8a68d4','#ff5c93'][i]})}},
 // a crown of dark branches full of blossom
 sakuraqueen(g,h){h=h2cap(h,10.4);const R=h.r,q=h.ph*.35,D=['#5a3148','#9a6880'],tw=(P,w)=>{const m=g.mask(),L=curve(U(h,P),8);L.forEach(([x,y],i)=>g.disc(m,x,y,lerp(w,.8,i/L.length)));g.fill(m,D[0]);L.forEach(([x,y],i)=>{if(i<L.length*.8)g.set(x-.6,y-.4,D[1])})},P=['#d63f7c','#ff8fba','#e8588f','#ffc4da'],L=['#e07aa6','#fff4f9','#ffa3c8',W],M=['#dd5f94','#ffc3da','#f58db6','#ffe9f1'],z=i=>1+.07*sin(q+i*1.7);
  for(const [x0,x1,x2,y2] of [[-.9,-1.3,-1.52,-1.42],[.9,1.32,1.56,-1.4],[-.5,-.86,-.92,-1.92],[.54,.9,.98,-1.9],[0,.1,-.02,-2.16]]){const k=x0<0?-1:1;tw([[x0,-.6],[x1,lerp(-.7,y2,.5)],[x2,y2]],1.7);tw([[lerp(x0,x1,.9),lerp(-.6,y2,.5)],[x1-k*.24,lerp(-.6,y2,.78)]],1);const [u,v]=[h.x+(x1-k*.26)*R,h.y+lerp(-.6,y2,.8)*R];g.rect(u-1,v-1,2,2,'#ff5c93');g.set(u-1,v-1,'#ffc4d9')}
  for(const [f,k] of [[0,D[0]],[PI,D[1]]])for(let a=-2.96;a<-.18;a+=.02){const [x,y]=arc(h,a,.98+.05*sin(a*9+f));g.rect(x-.5,y-.5,2,2,k)}
  for(const [x,y,r,o,C] of [[-1.54,-1.5,.29,.3,M],[1.58,-1.48,.29,.1,M],[-.92,-1.98,.31,.2,L],[.98,-1.96,.31,.5,L],[-.02,-2.2,.31,0,P],[-1.12,-.5,.36,.3,M],[1.16,-.48,.36,.4,M],[-.66,-.94,.44,.4,P],[.72,-.92,.44,.2,P],[.03,-1.16,.56,0,L]])h2sak(g,h.x+x*R,h.y+y*R,r*R*z(x*3+y),o,C);
  for(let a=-2.66;a<-.48;a+=.05)g.set(...arc(h,a,.82),'#ffd257');for(let i=0;i<5;i++){const [x,y]=arc(h,-PI/2+(i-2)*.44,.75);g.set(x,y,W)}},
 // shells, coral and pearls from the bottom of the lagoon
 mermaidqueen(g,h){h=h2cap(h,10.8);const R=h.r,q=h.ph*.4,pearl=(x,y,z)=>R<7?z||g.set(x,y,W):rowsG(g,x-1,y-1,z?'.abb/aWWb/bWac/.bcc':'aWb/WWb/bbc',{a:'#fff6fd',W,b:'#dcc3ee',c:'#a47cc0'}),
   fan=(x,y,r,a,C,n=5)=>{const X=h.x+x*R,Y=h.y+y*R,z=r*R,P=[[X-cos(a)*z*.2,Y-sin(a)*z*.2]],w=1.34;for(let i=0;i<=n*4;i++){const b=a-w+i*2*w/(n*4),k=z*(.92+.1*abs(sin(i*PI/4)));P.push([X+cos(b)*k,Y+sin(b)*k])}const m=g.poly(g.mask(),P);h2L(g,m,C,1,1);if(n>4)h2pat(g,m,(u,v,k)=>{if(k===C[0])return 0;const d=Math.hypot(u+.5-X,v+.5-Y)/z;return d<.42?C[1]:d>.78?C[3]:0});for(let i=1;i<n;i++){const b=a-w+i*2*w/n;for(let d=z*.24;d<z*.88;d+=.6)g.set(X+cos(b)*d,Y+sin(b)*d,C[4])}};
  for(const k of [0,1])h2rows(g,h.x+(k?.62:-1.78)*R,h.y-2.24*R,'....kk....../...klak..kk./...kaak.klak/kk.kaak.kaak/klkkaak.kaak/kaakkaakkaak/.kaakaakaak./..kkaaaaaak./....kaaaak../kkk.kaaask../klaakaask.../.kaaaaask.../..kkkaask.../....kaask...',{k:'#cf4a50',a:'#ff9a86',l:'#ffe0d2',s:'#ff7a72'},k);
  fan(0,-.8,1.12,-PI/2,['#c9487f','#ff8fb8','#ffb4ce','#ffd9e6','#f0709f'],6);
  fan(-1.0,-.44,.68,-2.5,['#8a68d4','#b496f5','#cdb6ff','#efe6ff','#a07eea'],3);fan(1.04,-.42,.66,-.64,['#3f9fae','#8fdcdc','#b4eeea','#eafffc','#6cc6cc'],3);
  // a small starfish holds on to the shell
  if(R>7)rowsG(g,h.x+.62*R-5,h.y-1.42*R-4+sin(q)*.4,'.....k...../....klk..../....klk..../kkkkoookkkk/kllooooossk/.kloeoeosk./..kpomopk../..kloooosk./.klookkosk./.kkk...kkk.',{k:'#cf6a2a',l:'#fff0c0',o:'#ffbe5c',s:'#ff9a40',e:K,p:'#ff8f8a',m:'#c9485a'});
  for(const k of [-1,1])for(let i=0;i<4;i++){const x=h.x+k*(1.04+.05*i)*R+sin(q+i*.7)*.35*i+(k>0?.6:0),y=h.y+(-.22+i*.27)*R;i<3?pearl(x,y):rowsG(g,x-2,y-1,'.kkk./kpapk/kpapk/.kkk./..k..',{k:'#c9487f',p:'#ff9cc4',a:'#ffe3ee'})}
  for(let i=0;i<9;i++){const a=-PI/2+(i-4)*.33,[x,y]=arc(h,a,.86);pearl(x,y)}pearl(h.x-.2,h.y-.6*R,1)},
 // a tiara of stars with a veil of night sky
 starveil(g,h){h=h2cap(h,10.4);const R=h.r,q=h.ph*.5,V=['#4a3fb0','#5b4ec8','#7560dc','#9568e6','#bb74e8','#e284dc','#ff94cc','#ffb0d8'],hd=g.disc(g.mask(),h.x,h.y,R+.6),
   at=(u,v)=>{const w=sin(q-u*4.4)*u*.4,a=.46+.4*u,k=lerp(.6,1.36,u**.7),z=.06*u*sin(v*9+q*1.3-u*3);return[h.x+(lerp(-.25,-3.15,u)+.34*u*u+sin(a)*v*k*.55)*R,h.y+(lerp(-.72,.5,u**1.3)+w+cos(a)*v*k+z)*R]},m=g.mask(),L=[];
  for(let u=0;u<=1;u+=.01)for(let v=-1;v<=1;v+=.045){const [x,y]=at(u+(u>.95?.035*cos(v*17):0),v),n=floor(y)*BW+floor(x);if(x<0||y<0||x>=BW||y>=BW||hd[n])continue;m[n]=1;const f=sin(v*6.4+u*2.6+q*.4);L.push([n,V[cl(floor(u*7.2+f*.55+((floor(x)+floor(y))%2)*.4),0,7)],u])}
  m.b=[0,0,BW-1,BW-1];const d=g.dist(m);for(const [n,k,u] of L)g.c[n]=d[n]<=1.1?u>.88?'#ffd257':'#3f3598':d[n]<=2.1&&u>.9?'#fff3c8':k;
  for(let i=0;i<20;i++){const u=.1+hxx(i)*.78,v=(hxx(i+30)-.5)*1.6,[x,y]=at(u,v),n=floor(y)*BW+floor(x);if(!m[n]||d[n]<2.4)continue;const z=sin(h.ph*.6+i*2);z>.5?star4(g,x,y,i%3?W:'#ffe17a',1):g.set(x,y,z>-.4?W:'#ffe9c8')}
  const [b]=cap0(g,h,-.5,1.02,.72,'#4f48b8','#6a5ed2');for(let i=0;i<7;i++)g.set(h.x+(hxx(i+3)-.5)*R*1.5,b-2-hxx(i+13)*R*.45,i%2?W:'#ffe9a6');
  const star=(x,y,r,C=['#d9922e','#ffc94d','#ffdf85','#fff8d8'])=>{const P=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,d=(i%2?.48:1)*r*R;P.push([h.x+x*R+cos(a)*d,h.y+y*R+sin(a)*d])}h2L(g,g.poly(g.mask(),P),C,1,1)};
  for(const [x,y] of [[-1,-1.02],[-.56,-1.36],[0,-1.62],[.58,-1.34],[1.02,-1]])h2ln(g,h,[[x*.84,-.62],[x*.96,(y-.62)/2],[x,y]],'#ffd257');
  h2L(g,h2P(g,h,[[-.98,-.42],[-1.0,-.62],[-.5,-.8],[0,-.88],[.5,-.8],[1.0,-.62],[.98,-.42],[.5,-.58],[0,-.64],[-.5,-.58]]),['#d9922e','#ffc94d','#ffe08a','#fff6cf'],0,1);
  star(-1.04,-1.1,.3);star(1.06,-1.08,.3);star(-.58,-1.5,.38);star(.6,-1.48,.38);star(0,-1.86,.6);
  h2L(g,h2P(g,h,[[0,-.98],[.2,-.72],[0,-.4],[-.2,-.72]]),['#6a5ed2','#a5b4ff','#cfdcff',W],0,1);for(const k of [-1,1])for(const x of [.4,.72])g.rect(h.x+k*x*R-.5,h.y-(.76-x*.14)*R,2,2,W)},
 // a round glass bowl with water, two goldfish and Berry in it
 fishbowl(g,h){const R=h.r,q=h.ph,go=h2go(h),m=h2D(g,h,[[0,.02,1.56,1.46]]),yt=h.y-1.22*R,yw=h.y-.96*R,lv=R<9,ey=[];for(const e of [h.ex,h.X2])for(let y=h.ey-2;y<h.ey+h.h+1;y++)for(let x=e-1;x<=e+h.wE;x++){const k=g.get(x,y);if(k===K||k==='#f0245e'||k===W)ey.push([x,y,k])}h2cut(m,(x,y)=>y>=yt);h.tale||rowsG(g,h.x-(lv?5:6),h.y-R*(lv?.6:.52)-(lv?4.4:5),lv?'.....d...../.dd.dgd.dd./dGgddgddgGd/dgGGgggGGgd/.dgGgGgGgd./dggdgggdggd/.dd.dgd.dd./.....d.....':'......d....../.....dgd...../.dd..dgd..dd./dGgd.dgd.dgGd/dgGGgdgdgGGgd/.dgGGgggGGgd./.dggGgGgGggd./dggdgggggdggd/.dd.dgggd.dd./.....ddd.....',{d:'#2f8f5b',g:'#63c983',G:'#a9eba9'});for(const v of ey)g.set(...v);
  const wy=x=>yw+sin(x*.5+q*.8)*(go?1.8:.7)+(x-h.x)*(go?.12*sin(q*1.6):0),d=g.dist(m),face=(x,y)=>((x+.5-h.fx)/(R*.76))**2+((y+.5-h.fy)/(R*.7))**2<1;
  // pebbles and a water plant stand on the ground of the bowl
  for(const [a,k] of [[.5,'#ff9cc4'],[.8,'#cdb0ff'],[1.1,'#fff0b0'],[1.4,'#a5e8c4'],[1.7,'#ff9cc4'],[2.0,'#a5d8ff'],[2.3,'#cdb0ff'],[2.6,'#ffd3a0']]){const x=h.x+cos(a)*R*1.32,y=h.y+sin(a)*R*1.26;for(let j=0;j<9;j++){const n=floor(y-1+(j/3|0))*BW+floor(x-1+j%3);if(!g.c[n]||hd(n))g.c[n]=j%3+(j/3|0)>2?mix(k,'#8a5aa0',.25):k}}
  function hd(n){return Math.hypot(n%BW+.5-h.x,(n/BW|0)+.5-h.y)>R+.6}
  for(let j=0;j<R*1.1;j++){const x=h.x+R*1.18+sin(q*.4+j*.5)*1.1,y=h.y+R*.8-j,n=floor(y)*BW+floor(x);g.c[n]=j%4<2?'#5cc4a0':'#8fe0bf';if(j%3===0)g.c[n+(j%2?1:-1)]='#8fe0bf'}
  h2pat(g,m,(x,y,k)=>{const n=y*BW+x;if(d[n]<=1.1)return'#79aee6';if(face(x,y))return 0;const w=y>=wy(x);if(y===floor(wy(x)))return'#ffffff';return w?k?mix(k,'#9fd6fb',.24):d[n]<3?'#b9e0fb':'#cdeaff':k?mix(k,W,.12):'#f1f9ff'});
  // the fish swim round: behind the head, then below the chin
  for(let i=0;i<2;i++){const a=q*.13+i*PI+.7,x=h.x+cos(a)*R*1.12,y=h.y+(sin(a)>0?.98:.1)*R*sin(a)+(i?-1:1)+sin(q*.3+i)*.8,bk=sin(a)<0,fl=sin(a)>0,w=(q*.8+i*2)%4<2;h2rows({set:(u,v,c)=>{const n=floor(v)*BW+floor(u);if(!m[n]||d[n]<=1.1||bk&&!hd(n)||v<wy(u)+1||face(u,v))return;g.c[n]=c}},x-5,y-3,w?'....kkk.../tt.koaaok./ttkaaaaKak/.ttoaaaaok/tt.kobbok./....kkk...':'....kkk.../.ttkoaaok./ttkaaaaKak/ttkoaaaaok/.t.kobbok./....kkk...',{k:'#e0662a',o:'#ff8f42',a:'#ffa85c',b:'#ffe3c0',t:'#ffc08a',K},fl)}
  for(let i=0;i<6;i++){const u=fr(q*.03+i*.21),x=h.x+[-1.2,1.24,-1.02,1.1,-1.3,.2][i]*R+sin(q*.5+i),y=h.y+(.9-u*1.8)*R,n=floor(y)*BW+floor(x);if(m[n]&&d[n]>2&&y>wy(x)+1&&!face(x,y))i%2?g.set(x,y,W):rowsG(g,x-1,y-1,'.w/w.',{w:W})}
  for(let a=2.55;a<3.75;a+=.05)g.rect(h.x+cos(a)*R*1.36,h.y+sin(a)*R*1.26,a>2.8&&a<3.5?2:1,1,W);for(let a=.2;a<.5;a+=.06)g.set(h.x+cos(a)*R*1.36,h.y-sin(a)*R*1.2,W);
  h2L(g,g.disc(g.mask(),h.x,yt,R*1.02,R*.2),['#79aee6','#e6f4ff','#e6f4ff',W],0,1)},
 // a jewelled diadem; the feathers stand behind it on the stage
 featherfan(g,h){const R=h.r,G1=['#c98a2b','#f2b93a','#ffd257','#fff3b8'];for(const [x,y,s] of [[-.98,-.72,.2],[.98,-.72,.2],[-.56,-1.04,.26],[.56,-1.04,.26]])h2L(g,h2D(g,h,[[x,y,s]]),['#9a78e0','#cdb0ff','#e3d3ff',W],1,1);
  h2L(g,h2P(g,h,[[-1.06,-.36],[-1.06,-.7],[-.56,-.96],[-.3,-.92],[0,-1.3],[.3,-.92],[.56,-.96],[1.06,-.7],[1.06,-.36],[.5,-.56],[0,-.62],[-.5,-.56]]),G1,1,1);
  hrt(g,h.x+.5,h.y-.98*R,'#ff4f8a',2);for(const x of [-.84,-.6,.6,.84])g.rect(h.x+x*R-.5,h.y-(.8-abs(x)*.26)*R,2,2,W);for(let i=-3;i<=3;i++)g.set(h.x+i*R*.16,h.y-(.52-abs(i)*.02)*R,'#fff6cf');rowsG(g,h.x-1,h.y-.5*R,'kkk/kpk/.k.',{k:'#c98a2b',p:'#ff86b0'})},
 // a teapot that pours into a cup
 teapot(g,h){const R=min(h.r,9.9),z=R/9.84,u=fr(h.ph*.028+.2),on=u<.72,a=on?.42*min(1,u*9,(.72-u)*12):0,bob=sin(h.ph*.4)*.6,X=h.x+.4*z,Y=h.y-1.78*R+bob,T=(x,y)=>[X+(x*cos(a)-y*sin(a))*z,Y+(x*sin(a)+y*cos(a))*z],PP=(L,C,p,q)=>h2L(g,g.poly(g.mask(),L.map(v=>T(...v))),C,p,q),CR=['#c9879a','#f3d9dc','#fffaf4',W],PI2=['#c9487f','#ff8fb8','#ffb0cd','#ffe0ec'];
  {const m=g.mask();for(let e=-1.9;e<1.9;e+=.08){const [x,y]=T(-7-cos(e)*3.8,-.2+sin(e)*3.6);g.disc(m,x,y,1.3)}h2L(g,m,PI2,0,1)}
  PP([[4,2.6],[9,.6],[10.6,-3.4],[13,-3.6],[12.4,-1.4],[10.6,3],[6,5.4]],PI2,1,1);const el=(x,y,p,q)=>{const L=[];for(let e=0;e<tau;e+=.3)L.push([x+cos(e)*p,y+sin(e)*q]);return L};
  PP(el(0,0,7.8,6.2),CR,2,2);PP(el(0,-5.2,4.6,1.8),PI2,0,1);PP([[-3,5.4],[3,5.4],[3.8,7],[-3.8,7]],PI2,0,1);{const [x,y]=T(.4,-8);hrt(g,x,y,'#ff5c93',1)}
  {const [x,y]=T(-.6,.6);for(const [p,q,e] of [[-3.4,1,2.7],[3.2,1.4,.3]]){const [lx,ly]=T(-.6+p*.5,.6+q*.5);h2lf(g,lx,ly,e+a,4.2*z,1.5*z,['#4a9a68','#7fd098','#c2f0c4'])}h2sak(g,x,y,3.3*z,a,['#d2457d','#ff9cc4','#f0649a','#ffd3e2']);for(const [p,q] of [[-5,-2],[4.6,-2.4],[-4.4,3.4],[4,3.6]]){const [dx,dy]=T(p,q);g.set(dx,dy,'#ff9cc4')}}
  const cx=h.x+1.5*R,cy=h.y+.86*R+sin(h.ph*.4+1)*.6,[sx,sy]=T(13,-3);
  if(on&&a>.3)for(let y=sy+1;y<cy-1;y++){const k=(y-sy)/(cy-sy),x=lerp(sx,cx,min(1,k*2.4)**.6);g.rect(x,y,2,1,floor(y-h.ph*2)%4===0?'#ffe3b8':'#f0a063')}
  h2L(g,g.disc(g.mask(),cx+.6,cy+4.6*z,6.4*z,1.7*z),PI2,0,1);h2L(g,g.poly(g.mask(),[[cx-4.6*z,cy-1.4],[cx+5.8*z,cy-1.4],[cx+4*z,cy+4*z],[cx-2.8*z,cy+4*z]]),CR,1,1);g.rect(cx-3.6*z,cy-1.4,8.4*z,1,'#f0a063');hrt(g,cx+1,cy+2*z,'#ff86b0',0);rowsG(g,cx+5*z,cy-.4,'kk./..k/kk.',{k:'#c9879a'});
  for(let i=0;i<4;i++){const v=fr(h.ph*.03+i*.26),x=cx+3+sin(v*7+i)*2.4,y=cy-4-v*15*z;if(x>h.fx+R*.8)hrt(g,x,y,v<.6?'#ff9cc4':'#ffd0e0',v<.35?1:0)}},
 // a crescent and stars on chains
 moontiara(g,h){const R=h.r,q=h.ph*.45,G1=['#c98a2b','#f7c548','#ffe08a','#fffbe0'],SV=['#8f8ac8','#cfcdf0','#eeedff',W];
  const ch=(x,y,l,big,p)=>{const e=sin(q+p)*.14;for(let d=0;d<l;d++)g.set(x+e*d,y+d,d%3===2?W:'#8f8ac8');const u=round(x+e*l),v=round(y+l);big?rowsG(g,u-3,v,'...o.../..oyo../ooyyyoo/oylyyyo/.oyyyo./oyyoyyo/.oo.oo.',{o:'#c98a2b',y:'#ffd257',l:'#fff6cf'}):rowsG(g,u-2,v,'..o../ooyoo/.oyo./.o.o.',{o:'#e0a02e',y:'#ffe08a'})};
  for(const k of [-1,1]){ch(h.x+k*1.02*R+(k>0?1.4:-1),h.y-.42*R,.4*R,0,k);ch(h.x+k*1.34*R+(k>0?1.6:-1.4),h.y-.52*R,.9*R,1,k*2)}
  const m=h2D(g,h,[[0,-1.42,.98,.92]]),c=h2D(g,h,[[.14,-1.82,.8,.8]]);for(let n=0;n<m.length;n++)if(c[n])m[n]=0;h2L(g,m,G1,2,1);
  h2L(g,h2P(g,h,[[-1.12,-.34],[-1.14,-.62],[-.6,-.78],[0,-.92],[.6,-.78],[1.14,-.62],[1.12,-.34],[.56,-.52],[0,-.62],[-.56,-.52]]),SV,1,1);for(const x of [-.86,-.44,.44,.86])g.rect(h.x+x*R-.5,h.y-(.78-abs(x)*.3)*R,2,2,'#a5b4ff');
  h2L(g,h2P(g,h,[[0,-1.02],[.24,-.74],[0,-.42],[-.24,-.74]]),['#7a68d8','#b9a8ff','#dcd3ff',W],0,1);
  ch(h.x+.98*R,h.y-1.86*R,.3*R,0,2);for(let i=0;i<3;i++){const z=fr(h.ph*.12+i*.33);star4(g,h.x+[-.1,.5,.2][i]*R,h.y+[-1.9,-2.1,-1.6][i]*R,z<.5?W:'#fff3b8',z<.3?1:0)}}
});
Object.assign(HIDE,{baker:15,peachhat:9,duckhood:15,nordic:15,curls:15,lacehead:9,butterclip:8,bobahat:9,carousel:9,rainbowpuff:8,jellyhat:15,birdnest:9,musicbox:9,sakuraqueen:15,mermaidqueen:15,starveil:15,fishbowl:15,featherfan:9,teapot:8,moontiara:9});
// ---- what the epic hats do on the stage: something small all the time, something big on a cheer
// a height that falls and bounces: k how long, y0 start, v speed, a pull, y1 ground, b how much of it comes back
const h2hop=(k,y0,v,a,y1,b)=>{let y=y0,u=v;for(;k>0;k-=.25){u+=a*.25;y+=u*.25;if(y>y1){y=y1;u=-abs(u)*b}}return y},
 h2bf=(s,x,y,[k,a,w],big,o,b)=>big?spr(s,x-4,y-3,o?'.kk...kk./kaak.kaak/kawakawak/kaawkwaak/.kkwkwkk./.kwwkwwk./..kk.kk..':'...k.k.../..kakak../..kakak../..kawak../...kkk.../...kwk.../....k....',{k,a,w},b):spr(s,x-2,y-2,o?'aa.aa/aakaa/.wkw./.w.w.':'.a.a./.aka./..k../..w..',{k,a,w},b),
 H2P=['#ff9cc4','#ffd257','#a5d8ff','#cdb0ff','#a5e8c4'],h2st=(s,x,y,k,b=1)=>spr(s,x-3,y-3,'...o.../..oyo../ooyyyoo/oylyyyo/.oyyyo./oyyoyyo/.oo.oo.',{o:mix(k,'#a04a80',.4),y:k,l:W},b);
look('wear:butterclip',{crest:'#b48cff',fx(s,q,t,i){const C=[['#8a68d4','#c0a0ff','#ffd3ec'],['#d2457d','#ff9cc4','#fff0b8'],['#4f8fd8','#a5d4ff',W],['#d9822e','#ffd257','#fff6d0'],['#3f9f7a','#a5e8c4',W]];
  if(i<9||i>20){const a=t*.09;h2bf(s,q.x+19+cos(a)*6,q.y-13+sin(a*2)*5,C[1],0,(t>>1)%3,1);return}
  const n=i-8.2;for(let j=0;j<34;j++){const a=j*2.4+n*.07,d=5+n*(1.5+hxx(j)*2.7),x=q.x+7+cos(a)*d*1.3,y=q.y-10+sin(a)*d*.86-n*.4+sin(n*1.3+j)*1.4,f=j%3===0&&!h2face(q,x,y,1.7);h2bf(s,x,y,C[j%5],j%5<3,(i+j)%3,!f)}}});
look('wear:bobahat',{crest:'#ff8fb8',fx(s,q,t,i){if(i<9||i>20)return;const n=i-8.2;
  for(let j=0;j<28;j++){const k=n-hxx(j+9)*2;if(k<0)continue;const g1=GR+1+(j%5)*3,x=q.x+(hxx(j)-.5)*8.6*k,y=h2hop(k,q.y-20,-4-hxx(j+4)*5,2,g1,.66),f=!h2face(q,x,y,1.55),pal={k:'#4f2445',a:'#7d4269',b:'#5e2c50',w:'#f0c8dc'};y>g1-.6?spr(s,x-3,y-1,'.kkkkk./kwwaabk/.kkkkk.',pal,!f):spr(s,x-2,y-3,'.kkk./kwwak/kwabk/kabbk/.kkk.',pal,!f)}
  for(let j=0;j<26;j++){const k=n*1.1,x=q.x+(hxx(j+40)-.5)*9*k,y=q.y-20+(-5-hxx(j+60)*4)*k+k*k*.8;if(y<GR+8)s.rect(x,y,j%3?2:1,j%3?2:1,j%2?'#ff9cc4':'#ffe3ee',1)}}});
look('wear:birdnest',{crest:'#ffc94d',fx(s,q,t,i){const N=['..kk./..kkk/..k.k/..k../..k../kkk../kkk..','..kkkkk/..kkkkk/..k...k/..k...k/kkk.kkk/kkk.kkk'],K1=['#e8508c','#8a68d4','#3f93d8','#e0982a','#3fa87c'];
  if(i<9||i>20){const u=fr(t*.022),x=q.x+13+u*9+sin(u*9)*2,y=q.y-15-u*11;if(u<.8)spr(s,x-2,y,N[floor(t*.022)%2],{k:K1[floor(t*.022)%5]},1);return}
  for(let j=0;j<30;j++){const n=i-8-(j%3)*2.6;if(n<0)continue;const a=-PI/2+(j%10-4.5)*.5+(j%3)*.2,d=8+n*(2+hxx(j)*1.7),x=q.x+cos(a)*d*1.25,y=q.y-12+sin(a)*d*.86+sin(n+j*2)*1.6;if(h2face(q,x,y,1.4))continue;j%4===2?hrt(s,x,y,j%8<4?'#ff5c93':'#ff9cc4',1,1):spr(s,x-2,y-3,N[j%2],{k:K1[j%5]},1)}}});
look('wear:jellyhat',{crest:'#b48cff',fx(s,q,t,i){for(let j=0;j<4;j++){const u=fr(t*.016+j*.26),x=q.x+[-18,16,-14,20][j]+sin(t*.1+j)*1.6,y=q.y+8-u*34;if(u<.92)spr(s,x-1,y-1,'.w./w.w/.w.',{w:'#a98af0'},1)}
  if(i<9||i>20)return;const n=i-8,C=[['#8a68d4','#cdb6ff','#ff9cc4','#b48cf5'],['#d2609f','#ffb0d8','#fff0b8','#ff8fc4'],['#4f93d8','#b0dcff','#ff9cc4','#7fc0f5'],['#3fa88a','#b0f0da','#fff0b8','#7fdcc0']];
  for(let j=0;j<26;j++){const x=-16+((j*37)%92)+sin(n*.8+j)*2,y=70-hxx(j)*34-n*(2.6+hxx(j+5)*2.4),[k,a,f,b]=C[j%4],o=(i+j)%4<2;if(((x-q.x)/17)**2+((y-q.y+6)/21)**2<1&&j%2)continue;spr(s,x-4,y-4,o?'..kkkkk../.kaaaaak./kwwaaaaak/kwaaaaaak/kfafafafk/.b.b.b.b./.b.b.b.b./..b.b.b../..b...b..':'...kkk.../..kaaak../.kwwaaak./.kwaaaak./.kfafafk./..b.b.b../..b.b.b../...b.b.../...b.b...',{k,a,f,b,w:W},1)}}});
look('wear:carousel',{crest:'#ffc94d',fx(s,q,t,i){if(i<9||i>20)return;const n=i-9,z=min(1,(n+1)/3,(12.5-n)/3);
  for(let y=0,r=0;r<7;r++,y=r*9-3)for(let c=0;c<12;c++){const a=c*tau/12+r*.3+n*.17,o=cos(a);if(o<.1)continue;const x=28+sin(a)*50,R=(1.2+2.4*o)*z;s.disc(x-.4,y-.4,R*.5,mix(H2P[(c+r*2)%5],W,.6),1);s.disc(x,y,R,H2P[(c+r*2)%5],1)}
  for(let j=0;j<7;j++){const a=-PI/2+(j-3)*.52+sin(n*.5)*.16;for(let d=8;d<58*z;d+=.7)for(let w=-d*.05;w<=d*.05;w+=.8)s.back(q.x+cos(a)*d-sin(a)*w,q.y-15+sin(a)*d+cos(a)*w,j%2?'#fff3bf':'#ffe6f2')}}});
look('wear:fishbowl',{crest:'#7fc4f5',fx(s,q,t,i){if(i<9||i>20)return;const n=i-8.6,x0=q.x,y0=q.y-12,u=min(1,n/10.5);
  {const v=cl((n-.4)/9.6),x=x0-18+v*38,y=y0-2-sin(PI*v)*13;spr(s,x-5,y-3,'....kkk.../tt.koaaok./ttkaaaaKak/.ttoaaaaok/tt.kobbok./....kkk...',{k:'#e0662a',o:'#ff8f42',a:'#ffa85c',b:'#ffe3c0',t:'#ffc08a',K})}
  for(let j=0;j<34;j++){const k=n-hxx(j)*1.2;if(k<0)continue;const x=x0+(hxx(j+3)-.5)*8.4*k,y=y0+(-4.4-hxx(j+7)*4)*k+k*k*.72;if(y>GR+8||h2face(q,x,y,1.5))continue;j%3===0?spr(s,x-2,y-3,'..e../.ewe./ewwbe/ewbbe/.eee.',{e:'#5fa3e4',w:W,b:'#a9d8fb'}):s.rect(x,y,2,j%2?3:2,j%2?'#8cc8f7':'#c9e8ff')}
  const H=17*sin(PI*min(1,u*1.05));for(const [k,c] of [[.5,'#eaf7ff'],[.8,'#b9e0fb'],[1,'#79b6ee']])for(let j=-6;j<=6;j++){const L=(H-abs(j)*1.1+(j%2?3:0))*(k<.6?.8:1);for(let d=-1;d<L;d++){const w=(2.6-1.8*d/max(1,L))*k;s.rect(x0+j*1.75+j*d*.075*2-w/2,y0-d,max(1,w),1,c,1)}}
  for(let r=0;r<2;r++){const R=n*3.4-r*9;if(R>3)for(let a=0;a<tau;a+=.05)s.back(x0+cos(a)*R,GR+4+sin(a)*R*.22,r?'#c9e8ff':'#8cc8f7')}}});
look('wear:featherfan',{crest:'#ffb3d1',r:62,fx(s,q,t,i,g,r){const o=min(1,r*1.9),sp=(.205+.17*o)+.008*sin(t*.12),C=[['#d2609f','#ffb3d6','#ffe0ee'],['#8a68d4','#cdb0ff','#ece0ff'],['#3fa88a','#a5e8cf','#e0fbf1'],['#4f93d8','#a5d4ff','#e0f1ff'],['#d9922e','#ffe08a','#fff6d0']];
  for(let j=0;j<9;j++){const m=(j%2?1:-1)*((j+1)>>1),a=-PI/2-.06+m*sp+sin(t*.1+m)*.015,L=min(25,10+q.r*1.5)-abs(m)*.5,zz=L/25,c=C[(m+10)%5],ca=cos(a),sa=sin(a),P=(d,w)=>[q.x+ca*d-sa*w,q.y+1+sa*d+ca*w];
   const [hx,hy]=P(L-4.6,0);hrt(s,hx+.5,hy+.5,'#ff4f8a',1,1);s.disc(hx,hy,3.4,'#fff3c0',1);
   for(let d=6;d<L;d+=.5){const e=d/L,w=zz*(e>.8?4.9*Math.sqrt(max(0,1-((e-.8)/.2)**2)):.8+4.1*(e/.8)**1.5);for(let v=-w-1;v<=w+1;v+=.5){const [x,y]=P(d,v),z=abs(v)>w;s.back(x,y,z?c[0]:abs(v)<.5&&e<.7?W:(d+abs(v)*1.3)%4<1?c[2]:c[1])}}for(let v=-3;v<=3;v+=.5)s.back(...P(L+.4,v),c[0])}
  if(r>.3)for(let j=0;j<16;j++){const a=-PI/2+(hxx(j)-.5)*3.2,d=16+hxx(j+8)*18;if((t+j*3)%7<4)star4(s,q.x+cos(a)*d,q.y+sin(a)*d,j%2?'#ffd257':'#ff9cc4',(t+j)%3?1:2)}else if(t%12<6)star4(s,q.x+[-6,8,1][(t/12|0)%3],q.y-[22,20,25][(t/12|0)%3],'#ffd257',1)}});
look('wear:teapot',{crest:'#ff9cc4',r:62,fx(s,q,t,i){if(i<9||i>20)return;const n=i-9,z=min(1,(n+1)/3),C=[['#c9487f','#ff9cc4','#ffdbe8'],['#8a68d4','#cdb0ff','#f0e6ff'],['#3fa88a','#a5e8cf','#e6fcf4']];
  for(let j=0;j<6;j++){const a=j*tau/6+n*.36+.4,x=q.x+cos(a)*25*z*1.1,y=q.y+2+sin(a)*19*z,f=sin(a)>-.1&&!h2face(q,x,y,1.8);if(j%2){const k=(j>>1);spr(s,x-4,y-4,['.eeeeee./eaaaaaae/ewwwwwwe/ebbbbbbe/.eeeeee.','..ee.ee../.eaaeaae./.eawaaae./..eaaae../...eae.../....e....','....rr.../..wwwww../.wwwwwww./.papapap./.aaaaaaa./..eeeee..'][k],[{e:'#b0508a',a:'#ffb3d1',w:W,b:'#ff9cc4'},{e:'#a8683c',a:'#e8b98a',w:'#fff0d8'},{r:'#ff4d6d',w:'#fff6fa',p:'#ff9cc4',a:'#ffdfae',e:'#cdb0ff'}][k],!f)}
   else{const c=C[j>>1];spr(s,x-6,y-4,'.kkkkkkkk.../kttttttttkk./kwaaaaaakak./kwawwwwakak./.kaaaaaak.../..kkkkkk..../kkaaaaaakk../.kkkkkkkk...',{k:c[0],a:c[1],w:c[2],t:'#f0a063'},!f);for(let e=0;e<3;e++)s.back(x-2+e*2+sin(n+e)*.8,y-6-((n+e)%3),'#ffb3cd')}}
  for(let j=0;j<16;j++){const a=j*2.4,d=8+n*(2+hxx(j)*1.8);j%2?hrt(s,q.x+cos(a)*d,q.y+sin(a)*d*.8,j%4<2?'#ff8fbb':'#ffc4d9',n<8?1:0,1):star4(s,q.x+cos(a)*d,q.y+sin(a)*d*.8,'#ffd257',1,1)}}});
look('wear:moontiara',{crest:'#c9b8ff',r:62,fx(s,q,t,i){const x0=q.x,y0=q.y-14;if(i<9||i>20){for(let j=0;j<5;j++){const z=sin(t*.14+j*1.9);if(z>.2)star4(s,q.x+[-20,19,-13,25,10][j],q.y+[-20,-16,-26,-2,-25][j],j%2?'#ffd257':'#b8a2ff',z>.75?2:1,1)}return}
  const n=i-8.4,L=min(66,n*11),z=i>17?(21-i)/4:1;
  for(let j=0;j<20;j++){const a=j*2.4+.3,d=9+n*(2.2+hxx(j)*2.3),x=x0+cos(a)*d*1.2,y=y0+8+sin(a)*d*.85;h2face(q,x,y,1.4)||(j%3?h2st(s,x,y,j%2?'#ffd257':'#cdb6ff',1):star4(s,x,y,'#ffd257',2,1))}
  for(let d=9;d<L;d+=.6)for(let j=0;j<9;j++){const a=-PI/2+(j-4)*.68+n*.035;for(let w=-d*.15*z;w<=d*.15*z;w+=.75){const x=x0+cos(a)*d-sin(a)*w,y=y0+sin(a)*d+cos(a)*w,e=abs(w)>d*.1*z;if(d>L-9&&(floor(x)+floor(y))%2)continue;s.back(x,y,e?j%2?'#f3e9ff':'#fff9e3':j%2?'#dfd0ff':'#ffefb0')}}}});
// ---- and for three hats that were there already
look('wear:blossompins',{crest:'#ff9cc4',r:60,fx(s,q,t,i){for(let j=0;j<26;j++){const u=fr(t*(.007+hxx(j)*.005)+hxx(j+4)),x=88-u*124,y=-16+hxx(j+8)*50+u*26+sin(t*.13+j*2)*3;if(y<GR+12)spr(s,x,y,['.pw./pppq/.pq.','pw../ppp./.ppq','.pp./wppq/..q.','pw/.q'][(j+(t>>2))%4],j%2?{p:'#ff8fba',w:'#ffe3ee',q:'#d94f88'}:{p:'#ffbcd6',w:W,q:'#f57fac'},j%4||h2face(q,x,y,1.5)?1:0)}
  // three satin ribbons, one after the other
  if(i<9||i>20)return;[[['#c93a75','#ff7fab','#ffc9dd','#f0568e'],-2.8,1,0],[['#7d5bcb','#b99cf5','#ece2ff','#a07eea'],.5,-1,2.2],[['#cf8a26','#ffd05c','#fff3c0','#f2b53a'],1.5,1,4.4]].forEach(([C,a0,d,w0],m)=>{const n=i-8.6-w0,h1=cl(n/3.6),h0=cl((n-4.6)/3);for(let e=h0;e<h1;e+=.0036){const a=a0+d*e*4.9,R=19+m*4.5+e*8,x=q.x+cos(a)*R*1.18,y=q.y-1+sin(a)*R*.84,f=sin(e*11+m*2),tw=1.5+2.7*abs(f),z=min(e-h0,h1-e);for(let w=-tw;w<=tw;w+=.55){if(z<.035&&abs(w)<tw*(1-z/.035)*.9)continue;const X=x+cos(a)*w,Y=y+sin(a)*w;if(h2face(q,X,Y,1.3))continue;s.set(X,Y,abs(w)>tw-.8?C[0]:f<0?w<0?C[3]:C[1]:abs(w+tw*.25)<.9?C[2]:C[1])}}})}});
look('wear:crystaltiara',{crest:'#b8c8ff',r:62,fx(s,q,t,i){const C=['#ff9ccb','#b99cf5','#8fccff','#8fe6c8','#ffe08a'];
  // small rainbows wander around Berry
  for(let j=0;j<15;j++){const a=t*.035*(j%2?1:-1)+j*2.1,R=19+(j%4)*4.6,x=q.x+cos(a)*R*1.15,y=q.y-2+sin(a*1.3+j)*R*.8,z=sin(t*.13+j*1.7);if(y>GR||z<-.5)continue;const n=z>.4?5:3;for(let u=0;u<n;u++)for(let v=0;v<(n>3?3:2);v++)s.back(x+u-v*.7,y+v,z>.86?W:C[(u+j)%5])}
  // crystals fly out in a ring
  if(i<9||i>20)return;const n=i-8.6;for(let m=0;m<2;m++){const R=10+n*(3.3-m*1.3),N=m?8:12,L=m?9:13;for(let j=0;j<N;j++){const a=j*tau/N+n*.05*(m?-1:1)+m*.3,ca=cos(a),sa=sin(a),k=C[(j+m*2)%5];for(const g1 of [0,1])for(let d=-g1;d<=L+g1;d+=.5){const w=(d<L*.36?d/(L*.36):1-(d-L*.36)/(L*.64))*3+g1*1.1;for(let v=-w;v<=w;v+=.5)s.back(q.x+ca*(R+d)*1.1-sa*v,q.y+(sa*(R+d)+ca*v)*.92,g1?'#8f9cf0':v<-w*.25?W:v<w*.35?mix(k,W,.45):k)}}}
  for(let j=0;j<14;j++){const a=j*2.4+n*.1,d=15+n*2.4;if((i+j)%3)star4(s,q.x+cos(a)*d*1.2,q.y+sin(a)*d*.85,j%2?W:'#ffe58a',(i+j)%3,1)}}});
look('wear:honeycrown',{crest:'#ffc94d',r:62,fx(s,q,t,i){const B=['.ww.ww.../.wWwWw.../..kkkkk../.kybybyk./skybybyKk/.kybybyk./..kkkkk..','........./..wwww.../..kkkkk../.kybybyk./skybybyKk/.kybybyk./..kkkkk..'],pal={w:'#a9d3f2',W:'#eef9ff',k:'#c98a2b',y:'#ffd95c',b:'#8a5a3a',s:'#8a5a3a',K};
  for(let j=0;j<2;j++){const a=t*.1+j*PI,x=q.x+cos(a)*24,y=q.y-5+sin(a)*13+sin(t*.5+j)*1.2,f=sin(a)>0&&!h2face(q,x,y,1.9);spr(s,x-4,y-3,B[t%2],pal,!f,sin(a)>0);for(let e=1;e<5;e++){const b=a-e*.17;if(e%2)s.back(q.x+cos(b)*24,q.y-5+sin(b)*13,'#f0b85c')}}
  if(i<9||i>20)return;const n=i-8.4,P=[];for(let j=0;j<11;j++){const v=(j-5)*.95+(j%2?.3:-.3),up=-7.6-hxx(j)*3.4+abs(j-5)*.5;for(let e=0;e<9;e++){const k=n-e*.3-hxx(j+3)*.8;if(k<0)continue;const x=q.x+(j-5)*2.2+v*k*1.15,y=GR+4+up*k+k*k*.78;if(y>GR+5)continue;P.push([x,y,(2.5-e*.24)*(j%3===1?1.15:.85)])}}
  const D=(r,c,o)=>{for(const [x,y,R] of P)s.disc(x+o,y+o,R+r,c,1)};D(-1.3,'#fff0b0',-.4);D(0,'#ffbe3c',0);D(1,'#d9861e',0);
  const w=min(24,n*5),h=5.4;for(const [k,c] of [[.6,'#ffe08a'],[.9,'#ffbe3c'],[1,'#d9861e']])s.disc(q.x,GR+4,w*k,c,1,h*k*.8)}});
// Cherry blossom queen: a big old tree in front of a pale moon, petals on the wind
{const T=['#d6679c','#f594be','#ffbcd6','#ffe3ee'],T1=['#dd7cab','#f8a6ca','#ffcbdf','#fff0f6'],
 tree=g=>{const D=['#5f3650','#84506a','#a87288'],limb=P=>{const L=curve(P,12),m=g.mask();for(const [x,y,w] of L)g.disc(m,x,y,w,w);const d=g.dist(m),B=m.b;for(let y=B[1];y<=B[3];y++)for(let x=B[0];x<=B[2];x++){const n=y*136+x;if(m[n])g.c[n]=d[n]<=1.1&&!m[n+1]?D[0]:!m[n+2]||!m[n+3]?D[0]:!m[n-1]||!m[n-2]?D[2]:D[1]}};
  h2pf(g,[[50,3,7],[60,-3,9],[74,-2,11],[90,3,11],[56,11,6],[70,10,9],[84,14,9],[95,18,7],[45,-3,6]],T,2.4,2);
  limb([[66,58,6],[63,50,4.6],[61,40,3.6],[62,28,3.2],[60,18,3],[55,9,2.4],[46,3,1.9],[34,0,1.4],[20,1,1.1],[8,4,.8]]);limb([[62,24,2.4],[70,16,2],[80,9,1.6],[92,4,1.2]]);limb([[61,32,1.8],[56,24,1.3],[52,19,1]]);limb([[70,56,2],[66,51,2.4]]);limb([[56,55,1.6],[61,50,2.4]]);
  h2pf(g,[[14,-3,5],[4,-2,6],[-6,-4,7],[22,-5,5],[33,-5,5],[-18,-6,8]],T1,2,1.6);
  h2pf(g,[[66,3,7],[80,4,8],[58,3,6],[94,10,7],[76,14,6],[50,-4,7],[64,14,5],[88,22,5],[52,16,4],[72,-5,8],[88,-5,8]],T1,2.2,1.8);
  const R=rng(12);for(let i=0;i<150;i++){const x=-24+R()*120,y=-8+R()*36,n=(floor(y)+8)*136+floor(x)+40,k=g.c[n];if(k===T1[2]||k===T1[1]||k===T[2])R()<.4?flo(g,x,y,W,'#ff8fb8'):g.set(x,y,R()<.5?W:'#ff8fb8')}},
 far=g=>{const C=['#d4a9ee','#eab0e4','#f9bddc','#ffd2de','#ffe6e2','#fff2e2'];h2fill(g,(x,y)=>{const d=Math.hypot(x+.5-31,y+.5-17);return d<19?((x-24)**2+(y-10)**2<150?'#fffdf6':'#fff8ea'):d<20.2?'#ffeedd':d<24&&(x+y)%2===0?'#ffe9ea':h2band(x,y,C,(y+8)/48)});
  for(const [x,y,r] of [[-30,30,5],[-8,34,3],[70,31,4.4],[88,28,5]])h2pf(g,[[x-r*1.1,y+r*.1,r*.8,r*.55],[x+r*1.2,y+r*.1,r*.8,r*.5],[x,y-r*.2,r,r*.8]],['#fbd9e6','#fce4ec','#fff6f8',W],1.4,1.2,0);
  h2fill(g,(x,y)=>{const a=37+sin(x*.07)*2.4+sin(x*.16+1)*1.2;return y>=a?y<a+1?'#ecd0f4':'#d9b9ee':0});
  for(let i=0;i<13;i++){const x=-37+i*11+hxx(i)*4,y=38+hxx(i+9)*2,r=3+hxx(i+4)*1.4;g.rect(x-.5,y,2,7,'#b98aa8');h2pf(g,[[x-r,y+.6,r*.8],[x+r,y+.4,r*.8],[x,y-r*.7,r*1.05]],['#e08dbb','#f3abcf','#ffc6de','#ffe6f0'],1.4,1.4)}
  const R=rng(8);h2fill(g,(x,y)=>{const a=44+sin(x*.08+2)*1.4;if(y<a)return 0;return y<a+1?'#eefbdf':y<a+3?'#cdf0c4':(x*5+y*3)%17<2?'#94d6a0':'#b2e6b2'});
  for(let i=0;i<190;i++){const x=-40+R()*136,y=45.5+R()*18,z=(y-44)/19;g.rect(x,y,z>.5&&R()<.6?3:2,1,['#ffb0cd','#ffd3e2','#fff0f6','#ff93bd'][i%4])}
  for(let i=0;i<16;i++){const x=-38+i*8.7,y=52+hxx(i*3)*9;g.rect(x,y,1,3,'#6fc58a');g.set(x+1,y+1,'#6fc58a');flo(g,x,y-1,i%3?W:'#ffe17a',i%3?'#ffc94d':'#ff8fb8')}},
 big=['.pw./pppq/.pq.','pw../ppp./.ppq','.pp./wppq/..q.','..pw/pppq/.qq.'],sml=['pw/.q','.p/wq','pp/.w','wq/p.'],hug=['..ppw./.pppwp/qppppp/.qqpp.','.pw../pppw./qppp./qqpp./.qq..','.wpp../wppppp/pppppq/.ppqq.','..wp./.wppp/.pppq/.ppqq/..qq.'];
look('wear:sakuraqueen',{crest:'#ff8fbb',r:64,fx(s,q,t,i,g,r){h2clr(s,q);
  const N=24+floor(r*170),pal={p:'#ff7fb0',w:'#ffe3ee',q:'#dd4f8a'},pal2={p:'#fff6fa',w:W,q:'#ff8fba'};
  // the storm: a stream of petals and a ring of them around Berry; some pass in front, most of them behind
  for(let j=0;j<N;j++){const a=j<24,o=!a&&j%3===0;let x,y,f=j%5===0;
   if(o){const e=t*(.1+hxx(j)*.07)+j*2.4,d=19+hxx(j+5)*24;x=q.x+cos(e)*d*1.2;y=q.y+2+sin(e)*d*.72;f=sin(e)>.2}else{const u=fr(t*((a?.006:.016)+hxx(j)*.007)+hxx(j+50));x=100-u*150;y=-16+hxx(j+7)*(a?56:62)+u*(a?30:16)+sin(t*.12+j*2+u*6)*(a?3:5)}
   if(((x-q.x+1)/18)**2+((y-q.y+13)/13)**2<1)continue; // the crown stays clear
   const p=j%2?pal2:pal,z=j%7===0&&!a?hug:j%3?big:sml;if(f&&!h2face(q,x+2,y+1,1.4))spr(s,x,y,z[(j+(t>>2))%z.length],p);else spr(s,x,y,z[(j+(t>>2))%z.length],p,1)}
  // the wind itself, in long curls
  if(r>.12)for(let j=0;j<4;j++){const u=fr(t*.035+j*.27),X=104-u*170,Y=[2,18,33,40][j];for(let d=0;d<34*min(1,r*1.6);d++){const x=X+d,y=Y+sin((x+j*20)*.09)*4;s.back(x,y,d%9<7?'#fffafc':'#ffd3e4')}for(let e=0;e<5;e+=.4){const z=3.4-e*.5;s.back(X+cos(PI/2+e)*z-1,Y+sin((X+j*20)*.09)*4-3+sin(PI/2+e)*z,'#fffafc')}}
  // blossoms open on the branches
  const F=[[50,-1],[58,6],[66,-2],[64,9],[74,3],[72,14],[82,0],[84,10],[92,6],[55,14],[18,-2],[10,3],[2,0],[-6,-2],[-16,-3],[90,20],[78,18],[60,17],[88,-3],[70,-6]];
  F.forEach(([x,y],j)=>{const o=cl(r*1.9-hxx(j+20)*.7),X=x,Y=y+.6*sin(t*.09+j);if(o<=0){s.rect(X,Y,2,2,'#ff6fa6',1);return}const z=o<.3?0:o<.65?1:2;h2at(s,h2spr('sakf'+z+j%6,14,14,g=>h2sak(g,0,0,[1.9,3,4.2][z],j%2*.6,j%3?['#e07fab','#ffeef5','#ffb3d1',W]:['#e0689a','#ffcfe1','#f58db6','#ffeef5'])),X,Y)});
  // ribbons somebody tied to the branches
  [[44,6,9,'#cdb0ff'],[14,5,8,'#ffe08a'],[53,21,8,'#a5e8c4'],[74,20,9,'#a5d8ff'],[4,5,7,'#ff9cc4']].forEach(([x,y,l,k],j)=>{for(let d=0;d<l;d++){const w=sin(t*.16+j*2-d*.45)*d*(.14+r*.3)-d*r*.5;s.rect(x+w,y+d,2,1,d%4===3?W:k,1)}});
  // two bunnies look up at the blossom
  for(const [x,f,p] of [[44,0,0],[53,1,2]]){const y=43-abs(sin(t*.45+p))*r*7+(r>.05?0:(t+p*20)%50<3?-1:0),e=(t+p*9)%37<2;spr(s,x,y+4,'.oo.oo../.op.op../.op.op../.oaaaao./oaKaaKao/obaqqabo/.oaaaao./oaaaaaao/oawwwwao/.oo..oo.',{o:'#cf749d',a:'#fffafc',p:'#ff9cc4',K:e?'#e6a9c3':K,b:'#ffb3cd',q:'#ff7fab',w:W},1,f)}
  h2pic(s,'sak1',tree);h2pic(s,'sak2',far)}})}
// Rainbow puff: a day sky of plump clouds and a rainbow that grows across it
{const CR=['#f0bccb','#ffdcd6','#fff3e6',W],PI1=['#ee9cc2','#ffb9d4','#ffd6e6','#fff0f6'],BL=['#93bbec','#b4d6fb','#d9ecff',W],
 cl1=(id,n,C,z=1)=>h2spr('pufc'+id,96,70,g=>{const R=rng(n),L=[[0,-9*z,9*z],[-6*z,-15*z,(5.4+R())*z],[5*z,-15.6*z,(6+R()*1.4)*z],[-12*z,-7*z,(6+R()*2)*z],[12*z,-7*z,(6.4+R()*2)*z],[-20*z,1*z,(5+R()*2)*z],[20*z,1*z,(5+R()*2)*z],[-6*z,0,7*z],[7*z,1*z,7*z],[-14*z,3*z,6*z],[15*z,3*z,6*z]];h2cl(g,L,C,floor(6*z))}),
 sky=g=>{const C=['#86c4ff','#a3d3ff','#c2e3ff','#dff1ff','#fdeef5','#ffdce8'];h2fill(g,(x,y)=>h2band(x,y,C,(y+8)/54));
  for(const [x,y,r] of [[-24,22,5],[2,31,3.4],[48,34,3.6],[82,18,5.4]])h2cl(g,[[x-r*1.3,y,r*.8,r*.6],[x+r*1.3,y,r*.8,r*.6],[x-r*.2,y-r*.4,r,r*.9]],['#b9d9fb','#dcecfd','#f3faff',W],y+1)},
 cl0=(id,C)=>h2spr('pufd'+id,40,24,g=>h2cl(g,[[-7,1,3.6],[7.4,1,3.4],[-2.6,-2,4.6],[3.4,-1.4,4],[0,2,4]],C,3)),
 sun=(h,o)=>h2spr('pufs'+h+o,28,28,g=>{for(let i=0;i<8;i++){const a=i*PI/4+h*PI/8,e=o?12.4:11;for(let d=8.8;d<e;d+=.5)g.rect(cos(a)*d-.5,sin(a)*d-.5,2,2,'#ffe58a')}h2L(g,g.disc(g.mask(),0,0,7.8),['#f5b942','#ffd968','#ffe98f','#fffad0'],2,2);if(o){for(const x of [-4,2]){g.rect(x,-1,2,1,K);g.set(x-1,0,K);g.set(x+2,0,K)}g.rect(-2,2,4,1,'#d9485a');g.rect(-1,3,2,1,'#ff8f9f')}else{g.rect(-3,-1,1,2,K);g.rect(2,-1,1,2,K);g.rect(-1,2,2,1,'#e07a4a');g.set(-2,1,'#e07a4a');g.set(1,1,'#e07a4a')}g.rect(-6,1,2,1,'#ffab8a');g.rect(4,1,2,1,'#ffab8a')}),
 // a balloon with a heart, far away
 ball=()=>h2spr('pufb',16,24,g=>{h2L(g,g.disc(g.mask(),0,-3,5.6,6),['#c9487f','#ff8fb8','#ffb3cf','#ffe3ee'],2,1);for(const x of [-3,2])for(let y=-7;y<2;y++)g.set(x,y,'#fff6fa');hrt(g,.5,-2.5,'#ff5c93',1);g.set(-2,4,'#a8683c');g.set(1,4,'#a8683c');g.rect(-2,5,4,3,'#c98f5a');g.rect(-2,5,4,1,'#ffe3c2')}),
 floorC=g=>{h2sea(g,45,PI1,8,21);h2sea(g,51,CR,9,5);h2sea(g,57,BL,9,9)},
 RB=['#ff9cc4','#ffbfa0','#ffe6a0','#b8efcd','#aedcff','#cdbdff'];
look('wear:rainbowpuff',{crest:'#8fc4ff',r:64,fx(s,q,t,i,g,r){h2clr(s,q);
  // sparkles rain from the puff
  const N=12+floor(r*52);for(let j=0;j<N;j++){const u=fr(t*(.018+hxx(j)*.014)+hxx(j+9)),x=q.x+(hxx(j+31)-.5)*(38+u*60),y=q.y-16+u*50,k=['#ff8fb8','#ffc94d','#7fd6ae','#7fbef8','#b79cf2'][j%5];if(u>.92)continue;j%4===0&&!h2face(q,x,y,1.3)?star4(s,x,y,k,u<.6?2:1):star4(s,x,y,k,u<.7?1:0,1)}
  h2pic(s,'puf3',floorC);
  // clouds drift in three depths
  const dr=(L,x,y,v)=>h2at(s,L,((x+t*v+60)%176+176)%176-62,y+sin(t*.05+x)*.8);
  dr(cl1(1,3,CR),92,40,.05);dr(cl1(2,8,PI1,.9),2,42,.05);dr(cl1(3,5,BL,.9),62,42,.05);dr(cl1(4,9,BL),134,38,.05);
  h2at(s,sun((t>>3)%2,r>.25?1:0),56,17-r*2);
  // the rainbow: its end runs across the sky with every move
  const a1=PI*(1-(.36+.64*min(1,r*1.25))),X=28,Y=53;for(let y=-8;y<46;y++)for(let x=-24;x<82;x++){const d=Math.hypot(x+.5-X,y+.5-Y);if(d>48||d<34)continue;const a=Math.atan2(Y-y,x-X);if(a<a1)continue;const k=floor((48-d)/2.34);if(k<6&&(a>a1+.1||(x+y)%2))s.back(x,y,RB[k])}
  for(let j=0;j<7;j++){const d=35+j*2,a=a1+sin(t*.7+j)*.05;star4(s,X+cos(a)*d,Y-sin(a)*d,j%2?'#ffe9a6':W,1+(t+j)%2,1)}
  h2at(s,ball(),((t*.12+8)%170)-54,12+sin(t*.05)*2.4);
  dr(cl0(5,CR),-2,8,.08);dr(cl0(6,CR),76,4,.08);dr(cl0(7,PI1),130,14,.08);
  h2pic(s,'puf1',sky)}})}
// Mermaid queen: a lagoon under water
{const SE=['#d9fbf6','#b4f0ee','#92e0ee','#8fccf2','#a0bdf4','#b5b2f4'],SL=SE.map(k=>mix(k,W,.42)),
 sea=(x,y,t,l=0)=>{const u=(x-y*.55+4*sin(t*.03)+200)/15,b=fr(u),n=floor(u)%3,w=[.46,.3,.38][n];return h2band(x,y,b<w-max(0,y-22)*.012||l?SL:SE,(y+9)/58)},
 reef=g=>{h2fill(g,(x,y)=>{const a=40+sin(x*.11+1)*3+sin(x*.05)*5;return y>=a&&y<48?'#97b8ee':0});h2fill(g,(x,y)=>{const a=46+sin(x*.09)*1.4;if(y<a)return 0;return y<a+1?'#fffbe9':y<a+2.6?'#ffeed2':(x*3+y*7+floor(sin(y*.8)*4))%19<3?'#f6cfb4':'#ffe2c6'})},
 branch=(g,x,y,z,C,f=1)=>{const m=g.mask();for(const [w,L] of [[2.2,[[0,0],[-1,-7],[1.4,-14],[0,-23]]],[1.7,[[-.8,-6],[-5,-10],[-8.4,-17]]],[1.4,[[-4.4,-9.4],[-9.6,-11],[-14,-15]]],[1.4,[[-6.4,-12.6],[-4.8,-16.6],[-4.8,-20.4]]],[1.7,[[.9,-10],[5,-14.4],[7.6,-21]]],[1.4,[[4.4,-13.6],[9,-14.4],[13.4,-18.4]]],[1.4,[[-.6,-4],[4,-7],[8.6,-8.8]]]]){const P=curve(L,10);P.forEach(([u,v],i)=>g.disc(m,x+u*z*f,y+v*z,(i>P.length-5?w+.35:w)*max(.8,z)))}h2L(g,m,C,1,1)},
 dome=(g,x,y,r,C)=>{const m=g.disc(g.mask(),x,y,r,r*.9);h2cut(m,(u,v)=>v-8<y+r*.3,136);h2L(g,m,C,2,2);for(const [a,b] of [[.34,.5],[.62,.86]])for(let k=0;k<9;k++){const e=-PI*.92+k*PI*.84/8,d=k%2?a:b;g.set(x+cos(e)*r*d*1.04,y+sin(e)*r*d*.9,C[1]);g.set(x+cos(e+.16)*r*(a+b)/2,y+sin(e+.16)*r*(a+b)/2*.9,C[1])}},
 near=g=>{branch(g,-1,53,1,['#cf4a62','#ff7f86','#ffa19b','#ffd3c8']);branch(g,-24,54,1.2,['#8a68d4','#b08cf5','#cdb0ff','#efe4ff'],-1);branch(g,82,53,1.1,['#c9487f','#ff86b0','#ffaccb','#ffe0ec'],-1);
  dome(g,9,52,6.4,['#c9568c','#ff8fbb','#ffb6d2','#ffe0ec']);dome(g,16,54,4.4,['#8a68d4','#b494f2','#d3bcff','#f3eaff']);dome(g,71,54,6,['#d9822e','#ffb665','#ffd49a','#fff0c8']);
  for(const [x,y,k] of [[1,57,'#ffb0cc'],[27,56,'#ffb0cc'],[44,58,'#dccbff'],[-14,58,'#dccbff'],[88,57,'#ffb0cc'],[64,57,'#ffb0cc']])spr(g,x,y,'.kkk./kwkwk/kwkwk/.kkk.',{k:mix(k,'#b0508a',.45),w:k})},
 clam=o=>h2spr('clam'+o,36,40,g=>{const C=['#8a68d4','#a88cf0','#cbb6ff','#f3ecff'],z=[.86,1.02,1.16][o],P=[[-4,5]];for(let i=0;i<=24;i++){const b=-PI+.14+i*(PI-.28)/24,k=12.6*(.94+.09*abs(sin(i*PI/4)));P.push([cos(b)*k,5+sin(b)*k*z])}P.push([4,5]);h2L(g,g.poly(g.mask(),P),C,2,1);for(let i=1;i<6;i++){const b=-PI+.14+i*(PI-.28)/6;for(let d=5;d<11;d+=.6)g.set(cos(b)*d,5+sin(b)*d*z,'#9a7ae6')}
   h2L(g,g.disc(g.mask(),0,5,11.4,3.6),['#c9487f','#ff8fb8','#ffb4ce','#ffd9e6'],1,1);const y=2-o*1.2;if(o)g.fill(g.disc(g.mask(),.5,y,5.6+o,5.6+o),'#fff7d6');h2L(g,g.disc(g.mask(),.5,round(y)+.5,4.6,4.6),['#b890d8','#e6d2f8','#fff4fd',W],2,2);g.rect(-2,round(y)-2,2,1,W);g.set(-2,round(y)-1,W);
   const m=g.mask();for(let i=0;i<7;i++)g.disc(m,(i-3)*3.8,8.6-abs(i-3)*.7,2.7,3.2);h2cut(m,(x,y)=>y-20>7.4-abs(x-18)*.16,36);h2L(g,m,C,1,1);for(let i=0;i<6;i++)g.rect((i-2.5)*3.8-.5,8.6-abs(i-2.5)*.6,1,3,'#9a7ae6')}),
 FI='..kk.../.kaawk./kbaaaKk/.kaabk./..kk...';
look('wear:mermaidqueen',{crest:'#7fdce0',r:66,fx(s,q,t,i,g,r){h2clr(s,q);
  const W1=(j,x,y,fl,f)=>{const [k,a,b]=[['#d9822e','#ffcf7a','#fff0c0'],['#c9487f','#ffa3c6','#ffe3ee'],['#8a68d4','#cdb0ff','#f6f0ff'],['#3f9fae','#aeeae6',W]][j%4];const T=(t+j)%4<2;const p={k,a,b,w:b,K};spr(s,x-3,y-2,FI,p,!f,fl);s[f?'set':'back'](x+(fl?4:-4),y-1+(T?0:1),k);s[f?'set':'back'](x+(fl?4:-4),y+(T?1:0),k);s[f?'set':'back'](x+(fl?5:-5),y+(T?-1:1),k)};
  // the swarm comes in from all sides, turns around Berry and leaves again
  if(r>.05)for(let j=0;j<22;j++){const a=t*.17+j*tau/22+hxx(j)*.5,R=(17+hxx(j+5)*12)+(1-min(1,r*1.3))*58,x=q.x+cos(a)*R*1.25,y=q.y+1+sin(a)*R*.74,f=sin(a)>.1&&!h2face(q,x,y,1.4);if(y<GR+6)W1(j,x,y,sin(a)>0?1:0,f)}
  // bubbles
  for(let j=0;j<16+r*18;j++){const u=fr(t*(.008+hxx(j)*.008)+hxx(j+4)),x=[-12,2,57,49,72,90][j%6]+(hxx(j+8)-.5)*12+sin(t*.1+j)*2+(j>15?(hxx(j)-.5)*60:0),y=50-u*60,z=j%3;if(z===0)h2face(q,x,y,1.2)?0:s.set(x,y,W);else{spr(s,x,y,z===1?'.w./w.w/.w.':'.ww./wW.w/w..w/.ww.',{w:'#f2ffff',W},1)}}
  // rings of light run out from Berry
  if(r>.06)for(let n=0;n<2;n++){const R=((t*3.4+n*24)%48)+13;for(let a=0;a<tau;a+=.018)for(let w=0;w<3;w++){const x=q.x+cos(a)*(R+w),y=q.y+sin(a)*(R+w)*.8;if(y<46&&(w<2||(x|0)+(y|0)&1))s.back(x,y,w<1+r*1.5?'#fffdf0':'#e6fffa')}}
  h2at(s,clam(r>.6?2:r>.2?1:0),55,43);if(r>.25)for(let n=0;n<9;n++){const a=-PI+n*PI/8;for(let d=15;d<16+r*(n%2?10:16);d++)s.rect(55+cos(a)*d,46+sin(a)*d,d<20?2:1,1,'#fffbe0',1)}
  // weeds
  for(const [x,h1,k] of [[-9,18,'#5cc4a0'],[-12,13,'#8fe0bf'],[50,12,'#8fe0bf'],[70,20,'#5cc4a0'],[73,15,'#8fe0bf'],[-34,20,'#5cc4a0'],[92,18,'#5cc4a0']])for(let d=0;d<h1;d++){const w=sin(t*.09+x+d*.3)*d*.14;s.rect(x+w,52-d,d%4<2?2:1,1,k,1)}
  h2pic(s,'mer1',near);
  for(let j=0;j<5;j++){const v=.16+hxx(j)*.12,d=j%2?1:-1,x=((d*(t*v)+j*31)%150+150)%150-48,y=[8,30,20,38,2][j]+sin(t*.07+j)*2;W1(j+1,x,y,d<0?1:0,0)}
  h2pic(s,'mer2',reef);s.all((x,y)=>sea(x,y,t))}})}
// Starlight veil: a milky way in pastel, and stars that fall
{const nz=(x,y,z)=>{const a=floor(x/z),b=floor(y/z),u=x/z-a,v=y/z-b,f=(i,j)=>hxx((a+i)*7.3+(b+j)*131.7+z),e=t=>t*t*(3-2*t);return lerp(lerp(f(0,0),f(1,0),e(u)),lerp(f(0,1),f(1,1),e(u)),e(v))},
 heaven=g=>{const C=['#8f8cec','#a59bf2','#bcaaf6','#d6baf6','#f0c8f0','#ffd9ea'],M=[null,'#d9bdfa','#efccfa','#ffe0f6','#fff4fc',W];
  h2fill(g,(x,y)=>{const d=(y-25+(x-28)*.52)*.88,n=nz(x+90,y+60,9)*.55+nz(x+190,y+90,4)*.3+nz(x+300,y+30,17)*.5,v=1.5-abs(d)/11+(n-.68)*2.1-(abs(d+1.5+sin(x*.13)*2.4)<1.5+n?.62:0),k=v*3.1+((h2B[(y&3)*4+(x&3)]+.5)/16-.5)*.7,i=min(5,floor(k));return i>0?M[i]:h2band(x,y,C,(y+8)/54)});
  const R=rng(77);for(let i=0;i<150;i++){const x=-40+R()*136,y=-8+R()*50;g.set(x,y,i%5?W:'#ffe9a6')}for(let i=0;i<120;i++){const x=-40+R()*136,y=25-(x-28)*.52+(R()+R()+R()-1.5)*15;if(y<44)g.set(x,y,['#ff9cc4','#ffd257','#9fc4ff',W][i%4])}
  h2sea(g,44,['#a487e0','#c3a4f2','#ddc6fb','#f6ecff'],8,33);h2sea(g,50,['#d08fd0','#efb4e4','#fbd0f0','#fff0fb'],9,14);h2sea(g,56,['#e38fbe','#ffb9da','#ffd6ea','#fff4fa'],9,8)},
 plan=()=>h2spr('starp',40,26,g=>{const ring=f=>{for(let a=0;a<tau;a+=.03){if((sin(a)>0)!==f)continue;for(const [w,k] of [[11.4,'#e8b4f0'],[10.2,'#fff0c8'],[9,'#ffd9a6']])g.set(cos(a)*w,sin(a)*w*.3-cos(a)*w*.22,k)}};ring(false);h2pf(g,[[0,0,6.6]],['#d2609f','#ff8fc4','#ffb5da','#ffe0f0'],.34,.3);for(const y of [-2.6,1.4])for(let x=-5;x<5;x++)if((x/6)**2+(y/6)**2<.9)g.set(x,y+(x>1?-.6:0),'#ffd3ea');ring(true)});
look('wear:starveil',{crest:'#b48cff',r:64,fx(s,q,t,i,g,r){h2clr(s,q);
  // falling stars: one now and then, a whole rain with every move
  const cols=['#ffd257','#ff8fc4','#7fc8ff','#c3a0ff'],N=2+floor(r*36);
  for(let j=0;j<N;j++){const u=fr(t*(.028+hxx(j)*.018)+hxx(j+3)),L=11+hxx(j+6)*10,x=4+hxx(j+17)*110-u*50,y=-12+u*68,f=j%4===3&&!h2face(q,x,y,1.7);if(y>46)continue;for(let d=L;d>0;d-=.5){const X=x+d*.74,Y=y-d,k=d<L*.3?W:d<L*.65?cols[j%4]:mix(cols[j%4],W,.5);if(f){if(!h2face(q,X,Y,1.35))s.rect(X,Y,d<L*.45?2:1,1,k)}else s.rect(X,Y,d<L*.45?2:1,1,k,1)}star4(s,x,y,cols[j%4],2,f?0:1)}
  // the light flows down the milky way
  for(let j=0;j<34;j++){const u=fr(t*.006*(1+hxx(j))+hxx(j+11)+r*.05),x=96-u*140,y=25-(x-28)*.52+(hxx(j+5)-.5)*17;if(y<43)j%6===0?star4(s,x,y,'#fff3c0',(t+j)%8<4?2:1,1):s.back(x,y,j%3?W:'#ffd257')}
  for(let j=0;j<20;j++){const z=sin(t*.16+j*2.3);if(z>.1)star4(s,-36+hxx(j+2)*128,-6+hxx(j+40)*44,z>.7?'#fff6c8':W,z>.8?2:1,1)}
  // eight stars make a heart; lines join them when Berry moves
  {const P=[[5,3],[9,0],[14,2],[13,7],[5,13],[-3,7],[-4,2],[1,0]];P.forEach(([x,y],j)=>star4(s,x,y,(t>>2)%8===j?'#ffd257':'#fff0fa',1,1));if(r>.15)P.forEach(([x,y],j)=>{const [u,v]=P[(j+1)%8],n=max(abs(u-x),abs(v-y))*2;for(let e=0;e<=n;e++)s.back(lerp(x,u,e/n),lerp(y,v,e/n),r>.5?'#ffd0ea':'#dcc8fb')})}
  h2at(s,plan(),57,10+sin(t*.06)*1.4);h2pic(s,'star1',heaven)}})}

// ---- Berry's friends. Every sprite is rows of letters: o outline, i soft inner line, L light, a colour, s shade, W white, p blush.
// eyes: two plum blocks with a glint; shut 1: a happy curve, 2: asleep. z: true for a few frames now and then, everyone blinks at their own pace
const petEyes=(s,x,y,d,shut,gl=W,h=3)=>{for(const X of [x,x+d])if(shut>1){s.set(X-1,y+1,K);s.rect(X,y+2,2,1,K);s.set(X+2,y+1,K)}else if(shut){s.set(X-1,y+h-1,K);s.rect(X,y+h-2,2,1,K);s.set(X+2,y+h-1,K)}else{s.rect(X,y,2,h,K);s.set(X+1,y,gl)}},petZ=(t,n,i=-1)=>t%n>n-4||i>=10&&i<21;
const petRt=v=>Math.sqrt(max(0,v));
// draws only what lies above the line Y (the kitten in its cup)
const petTop=(s,Y)=>({set(x,y,k){if(y<Y)s.set(x,y,k)},back(x,y,k){if(y<Y)s.back(x,y,k)},rect(x,y,w,h,k){for(let j=0;j<h&&y+j<Y;j++)s.rect(x,y+j,w,1,k)}});
const petBow={d:'#c9487f',r:'#ff6fa0',R:'#ffc4d9'},petBowS='.dd...dd/dRrdddrrd/drrrRrrrd/drrdddrrd/.dd...dd';
// a blossom: r rim, R petal, y middle
const petBlos='..rrr/.rRRRr/rrRRRrr/RRRyRRR/rRRRRRr/.RRrRR/.rr.rr';
const petDaisy='..rr.rr/.rRRrRRr/.rRRyRRr/rRRyyyRRr/rRRRyRRRr/.rrRRRrr/...rrr';
// ---- the big ones are drawn on a sheet of their own, with the stage's coordinates, and then set down on the stage
const petPut=(s,g,x=0,y=0)=>{for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const k=g.c[j*g.w+i];if(k)s.set(i-g.mx+x,j-g.my+y,k)}};
// a strand of discs along points [x, y, width], added to a mask
const petSt=(g,P,m=g.mask(),d=0)=>{for(const [x,y,w] of curve(P,7))g.disc(m,x,y,max(.6,w-d));return m};
// one skin over a mask: outline e, fill f, shade c along the lower right side
const petSkin=(g,m,e,f,c,d=2)=>{g.lay(m,e,f);const w=g.w;for(let i=0;i<m.length;i++)if(m[i]&&g.c[i]===f&&(!m[i+d]||!m[i+w*d]||!m[i+w*(d-1)+d-1]))g.c[i]=c};
// ---- small friends: the duckling hops with its wings up, the kitten flicks its tail, the ladybug strolls, the red panda waves, the seal claps
const petDuck={o:'#d9922e',y:'#ffd95c',L:'#fff0a0',s:'#f7bc45',b:'#ff9a4d',B:'#e0702a',p:'#ff9cb0'};
look('pet:duckling',{fx(s,q,t,i){const h=i>=11&&i<19?i-11:t%44-34,up=h>=0?[1,3,4,5,4,3,1,0][h]||0:0,x=52,y=GR+3-20-up;
spr(s,x,y,'.......oo/......oLo/....ooooLooo/...oLLLyyyyyoo/..oLLLyyyyyyyyo/.oLLLyyyyyyyyyyo/.oLLyyyyyyyyyyyo/.oLyyyyyyyyyyyso/.oyyyyyyyyyyyyso/.oyyyyybbbyyyyso/.oyppybbbbbyppso/..oyyyyBBByyyso/...oossssssssoo/...oLLyyyyyyso/...oLyyyyyyyyso/...oyyyyyyyyyso/...osyyyyyyysso/....oosssssoo/.....bb...bb/....bbb...bbb',petDuck);
const wg=up?t%2?'oo../oLo./oLyo/.oyy':'..../ooo./oLLo/.oyy':'.ooo/oLyy/oyso/.oo.';spr(s,x,y+(up?11:13),wg,petDuck);spr(s,x+13,y+(up?11:13),wg,petDuck,0,1);
spr(s,x+9,y,petBowS,petBow);petEyes(s,x+4,y+6,7,up>3||petZ(t,57,i))},x:-7,r:71});
const petKit={o:'#c08a68',i:'#e3bb9b',a:'#fff1dc',c:'#f3d3b5',W,d:'#9a78e0',l:'#cdb0ff',p:'#ffb3d1',q:'#ff7fab',m:'#c08a68',g:'#ffd257',G:'#e0982a'};
look('pet:kitten',{fx(s,q,t,i){const x=51,y=GR+3-19,f=t%36,k=f>21?[1,2,2,1,0,0,1,2,2,2,1,0,0,0][f-22]:0;
spr(s,x,y,'.dd........dd/dlld......dlld/dlpldoooodlpld/dlpplallalpplo/.oaaaallaaaaao/oWWaaaaaaaaaaco/oWaaaaaaaaaaaco/oaaaaaaaaaaaaco/oaaaaaaaaaaaaco/oappaaaqqaappco/.ocaaamaamaaco/..oocccccccoo/...ddddggdddo/...oWWaGGaaaco/..oaWWaaaaaacco/..oaaaaaaaaaaco/..oaaaiaaiaaacooo/..olWaiaaiWalcaaao/...oooooooooooooo',petKit);
spr(s,x+13,y+8,['//..ddd/.dllld/.dlddao/..d.oao/...oaao/..oaao/oooaao/aaaaco','...dd/..dlld/..dlld/...oald/....oao/....oao/...oaao/..oaao/oooaao/aaaaco','/.....dd/....dlld/....dlld/...oald/...oao/...oao/..oaao/oooaao/aaaaco'][k],petKit);
petEyes(s,x+3,y+6,7,petZ(t,63,i),'#d9b0e0')},x:-7,r:73});
const petLady={o:'#c0325f',r:'#ff6f91',l:'#ffa5b9',L:'#ffd3dc',s:'#ea4a76',h:'#8a2f5e',k:'#8f3a68',K:'#b9659a',f:'#ffeef2',F:'#ffd9e3',t:'#ff5c93',T:'#ffc4d9',p:'#ff9cb8',m:'#c0325f'};
look('pet:ladybug',{fx(s,q,t,i){const x=49+[0,1,2,3,3,2,1,0][(t>>4)%8],y=GR+3-20,a=(t>>3)%2;
spr(s,x+1,y+1,a?'.tT..tT/.tt..tt/..k...k/..k...k/...k.k/...k.k':'tT....tT/tt....tt/.k.....k/..k...k/...k.k/...k.k',petLady);
spr(s,x,y+5,'...........ooooo/.........oorrrrroo/..kkkkkkollrrrrrrro/.kKKkkkkllLrhrhrrrro/kKkkkkkkklrrhhhrrrrro/kkkffffkkkrrrhrrhrhrso/kfffffffFkrrrrrrhhhrso/kfffffffFkrhrhrrrhrrso/kfffffffFkrhhhrrrrrsso/kpfffffppkrrhrrhrhrsso/kfffmmfffkrrrrrhhhsso/.kffffffkorrrrrrhrsso/..kkkkkk.oossssssssoo/...kk.kk...ooooooooo/..........kk..kk..kk',petLady);
petEyes(s,x+2,y+11,4,petZ(t,83,i))},x:-7,r:75});
const petRed={o:'#8f4030',a:'#e8854f',A:'#f8ae7e',s:'#c9623a',r:'#ffcfa3',w:'#fff4ea',d:'#8a4442',D:'#a85f56',n:'#5a2436',m:'#8f4030',p:'#ff9cb0',t:'#a34e3a'};
look('pet:redpanda',{fx(s,q,t,i){const x=52,y=GR+3-19,w=t%34<22||i>9?1+(t>>1)%2:0;
spr(s,x,y,'.ooo.......ooo/owwwo.....owwwo.ooo/owddwooooowddwoottto/owdaAAaaaaaadwotttto/.oaAAaaaaaaaaotttttto/oaaAwwaaawwaaaottttto/oaaaaaaaaaaaasorrrrro/oaaaaaaaaaaaasorrrrro/owwaaaaaaaaawwoaaaaso/oppsaannnaasppoaaaaso/owwswwwnwwwswwoaaaaso/.owwwwmwmwwwworrrrrro/..ooowwwwwooorrrrrro/...odddddddddaaaaaso/..odddDdddDdddaaaso/..odddDdddDdddrrro/..oddddddddddarrro/..oDDDdddDDDdoooo/...oooooooooo',petRed);
if(w)spr(s,x-6,y+7,w>1?'.ooo/oppDo/oDDDo/odDddo/.odddo/..odddoo/...oddddd/....odddd':'..ooo/.oppDo/.oDDDo/.odDdo/.oddddo/..odddoo/...oddddd/....odddd',petRed);
petEyes(s,x+3,y+6,7,petZ(t,71,i))},x:-7,r:74});
const petSeal={o:'#8fb4dc',W,c:'#e3effa',C:'#c9ddf1',n:'#6a4a6a',k:'#8fb4dc',p:'#ffb3d1',i:'#6fa8e8',I:'#f2fbff',j:'#bfe4ff',J:'#93c8f5',K,g:'#9a78c0',b:'#c9ddf1'};
look('pet:seal',{fx(s,q,t,i){const y=GR+3-20,x=51,f=t%30,c=i>=9&&i<21?t%2:f<16?(f>>1)%2:0,shut=petZ(t,67,i);
spr(s,x,y,'....ooooooo/..ooWWWWWWWoo/.oWWWWWWWWWWWo/oWWWWWWWWWWWWWo/oWWcWWWWWWWcWco/oWWWWWWWWWWWWco/oWWWWWWWWWWWWco/oWWWWWWWWWWWWcco/oWWWWWnnnWWWWcco/oWppWWWnWWWppcco/.oWWWWkWkWWWWcco/.oWWWWWWWWWWcccoo/..oWWWWWWWWWccCCo',petSeal);
if(shut)petEyes(s,x+3,y+6,7,1);else for(const X of [2,9])spr(s,x+X,y+4,'.KK/KKWK/KKKK/KgKK/.KK',petSeal);
if(c)spr(s,x+2,y+11,'.ooo.ooo/oWWWoWWWo/ocWWoWWco/.ooo.ooo',petSeal);else spr(s,x-2,y+11,'.oo..........oo/oWWo........oWWo/ocWWo......oWWco/.oooo......ooooo',petSeal);
if(c)for(const [X,Y] of [[2,9],[6,8],[10,9]])s.rect(x+X,y+Y+1,1,1,'#6fa8e8');
spr(s,x-3,y+13,'......oWWWWWWWWccCCoo/.iiiiioWWWWWWWWccCCCCo/iIIIIIioooooooooooooooii/iIIIIIIIIIIIIIIIIIIIIIIi/.ijjjjIIIjjjjjjIIIjjjjj/..iJJjjjJJJJjjJJJJjjJi/...iiiiiiiiiiiiiiiiii',petSeal,1)},x:-7,r:73});
// Little fairy: a tiny blossom girl. On a cheer she flies a loop around Berry and leaves glitter behind
const petFy={o:'#e59a86',k:'#8f5fc8',h:'#c4a0f5',H:'#e3cfff',j:'#a67fe0',f:'#ffe6d8',F:'#ffd0bd',p:'#ff9cb0',m:'#e0607f',g:'#3f9a6a',G:'#8fe0a4',L:'#cdf7d3',w:'#fffafd',v:'#ffd3e2',r:'#f27fa5',y:'#ffc94d',t:'#ff6fa0'},petWg={o:'#8fb8f0',a:'#e2f3ff',b:'#f3e6ff',W};
const petFairy=(s,x,y,t,b,z)=>{x=round(x);y=round(y);const d=t%2,E=(a,c,k)=>b?s.back(a,c,k):s.set(a,c,k),eyes=()=>{for(const X of [-3,2])if(z){E(x+X-1,y,K);E(x+X,y-1,K);E(x+X+1,y-1,K);E(x+X+2,y,K)}else for(let j=0;j<6;j++)E(x+X+(j&1),y-2+(j>>1),j===1?W:K)};if(b)eyes();
spr(s,x-7,y-10,'.....rrrrr/...rrwwwwwrr/..rwwwvyvwwwr/.rwwvwyyywvwwr/.rwwwwvwvwwwwr/..rrhrwwwrhrr/.khHhhrwrhhhjk/.khHhfffffhhjk/khHhfffffffhhjk/khhhfffffffhhjk/khhhfffffffhhjk/khhhpffmffphjjk/.khjhfffffhjjk/..kkjgGoGgjkk/...ofGGGGGfo/...ofgLGGgfo/....gLLGGGg/...gLGGgGGGg/...gGgGGgGGg/....g.gfgfg/......of.of/......ot.ot',petFy,b);
if(!b)eyes();
const wg=d?'.ooo/oaaaoo/oaWaaaoo/oaaWaaaaoo/.oaaWaaaab/..oaaabbbb/...oobbbbb/...oabbbo/..oaaabo/..oaaoo/...oo':'/.oooo/oaaaaooo/oaWWaaaaoo/.oaaWWaaab/..ooaaabbb/...oobbbbb/..oaabbbo/.oaaaabo/.oaaaoo/..ooo';
spr(s,x-14,y-4,wg,petWg,1);spr(s,x+5,y-4,wg,petWg,1,1)};
look('pet:fairy',{fx(s,q,t,i){const n=i-8,on=n>=0&&n<=12,HX=60,HY=25+sin(t*.3)*1.6,P=k=>{const u=cl(k/12),a=-.1-u*tau,e=min(1,min(k,12-k)/2.5),x=q.x+cos(a)*(25+4*e),y=q.y+sin(a)*21;return[lerp(HX,x,e),lerp(HY,y,e)]};
const [x,y]=on?P(n):[HX,HY];
const bk=on&&y<q.y-6,me=()=>petFairy(s,x,y,t,bk,on||t%58>54);if(bk||!on)me();
if(on)for(let k=0;k<60;k++){const m=n-k*.16;if(m<0)break;const [X,Y]=P(m),j=hxx(k+n*3)*6-3,h=hxx(k*7+n)*6-3,c=['#ffd257','#ff9cc4','#fff3b8','#cdb0ff','#ffb3d1'][k%5],F=Y>q.y+8;k%4?s.rect(X+j,Y+h+k*.12,k<24&&k%2?2:1,k<24&&k%2?2:1,c,!F):star4(s,X+j,Y+h+k*.12,c,k<28?2:1,!F)}
if(on&&!bk)me();
if(!on)for(let k=0;k<9;k++){const u=fr(t*.03+k/9),X=x-8+((k*5)%17)+sin(u*6+k)*1.5,Y=y+8+u*(GR-y-6);(k+(t>>2))%4?s.back(X,Y,k%2?'#ffd257':'#ff9cc4'):star4(s,X,Y,'#ffe08a',1,1)}
if(!on||y>=q.y-6)for(let a=0;a<44;a++){const A=a/44*tau,R=15+(a%2)*1.6;(a+(t>>1))%5||s.back(x+cos(A)*R,y+1+sin(A)*R,'#ffe08a')}},x:-8,r:75,crest:'#ffd257'});
// ---- Unicorn: a meadow under a rainbow. r lifts it from standing to rearing
const petUn={o:'#a48bdc',W,c:'#e9e0fa',d:'#d3c4f2',P:'#ffb9d3',n:'#c9a8e8',g:'#d9922e',G:'#ffd257',H:'#fff3b8',K,l:'#8a5fd0',v:'#c39bf5'};
const petMane=['#ff9cc4','#ffc79c','#ffe891','#a9ebc8','#a5d8ff','#cbb0ff'];
const petHair=(g,L,C,e='#b98adf')=>{const m=g.mask();for(const p of L)petSt(g,p,m);g.lay(m,e,'#f3e6ff');L.forEach((p,i)=>g.fill(petSt(g,p,g.mask(),.8),C[i]))};
const petUni=(s,t,r)=>{const g=new G(56,66,-32,16),k=r*r*(3-2*r),th=k*.6,C=cos(th),S=sin(th),H=[66,34],B=(x,y)=>[H[0]+x*C-y*S,H[1]+x*S+y*C],hoof=(x,y)=>{g.rect(x-2,y-1.4,4,2,petUn.G);g.rect(x-2,y+.6,4,1,petUn.g);g.rect(x-2,y-1.4,1,2,petUn.H)};
const leg=(sx,sy,kx,ky,fx,fy,w)=>[[sx,sy,w],[kx,ky,w*.72],[fx,fy,w*.66]],paw=t%90>70&&r<.05?(t>>2)%2:0;
const front=(o,ph,p=0)=>{const [x,y]=B(-13+o,2),b=sin(t*.9+ph)*1.2*k;return leg(x,y,x-6*k-p*1.6,y+5.6*(1-k)-1*k+b*.5,x-5.4*k-p*2,lerp(45.4-p*2.4,y+5.4+b,k),2.6)},back=o=>{const [x,y]=B(1+o*.5,1);return leg(x,y,x+1.6,y+6,H[0]+o+.4,45.4,3)};
// tail
const wv=t*.32;petHair(g,[0,1,2,3,4].map(i=>{const [x,y]=B(4,-3),a=.05+i*.26-k*.2,L=16.5-Math.abs(i-2)*1.2;return[0,.33,.66,1].map(u=>[x+cos(a+u*.8)*L*u*.9+sin(wv-u*3.4+i*.35)*u*1.8,min(46,y+sin(a+u*.8)*L*u+cos(wv-u*3+i)*u*.9),2-u*.8])}),petMane);
// far legs
let m;for(const p of [front(3.6,2),back(-4)]){m=petSt(g,p);g.lay(m,petUn.o,petUn.d);hoof(p[2][0],p[2][1])}
// body, neck and near legs share one outline
const nod=sin(t*.13)*.8*(1-k),f1=front(0,0,paw),b1=back(1.4),N=B(-12.6,-4),hd=[N[0]-5.4+k*2.6,N[1]-8.6-k*1.4+nod];m=g.poly(g.mask(),blob([B(3.6,-3.4),B(4.8,1),B(1.6,4.8),B(-5,4.4),B(-11,5),B(-15.4,1.6),B(-15.6,-3.6),B(-11,-5.6),B(-4,-4.4)]));
petSt(g,f1,m);petSt(g,b1,m);petSt(g,[[...B(-12.4,-1),4.6],[lerp(N[0],hd[0],.5),lerp(N[1],hd[1],.5),3.9],[hd[0]+1,hd[1],3.6]],m);petSkin(g,m,petUn.o,W,petUn.c);hoof(f1[2][0],f1[2][1]);hoof(b1[2][0],b1[2][1]);
// a garland of blossoms around the neck
const c0=B(-16,-1.6),c1=B(-7.4,-5);for(let j=0;j<=12;j++){const u=j/12;g.rect(lerp(c0[0],c1[0],u),lerp(c0[1],c1[1],u)+sin(u*PI)*3.6,1,2,'#6fcf97')}for(let j=0;j<4;j++){const u=(j+.4)/3.8;flo(g,lerp(c0[0],c1[0],u)+.5,lerp(c0[1],c1[1],u)+sin(u*PI)*3.6+.8,['#ff86b0','#ffb3d1','#c39bf5'][j%3])}
// mane, from the ears down the neck
petHair(g,[0,1,2,3,4,5].map(i=>{const u=i/5,x0=lerp(hd[0]+2.6,N[0]+2.8,u),y0=lerp(hd[1]-6.4,N[1]-1.6,u),L=14.5-Math.abs(i-2)*.8-(i>4?2:0),a=-.12+u*.42-k*.25;return[0,.33,.66,1].map(v=>[x0+cos(a+v*.8)*L*v+sin(wv*1.1-v*3+i*.5)*v*1.4,y0+sin(a+v*.8)*L*v+cos(wv-v*3.2+i*.6)*v*1.5,2.4-v])}),petMane);
// head
const X=round(hd[0]-8),Y=round(hd[1]-7);
spr(g,X-1,Y-8,'g/gG/.HG/.gGg/..HGG/..gGHg/...gGGg/...gHGGg/....gGGg',petUn);
spr(g,X,Y,'.........oo/........oWWo/....oooooWPo/...oWWWWWWWPo/..oWWWWWWWWWWo/..oWWWWWWWWWWo/.oWWWWWWWWWWWo/.oWWWWWWWWWWWo/oWWWWWWWWWWWco/oWWWWWWWWWWcco/oWnWWWWWWWcco/.oWWWWWWcooo/..ooooooo',petUn);
g.rect(X+6,Y+9,3,1,petUn.P);
if(t%67>63||r>.75){g.rect(X+4,Y+6,3,1,K);g.set(X+3,Y+7,K);g.set(X+7,Y+7,K);g.set(X+8,Y+6,K)}else spr(g,X+3,Y+4,'.KKKK/KWWKKK/KWKKK/KKKlK/.KlvK',petUn);
// forelock
petHair(g,[0,1,2].map(i=>[[X+9,Y+1+i*.4,1.6],[X+6.4-i*1.6,Y+1.8+i*.3,1.6],[X+4-i*1.5+sin(wv+i)*.5,Y+3.8+i*.9,.9]]),['#ff9cc4','#ffe891','#a5d8ff']);
petPut(s,g);return[X-1,Y-8]};
look('pet:unicornpet',{fx(s,q,t,i,G_,r){r=cl(r);const [hx,hy]=petUni(s,t,r);
// light from the horn, sparkles over the meadow
star4(s,hx,hy,'#fff3b8',r>.4?4:(t>>2)%4?2:3,1);if(r>.1)for(let n=0;n<12;n++){const a=n/12*tau+t*.05,d=7+r*16+(n%2)*4;for(let e=0;e<3+r*4;e++)s.back(hx+cos(a)*(d+e),hy+sin(a)*(d+e),n%2?'#ffe891':W)}
for(let n=0;n<30;n++){const X=((n*47)%131)-36,Y=((n*29)%50)-4,w=(t+n*7)%24;if(w<8+r*14)star4(s,X,Y-r*4,['#ffd257','#ff9cc4','#cbb0ff','#8fd0ff'][n%4],w>2&&w<6?2:1,1)}
for(let n=0;n<26;n++){const X=((n*53)%134)-38,Y=GR+6+((n*7)%12);if(n%4)flo(s,X,Y,['#ff86b0',W,'#cbb0ff'][n%3],'#ffc94d',1);else tul(s,X,Y+1,['#ff8fbd','#c9acff','#ffb072'][n%3])}
for(const [x,y,z] of [[-24,GR-5,6],[-15,GR-2,5],[90,GR-5,6],[99,GR-2,5]])puff(s,x,y,z);
for(const [x,y,z] of [[6,3,4],[60,1,4.4],[-28,8,4]])puff(s,((x+t*.04+45)%150)-45,y,z);
const cx=42,cy=GR+4,C=['#ffb0d0','#ffd3b0','#fff0a8','#bff2d4','#b8e0ff','#d8c6ff'],C2=['#ffe3ee','#fff0e0','#fffbe0','#e8fcef','#e6f5ff','#f3ecff'],sw=fr(t*.012),R2=r*62;
s.all((x,y)=>{const a=GR-1+round(sin(x*.08+1)*1.6);if(y>=a){if(y===a)return'#e6fbe4';if(r>.05){const u=(x-58)/1,v=(y-GR-3)*2.6,d=u*u+v*v;if(d<R2*R2&&d>(R2-4)**2)return'#e9ffd9'}return(x*5+y*3+400)%13<2?'#93dfae':(x+y*2+400)%9<1?'#cdf5cf':'#aeeac0'}
const h=GR-9+round(sin(x*.055+2)*4);if(y>=h)return y<h+2?'#e4f9e6':'#cdf3d6';
const X=x-cx,Y=y-cy,D=X*X+Y*Y;if(D>=1600&&D<2830){const b=5-((Math.sqrt(D)-40)/2.2|0);if(b>=0)return Math.abs(Math.atan2(-Y,X)/PI-sw)<.02+r*.05?C2[b]:C[b]}
return skyP(x,y,['#c4dcff','#dcd4ff','#ffdcec','#fff2e2'],GR-6)})},x:-8,r:79,crest:'#ff9cd0'});
// ---- more small friends: mochi bounces, the guinea pig nibbles, the bunny hops with its ears up, the koala hugs a branch, the sheep sleeps in the air,
// a kitten lives in a teacup, the lovebirds cuddle, the otter juggles a shell
const petMo={o:'#e58fb0',W,p:'#ffd0e0',P:'#ffbdd3',w:'#fff6fa',s:'#f8cbdb',r:'#e0608f',R:W,y:'#ffc94d',m:'#c9487f',b:'#ff9cc0'};
look('pet:mochi',{fx(s,q,t,i){const f=t%24,k=i>=9&&i<21?(i-9)%6:f<12?f>>1:9,z=[1,0,2,2,0,1][k]||0,up=[0,1,4,4,1,0][k]||0,y=GR+3-up,x=52;
spr(s,x-(z===1?1:0),y-[15,14,16][z],['///.....ooooooooo/...oopppppppPoo/..oWWppppppppPPo/.oWWppppppppppPo/.oWpppppppppppPo/oWpppppppppppppPo/opppppppppppppPPo/owppppppppppppPPo/owwwppppppppppwso/owwwwwwwwwwwwwwso/.owwwwwwwwwwwwso/..ooossssssssoo','///.......oooooooo/...ooooppppppppoo/..oWWWpppppppppPPo/.oWWpppppppppppppPo/oWWppppppppppppppPo/oWpppppppppppppppPo/oppppppppppppppppPo/owwpppppppppppppwso/owwwwwwwwwwwwwwwwso/.owwwwwwwwwwwwwwso/..ooosssssssssooo','///.....oooooo/...ooppppppoo/..oWppppppppPo/..oWppppppppPo/.oWWpppppppppPo/.oWppppppppppPo/.oWppppppppppPo/.opppppppppppPo/.owpppppppppPPo/.owwppppppppwso/.owwwwwwwwwwwso/..owwwwwwwwwso/...ooosssssoo'][z],petMo);
spr(s,x+[4,4,2][z],y-[17,16,18][z],petDaisy,petMo);const e=y-[8,7,9][z],X=x+(z===2?-1:0);petEyes(s,X+4,e,7,petZ(t,61,i)||z===1);s.rect(X+2,e+3,2,1,petMo.b);s.rect(X+13,e+3,2,1,petMo.b);s.set(X+7,e+2,petMo.m);s.set(X+9,e+2,petMo.m);s.set(X+8,e+3,petMo.m)},x:-7,r:71});
const petGp={o:'#a5673f',i:'#d9b496',b:'#c98452',B:'#e3aa78',a:'#ffdcae',A:'#fff0cf',W:'#fffaf2',s:'#efdac6',h:'#ff9cb0',H:'#f07f96',n:'#ff8fa8',m:'#a5673f',p:'#ffb3c4',f:'#ff9cb0',g:'#4fae74',G:'#9be3a2'};
look('pet:guineapig',{fx(s,q,t,i){const x=50,y=GR+3-16,c=(t+30)%44,e=c<30?c>>3:0,w=c<30&&t%2;
spr(s,x,y,'......o.oo/.....oWooWooo/...oobbWWaaaaooooo/..oBBbbWWaaaaabbbboo/.oBBbbbWWaaaaaabbbbbo/ohhbbbbWWaaaahhbbbbbbo/ohHbbbbWWaaaahHWWbbbbo/.oobbbWWWWaaaooWWWWWWo/.obbbbWWWWaaaaoWWWWWWo/.oppbWWnnWWappoWWWWWso/.oWWWWWWWWWWWWoWWWWWso/.osWWWWmmWWWWsoWWWWsso/..osWWWWWWWWsoWWWWsso/...ooossssooooossssoo/.....ff.ooff..ooffo',petGp);
if(e<4)spr(s,x-3,y+10+w,['...gggg/.ggGGGGgg/gGGGggggggm/.ggGGGGgg/...gggg','....ggg/...gGGGgg/...GGggggg/...gGGGgg/....ggg','/......ggg/.....GGgggm/......gGg/.......g','//.......gggm/........g/'][e],petGp);
petEyes(s,x+3,y+6,7,petZ(t,53,i))},x:-7,r:73});
const petBun={o:'#e08cae',i:'#f6c6d8',W,p:'#ffc4d9',c:'#f7e0ea',n:'#ff6f9f',m:'#e08cae'};
look('pet:bunny',{fx(s,q,t,i){const h=i>=11&&i<19?i-11:t%50-41,k=h>=0?[0,2,4,5,4,2,0,0][h]||0:0,x=51,y=GR+3-20-k,u=k>2,n=t%6<2;
spr(s,x,y,(u?'......oooooo/.ooooooWWWWoooooo/oWWWWoWWWWWWoWWWWo/oWppioWWWWWWoippWo/oWppiWWWWWWWWippWo/.oooiWWWWWWWWiooo/...oWWWWWWWWWWo/...oWWWWWWWWWWo/...oWWWWWWWWWWo/...oWppWWWWppWo/...oWWWWWWWWWco/....oWWWWWWWco/.....ocWWWWco':'......oooooo/....ooWWWWWWoo/..ooWWWWWWWWWWoo/.oWWiWWWWWWWWiWWo/.oWWiWWWWWWWWiWWo/oWWiWWWWWWWWWWiWWo/oWpiWWWWWWWWWWipWo/oWpiWWWWWWWWWWipWo/oWpiWWWWWWWWWWipWo/oWpipppWWWWpppipco/oWpoWWWWWWWWWWopco/.oooWWWWWWWWWWooo/....oicWWWWcio')+'/....oWWWWWWWWo/...oWWWWWWWWWWo/..oWWWWWWWWWWWco/..oWWWWWWWWWWccooo/..oWWiWWWWWiWWcWWo/..oWWiWWWWWiWWcWco/...ooooooooooooooo',petBun);
spr(s,x+4,y+12,petBowS,petBow);petEyes(s,x+5,y+6,6,u||petZ(t,59,i),'#d9b0e0');s.rect(x+8,y+9-(n&&!u?1:0),2,1,petBun.n);s.set(x+7,y+10,petBun.m);s.set(x+10,y+10,petBun.m);s.rect(x+8,y+11,2,1,petBun.m)},x:-7,r:70});
const petKo={o:'#8a78b8',i:'#a898cf',a:'#c0b4e0',A:'#dcd4f2',c:'#a99bd0',l:'#f7f2ff',p:'#ffb3d1',n:'#5e4a86',N:'#8a78b8',b:'#a8683c',B:'#d9a074',g:'#3f9a7f',G:'#8fdcc0',H:'#c9f3e2',m:'#7a68a8'};
look('pet:koala',{fx(s,q,t,i){const x=51,y=GR+3-19,b=(t>>4)%2;
spr(s,x-3,y+9,'...gg/..gHGg.gg/..gGGggHGg/.gggggbGGg/gHGg.bBbg/gGGg.gbBbb/.gg.gHGbBBbb/....gGGgbbBBbb/.....gg..obbBBbb/........oaaobbBBo/........oooo..oo',petKo);
spr(s,x+11,y+15,'.oo/oaao/oaao/.oo',petKo);
spr(s,x,y,'..ooo.........ooo/.oaaao.......oaaao/oaplaaooooooaalpao/oappaaAAaaaaaappao/oaapaAAaaaaaaapaao/.oaaaAaaaaaaaaaao/..ooaaaaaaaaaaoo/...oaaaannaaaaco/...oaaaannaaaaco/...oppaannaappco/...ocaaannaaacco/....occaaaacccoo/.....oooooooooaco/....oaallllllaaaco/...oaaallllllaaaco/...oaaallllllaaaco/...oaaallllllaacco/...ooacclllccaccoo/....oooooooooooo',petKo,1);
petEyes(s,x+5,y+5,6,petZ(t,77,i));s.set(x+8,y+7,petKo.N)},x:-7,r:70});
const petSh={o:'#a3aeea',W,c:'#dbe3ff',C:'#c6d2fb',i:'#e6aab4',f:'#ffe9df',F:'#ffd9cf',p:'#ffa9c0',m:'#d98aa0',h:'#ffcfc6',H:'#ffe6e0',l:'#c3b2f0',L:'#9a86d8',K};
look('pet:cloudsheep',{fx(s,q,t,i){const x=48,y=18+round(sin(t*.16)*2),w=(t>>3)%2,g=new G(26,22,0,0),m=g.disc(g.mask(),13,10,9,6.4);
for(let n=0;n<9;n++){const a=n*tau/9+.17;g.disc(m,13+cos(a)*8.4,10+sin(a)*5.7,3.9,3.7)}g.lay(m,petSh.o,W);for(let e=0;e<m.length;e++)if(g.c[e]===W&&(!m[e+g.w*3]||!m[e+2]))g.c[e]=petSh.c;
for(const [X,Y,a] of [[7.5,3.6,.4],[13.6,2.8,.4],[19.4,5.4,.4],[13,8,.2],[19,11,.3],[13.4,13,.2]])for(let b=a;b<a+2.3;b+=.4)g.set(X+cos(b)*2.3,Y+sin(b)*2,petSh.c);
spr(g,0,6,'...iiiiiiii/..iWWiWWiWWi/hiWWWfWWfWWFi/HhffffffffffFi/hhffKfKfKfKfFi/.ifffKfffKffFi/.ippfffmmffppi/..iffffffffFi/...iiFFFFFii/.....iiiii',petSh);
petPut(s,g,x,y);
spr(s,x+6,y+18,w?'.lL..lL...lL..lL/lL...L....L...lL':'.lL..lL...lL..lL/..L..lL...lL..L',petSh);
for(let n=0;n<2;n++){const u=fr(t*.014+n/2),X=x+17+u*6+sin(u*9)*1.4,Y=y-3-u*14;spr(s,X,Y,u<.4?'zzz/.zz/zz./zzz':'zzzz/..zz/.zz./zz../zzzz',{z:u<.75?'#9a78e0':'#cdb0ff'},1)}},x:-7,r:74});
const petCup={g:'#ffc94d',h:'#fff0b0',o:'#d987a8',W,c:'#f9dbe7',C:'#efc3d5',r:'#ff7fab',R:'#ffd257',l:'#b48cf5',G:'#7fd09a',S:'#ffe3ee',T:'#ffc4d9',t:'#d99a6c',u:'#c07f58'},petCat={o:'#c46a2b',a:'#ffb873',L:'#ffdcb0',s:'#ea8f42',p:'#ff8fa8',n:'#ff6f8f',m:'#c46a2b',w:'#fff3e2'};
look('pet:teacupcat',{fx(s,q,t,i){const x=50,y=GR+3-13,f=i>=9&&i<21?30:(t+20)%72,u=f<8?11:f<14?9:f<17?6:f<20?2:f<56?0:f<59?3:f<62?7:11,v=petTop(s,y+1);
if(u<3)for(const X of [2,11])spr(s,x+X,y-1,'.oo/owwo/owwo/.oo',petCat);
spr(s,x,y,'//ggghhhhgggggggggg/oWWWWWWWWWWWWWWWco/oWWWWWWWWWWWWWWcCoooo/oWWrWWWWrWWWWlWcCo..oo/oWrRrWWrRrWWlRlcCo...o/.oWrGWWWrGWWWlGcCo..oo/.oWGWWWGWWWWGWcCooooo/..oWWWWWWWWWWccCo/...ooWWWWWcccCoo/.ooooooooooooooooo/oSSSSSSSSSSSSSSTTTo/.ooooooooooooooooo',petCup);
petEyes(v,x+5,y-6+u,6,petZ(t,59,i));
spr(v,x+1,y-12+u,'..o..........o/.oao........oao/.oapo......opao/.oappoooooopapo/.oaaaasasasaaso/oaLLaasasasaaaso/oaLaaaaaaaaaaaso/oaaaaaaaaaaaaaso/oappaawnnwaappso/.oaaawwmmwwaaso/..oaaawwwwaaso/...oaawwwwaso/..oaaaaaaaaaso',petCat,1);
spr(s,x+1,y,'.uuuuuuuuuuuuu/uttttttttttttto',petCup,1)},x:-7,r:73});
const petLb=[{o:'#c9566f',a:'#ff9fb0',L:'#ffcfd6',f:'#fff0e2',F:'#ffe0c8',w:'#f47c94',W:'#ffb6c2',p:'#ff8fa8',b:'#ffa94a',B:'#e8843a',c:'#ffd9c0',t:'#e8657f'},{o:'#3f9a84',a:'#93dfc4',L:'#c9f5e4',f:'#ffdcbf',F:'#ffc79c',w:'#5fc4a4',W:'#a9ecd3',p:'#ff8fa8',b:'#ffa94a',B:'#e8843a',c:'#fff3bf',t:'#8f7fe0'}],petPerch={b:'#a8683c',B:'#d9a074',L:'#f0c79c',g:'#4fae74',G:'#9be3a2'};
look('pet:lovebirds',{fx(s,q,t,i){const x=50,y=GR+3-23,f=t%56,ch=i>=9&&i<21,c=ch||f>=12&&f<42,k=c?1:0,B='...oooo/.ooaaaaoo/.oLLaaaaao/oLLaaaffffo/oaaaafffffo/oaaafffffbb/oaaafffffbB/oaaaappffo/owwaaaccco/owWwaaccco/owwWwaccco/.owwwwacco/.oowwwwoo/..ttooBB/..tt/.ttt/.tt';
spr(s,x+k,y+2,B,petLb[0]);spr(s,x+12-k,y+2,B,petLb[1],0,1);
for(const [X,d] of [[x+6+k,0],[x+15-k,1]])if(c)spr(s,X-(d?0:1),y+7,'.kk./k..k',{k:K});else{s.rect(X,y+6,2,3,K);s.set(X+(d?0:1),y+6,W)}
for(const [X,d] of [[5,'#ff86b0'],[11,W],[17,'#c39bf5']])flo(s,x+X,y+18+(X===11?1:0),d);
spr(s,x-2,y+16,'.gg.bbbbbbbbbbbbbbbbb.gg/gGGgLLLBBBBBBBBBBBBBBgGGg/.ggbBBBBBBBBBBBBBBBBBbgg/...bbbbbbbbbbbbbbbbbbb/...........bBb/...........bBb/..........bbBbb',petPerch,1);
if(c){const u=ch?1:cl((f-12)/5);if(u>.3)hrt(s,x+11.5,y-2-round(sin(t*.4)*.6)-(ch?1:0),'#ff5c93',u<1?0:u<1.01&&ch?2:1);if(ch||f>24)for(const [X,d] of [[x+3,0],[x+20,5]]){const v=fr((t+d)*.07);hrt(s,X+sin(v*6),y+1-v*9,v<.6?'#ff8fb8':'#ffc4d9',0,1)}}},x:-7,r:74});
const petOt={o:'#7f4a35',a:'#b57a52',A:'#d8a277',s:'#99603f',w:'#ffeace',W:'#fff6e8',n:'#5a2f38',m:'#7f4a35',p:'#ff9cb0',q:'#ff86b0',Q:'#ffd3e2',k:'#c9487f'};
look('pet:otter',{fx(s,q,t,i){const x=52,y=GR+3-20,T=t%28,d=T<14,u=(T%14)/13,X=d?u:1-u,h=round(68*u*(1-u)),L=u>0&&(d?u<.2:u>.8),R=d?u>.8:u<.2&&u>0;
spr(s,x+round(lerp(-5,13,X)),y+6-h,'..kkk/.kqQqk/kQqQqQk/kQqQqQk/.kqkqk',petOt);
spr(s,x,y,'..oo.......oo/.oasooooooosao/.oaaaaaaaaaaao/..oaAAaaaaaao/.oaAAaaaaaaaso/.oaAaaaaaaaaso/.oaaaaaaaaaaso/.owwwaaaaawwwo/owwwwwnnnwwwwwo/oppwwwwnwwwwppo/.owwwwmwmwwwwo/..oowwwwwwwoo/...oaawwwaaso/..oaaWwwwwaaso..oo/..oaaWwwwwaaso.oaao/..oaaWwwwwaaso.oaso/..oaaawwwaaassoaaso/..osaaaaaaasssaaso/.oAAsoooosAAosssoo/.oooo....oooooooo',petOt);
spr(s,x-3,y+10+(L?1:0),'.oo/oAAo/oaaao/.oaaao/..oaao/...oo',petOt);
spr(s,x+11,y+10+(R?1:0),'...oo/..oAAo/.oaaao/oaaao/oaao/.oo',petOt);
petEyes(s,x+3,y+4,7,petZ(t,73,i))},x:-7,r:73});
// Seahorse: sways and blows bubbles; a cheer brings a swirl of bubbles and light around Berry
const petHr={o:'#d9608f',a:'#ffa9cc',A:'#ffd6e7',s:'#f782ae',w:'#fff5e0',v:'#ffdfa8',g:'#e0982a',G:'#ffd257',H:'#fff3b8',p:'#ff7fa8',K,W,l:'#b48cf5'};
const petBub=(s,x,y,r,b=1)=>{if(r<1){b?s.back(x,y,'#8fd0ff'):s.set(x,y,'#8fd0ff');return}spr(s,x-r,y-r,r<2?'.b./bWb/.b.':'.ccb./cWW.b/cW..b/c...b/.bbb.',{c:'#a5dcff',b:'#6fb8ee',W},b)};
look('pet:seahorse',{fx(s,q,t,i){const x=52+round(sin(t*.13)*1.2),y=GR+3-32+round(sin(t*.21)*1.8),f=(t>>1)%2,n=i-8;
if(n>=0&&n<=12)for(let k=0;k<72;k++){const u=k/72,a=u*7+(k%2)*PI-n*.5,R=(12+u*17)*(1+max(0,n-7)*.05),X=q.x+cos(a)*R,Y=GR+4-u*56+sin(a)*R*.24;if(u>n/4||u<(n-6.4)/6)continue;const F=sin(a)>0&&(Y>q.y+9||Y<q.y-14),z=k%6;z<2?petBub(s,X,Y,n<11?2:1,!F):z<4?petBub(s,X,Y,z-2,!F):star4(s,X,Y,k%4?'#ffd257':'#ff9cc4',n<11&&z<5?2:1,!F)}
spr(s,x,y,'.......g..g..g/......gGg.G.gGg/......gGGgGgGGg/......gHGGGGGGg/.....oooooooooo/....oAAAaaaaaaao/...oAAaaaaaaaaaao/...oAaaaaaaaaaaso/...oaaaaaaaaaaaso/.oooaaaaaaaaaaaso/oAAaaaaaaaaaaaaso/oaaaaaaaapppaasso/.oooooaaaaaaasso/......ooooaaaso/........oaaaaso/.......owaaaaso/......owwwaaaaso/.....owvvvaaaaso/.....owwwwaaaaso/.....owvvvaaaaso/.....owwwwaaaaso/......owvvaaasso/......owwwaaaso/.......owaaasso/........oaaaso/..oooo..oaaaso/.oAaaao.oaaso/oAassaaoaaaso/oaso.oaaaaso/oasoo.oaasso/.oaao..ooo/..oo',petHr);
spr(s,x+16,y+8,f?'..gg/.gGg/gGHG/gGGg/.gGg/..g':'.gg/gGGg/GHGg/gGGg/.gg/',petHr,1);
spr(s,x+15,y+16,f?'..gg/.gGGg/gGHGg/GGGg/GHGGg/gGGg/.gGGg/..gg':'.gg/gGGg/GGHGg/GGGg/GHGg/GGGg/gGg/.g',petHr,1);
if(petZ(t,61,i))petEyes(s,x+6,y+7,99,1);else spr(s,x+5,y+6,'..KKK/KKWWK/.KKWK/.KKKK/..KK',petHr);
for(let k=0;k<4;k++){const u=fr(t*.022+k*.27),X=x-2+sin(u*8+k)*1.6-k%2*3,Y=y+8-u*22;petBub(s,X,Y,u<.3?0:u<.7?1:k%2?2:1)}},x:-8,r:74,crest:'#8fd0ff'});
// ---- Swan princess: a silver lake at night. r opens her wings, lifts her out of the water and sends rings of light over the lake
const petSwC={o:'#9a84d6',i:'#cfbff2',c:'#e8defa',b:'#ff9a78',B:'#e0705c',n:'#6a3f7a',g:'#d9922e',G:'#ffd257',H:'#fff6c9',r:'#ff6fa0',p:'#ffb9d3',W};
// a feather from its root: angle a, length L, half width H, round at the tip
const petFeP=(x,y,a,L,H)=>{const P=[],c=cos(a),d=sin(a);for(const e of [-1,1])for(let n=0;n<=7;n++){const u=e<0?n/7:1-n/7,b=H*Math.pow(max(0,sin(PI*Math.pow(u,1.7))),.8)*e;P.push([x+c*L*u-d*b,y+d*L*u+c*b])}return P};
const petIn=(g,q,f)=>{const b=q.b;for(let y=b[1];y<=b[3];y++)for(let i=y*g.w+b[0],e=y*g.w+b[2];i<=e;i++)if(q[i])f(i)};
// feathers in one outline O, each with a soft edge I of its own
const petFan=(g,F,O,I,Z)=>{const Q=F.map(p=>g.poly(g.mask(),p));if(O){const m=g.mask();for(const q of Q){petIn(g,q,i=>{m[i]=1});m.b=[min(m.b[0],q.b[0]),min(m.b[1],q.b[1]),max(m.b[2],q.b[2]),max(m.b[3],q.b[3])]}g.lay(m,O,Z)}for(const q of Q){const d=g.dist(q);petIn(g,q,i=>{if(g.c[i]!==petSwC.o&&g.c[i]!=='#a994de')g.c[i]=d[i]<=1?I:Z})}};
const petFold='...............oooo/............oooWWWWo/.........oooWWWWWWWWo/......oooWWWWWWWiWWWWo/....ooWWWWWWWWWWWiWWWo/...oWWWWWWWWWiWWWWiWWWo/..oWWWWWWWWWWWiWWWWiWWo/..oWWWWWWWWWWWWiWWWWiWWo/.oWWWWWWWWiWWWWWiWWWWooo/.oWWWWWWWWWiWWWWWiWWWWWo/.oWWWWWWWWWWiiWWWWiiWWoo/..oWWWWWWWWWWWiiWWWWWWWo/..oWWWWWWWWWWWWWiiWWoooo/...ooWWWWWWWWWWWWWWWWWo/.....ooWWWWWWWWWWWoooo/.......oooooWWWWWWo/............oooooo',petSwan=(s,t,r)=>{const g=new G(58,66,-32,16),k=r*r*(3-2*r),up=k*4+sin(t*.13)*.6*(1-k),y0=-up,sw=sin(t*.1),fl=n=>sin(t*(k>.3?.9:.16)+n)*(k>.3?.05:.025);
const fan=(n,x,y,a,b,L)=>{const F=[];for(let j=0;j<n;j++){const u=j/(n-1);F.push(petFeP(x,y-u*2,lerp(a[0]+u*a[1],b[0]+u*b[1],k)+fl(u*2),L(u),lerp(3.3,3.9,k)))}return F};
const rest=k<.1,ff=rest?round(fl(0)*14):0;if(rest)spr(g,54,round(20.4+y0)+ff,petFold,{o:'#a994de',W:'#f1eafe',i:'#d8caf5'});else petFan(g,fan(6,59,34+y0,[-.55,-.5],[-2.62,1.05],u=>lerp(17+sin(u*PI)*3,20+sin((u*.75+.2)*PI)*8,k)),'#a994de','#d8caf5','#f1eafe');
// tail
let m;for(const [a,L] of [[-.55,11],[-.8,10],[-.28,10]]){m=g.poly(g.mask(),petFeP(70,38+y0,a,L,2.8));g.lay(m,petSwC.o,petSwC.c)}
// body and neck share one outline
const nk=[[56,39+y0,5.2],[52,34+y0,4.4],[lerp(51.4,52.6,k)+sw*.2,27+y0,3.3],[lerp(54.4,53.4,k)+sw*.4,20.5+y0-k*1.4,2.7],[52.6+sw*.5,15+y0-k*2.4,2.7],[49.6+sw*.5,13.6+y0-k*2.8,2.8]],hx=round(48+sw*.5),hy=round(14.4+y0-k*2.8);
m=g.poly(g.mask(),blob([[51,37+y0],[53,44+y0],[60,49+y0],[68,48.6+y0],[75,42+y0],[76,37+y0],[70,34+y0],[61,33+y0]]));petSt(g,nk,m);g.disc(m,hx+.6,hy+.4,4.4,3.7);petSkin(g,m,petSwC.o,W,petSwC.c);
// near wing: folded, or long feathers with a smooth shoulder over their roots
if(rest)spr(g,56,round(25+y0)+ff,petFold,petSwC);else{petFan(g,fan(6,59,37+y0,[.02,-.68],[-.4,-1.22],u=>lerp(16+sin(u*PI)*4+u*1.5,20+u*6+sin((u*.9+.1)*PI)*4,k)),petSwC.o,petSwC.i,W);
petFan(g,[petFeP(57,37.6+y0,lerp(-.3,-.95,k),lerp(12,14.5,k),lerp(5,5.6,k))],0,petSwC.i,W);g.fill(g.disc(g.mask(),59.4,lerp(37,35.4,k)+y0,3.8,3.4),W)}
// head: beak, eye, blush and crown
spr(g,hx-8,hy-1,'....nn/.bbbnn/bbbbb/.BBB',petSwC);
if(r>.3||t%61>57){g.rect(hx-1,hy-1,2,1,K);g.set(hx-2,hy,K);g.set(hx+1,hy,K)}else{g.rect(hx-1,hy-2,2,3,K);g.set(hx,hy-2,W);g.set(hx+1,hy-3,K)}g.rect(hx+1,hy+1,2,1,petSwC.p);
spr(g,hx-3,hy-9,'...G/G..H..G/Gg.G.gG/GGGrGGG/GHGGGGg/ggggggg',petSwC);
// the lake closes around her
for(let y=GR+2;y<GR+6;y++)for(let x=44;x<84;x++)if(g.get(x,y))g.set(x,y,y===GR+2?(x+(t>>2))%5?'#f6f1ff':'#d9ccf7':null);
petPut(s,g)};
look('pet:swanprincess',{fx(s,q,t,i,G_,r){r=cl(r);petSwan(s,t,r);const V=GR-10,mx=40;
// feathers that rise and turn
for(let n=0;n<14;n++){const u=fr(t*(.008+r*.02)+n*.139),X=((n*41)%104)-14+sin(u*7+n)*4,Y=GR+4-u*52;if(n<5||r>.12)spr(s,X,Y,['.W/WW/Wi','WW./.Wi','i./WW/.W'][(n+(t>>3))%3],{W,i:'#e2d3fb'},1)}
// water lilies
for(const [x,y,z] of [[-28,57,1],[-6,60,0],[14,58,1],[33,61,0],[50,57,0],[83,59,1]]){const X=x+round(sin(t*.07+x)*.6);if(z)spr(s,X-3,y-4,'...p/.p.P.p/pPpPpPp/.PPyPP',{p:'#ff9cc4',P:'#ffe0ec',y:'#ffd257'},1);spr(s,X-5,y,'.gGGGGGGGg/gGGGggGGGGg/.ggggggggg',{g:'#5fb99a',G:'#9be3c4'},1)}
// rings of light over the water
const ring=(R,c,w)=>{for(let a=0;a<tau;a+=1/(R+4))s.rect(63+cos(a)*R,GR+3+sin(a)*R*.26,w,1,c,1)};
for(let n=0;n<3;n++){const u=fr(t*.02+n/3);if(n<1||r>.08)ring(13+u*(16+r*52),u<.5?W:'#e6dcff',2)}
// her light on the water
for(let y=GR+4;y<GR+13;y++){const w=11-(y-GR-4)*.9+sin(y*2+t*.2)*1.6;if((y+(t>>3))%3)s.rect(64-w,y,w*2,1,'#d6c9f7',1)}
// stars, the moon and a castle on the far shore
for(let n=0;n<34;n++){const X=((n*59)%136)-40,Y=((n*31)%38)-8;if(n%5)s.back(X,Y,(t+n*5)%40<4?'#fff3b8':W);else if((t+n*4)%36<26)star4(s,X,Y,'#fff3d6',(t+n*4)%36<9?2:1,1)}
spr(s,-25,V-19,'......r/.....ro....r/.....o....ro/....ooo...o....r/...ooooo.ooo..ro/....ooo.ooooo.o/.r..oyo..ooo.ooo/ro..ooo..oyoooooo/o...ooo.oooooooo/oo..oyooooooooyo/ooo.oooooooooooo/oyooooooyooooyoooo/oooooooooooooooooo/ooyoooyooooyooooyo/ooooooooooooooooooo/ooooooooooooooooooo',{o:'#a893e0',y:'#fff0b0',r:'#ff9cc4'},1);
s.disc(mx,7,15,'#fff6e0',1);s.disc(mx,7,17.4,'#f3dff2',1);
s.all((x,y)=>{if(y>=V){const v=y-V,w=2+v*.34+((y*7)%5-2)*1.3;if(!v)return'#efe6ff';if(abs(x-mx+((y*5)%3-1))<w&&(y+(t>>3))%3)return v<9?'#fff3dc':'#ffeccf';if((x*3+y*11+(t>>2)+600)%29<4&&y%2)return'#e6dcff';return v<7?'#c5b6f2':v<17?'#b8a7ec':'#ab99e5'}
if(y>V-9){const h=V-4-round(sin(x*.07+.6)*2.4+sin(x*.19)*1.2);if(y>=h)return y<h+1?'#b5a0e6':'#a28bda'}
return skyP(x,y,['#b7a3ea','#c9b3f1','#e2c6f1','#f9d9e8'],V)})},x:-9,r:80,crest:'#cdb0ff'});
// ---- friends that come with a medal: poodle, sloth, dolphin, squirrel, narwhal, pony, panda and the blossom fawn
const petPo={o:'#d9608f',i:'#f7a9c6',a:'#ff9cc4',L:'#ffcfe2',s:'#f782ae',w:'#ffe4ee',c:'#ffcadd',n:'#8a2f5a',m:'#d9608f',p:'#ff9cb8',v:'#9a78e0',V:'#cdb0ff',g:'#ffd257'};
look('pet:poodle',{fx(s,q,t,i){const x=50,y=GR+3-21,w=[0,1,2,1][(i>=9?t:t>>1)%4];
spr(s,x,y,'......ooooo/....ooLLaaaoo/...oLLLaaaaaao/...oLLaaaaaaso/...oaaaaaaaaso/.oooiaaaaaasiooo/oLaaoaaaaaaaoaaao/oLaaoasaasasoLaso/oaaaowwwwwwwoaaso/oaaaowwwwwwwoaaso/oaaaowwwwwwwoaaso/osaaoppwwwppoasso/.osoocwnnnwcoosso/..o..oocmcoo..oo/....oVvvgvvvo/...oLLaaaaaaao/...oLaaaaaaaso/...osaaaaaasso/...oowwowowwoo/..oaaaaoaaaaso/..osaasosaasso/...oooo.ooooo',petPo);
spr(s,x+13+w,y+11-(w===1?1:0),'..ooo/.oLLao/oLaaao/oaaaso/.ooso',petPo,1);for(let n=0;n<6;n++)s.back(x+13+n*(w+2)/6,y+19-n*.8,petPo.o);
petEyes(s,x+5,y+8,5,petZ(t,61,i))},x:-7,r:72});
const petSl={o:'#94694a',a:'#cfa77f',A:'#e6c8a5',s:'#b58a64',f:'#fff0da',F:'#f3d9b8',e:'#b07d5a',n:'#6a4034',m:'#94694a',p:'#ffa9b8',b:'#9a6340',B:'#c98f66',r:'#f06a98',R:'#ffd3e2',y:'#ffc94d',k:'#7a5038'};
look('pet:sloth',{fx(s,q,t,i){const x=50,y=22,w=round(sin(t*.09)*1.4),z=t%74>50;
for(const X of [2,14])spr(s,x+X,y-1,'k.k.k/oaaao/oAaao/oaaso',petSl);
spr(s,x-1,y+1,'.bbbbbbbbbbbbbbbbbbbbbb/bBBBBBBBBBBBBBBBBBBBBBBb/.bbbbbbbbbbbbbbbbbbbbbb',petSl,1);
for(let j=3;j<9;j++){const o=round(w*j/9);spr(s,x+2+o,y+j,'oaaao',petSl);spr(s,x+14+o,y+j,'oaaso',petSl)}
spr(s,x+w,y+5,'......ooooooooo/.....oaAAaaaaaso/....oaAffffffaaso/...oaaffffffffaaso/..oaafffffffffFaaso/..oaaffffffffffaaso/..oaaffffffffffaaso/..oaeeefffffffeeeso/..oeeeefnnnnffeeeeo/..oeeppffnnfffppeeo/...oaaffmffmffaaso/...osaafffffffaaso/....osaaFFFFaaaso/...oaaAAAAAAaaaso/...oaaAAAAAAAaasso/...oaaAAAAAAAaasso/...osaaAAAAAaassso/....osaaaaaasssoo/....oaAo...oaAso/....oooo...oooo',petSl);
petEyes(s,x+w+5,y+10,8,z?0:2);
spr(s,x+w+10,y+1,petBlos,petSl)},x:-7,r:74});
const petDo={o:'#6f86d8',a:'#a3bcf7',A:'#c4d6ff',L:'#e6eeff',s:'#8ba3ec',w:'#f7faff',m:'#6f86d8',p:'#ff9cc4',b:'#5f9fe0',B:'#9fd2fb',c:'#dcf1ff'};
look('pet:dolphin',{fx(s,q,t,i){const x=48,G0=GR+1,f=i>=9&&i<21?i+8:(t+16)%62,u=f<8?0:f<16?sin((f-8)/8*PI/2):f<38?1:f<46?1-Math.pow((f-38)/8,2):0,up=round(u*13+(u===1?sin((f-16)*.35)*1.2:0)),y=G0-13-up,v=petTop(s,G0+1),wet=f>=8&&f<16||f>=43&&f<51;
for(let n=-14;n<=14;n++){const z=petRt(1-(n/14.5)**2)*3.2,c=(n+(t>>2)+90)%7;for(let j=0;j<=z;j++)s.set(x+12+n,G0+1+j,j>z-1?petDo.b:c<2?petDo.c:petDo.B)}
petEyes(v,x+6,y+6,99,petZ(t,69,i));
spr(v,x,y,'............ooo/...........oao/......ooooooAaoo/....ooLLAAAaaaaaoo/...oLLAAAaaaaaaaaso/..oLAAAaaaaaaaaaaaso/..oAAaaaaaaaaaaaaaaso/.oaaaaaaaaaaaaaaaaaaso/oaaaaaaaaaaaaaaaaaaaso/oaaaaaappwwwwaaaaaaaaso/owwwwwwwwwwwwwwaaaaaaso/.ooowwwwwwoooowwaaaaaso/....ooooooaaaaowwaaaaso/..........oaasoowwaaaso/...........ooo.oowaaaso/................oowaaso/.................oaaso/.................oaaso/................oaaasoo/...............oaaaaaaso/..............oaasooaaso/..............ooo...ooo',petDo,1);
if(wet)for(let n=0;n<8;n++){const k=(f<20?f-8:f-43)/8,d=(n-3.5)*(1.6+k*2);s.back(x+13+d,G0-2-sin(k*PI)*(9-Math.abs(n-3.5)*1.6),n%2?petDo.B:petDo.c);s.back(x+13+d,G0-1-sin(k*PI)*(9-Math.abs(n-3.5)*1.6),petDo.b)}
for(let n=-13;n<=13;n++){const z=petRt(1-(n/14.5)**2)*2.6;for(let j=0;j<=z;j++)s.back(x+12+n,G0-j,j>z-1?petDo.b:(n+j*3+(t>>2)+90)%6<2?petDo.c:petDo.B)}},x:-7,r:76});
const petSq={o:'#94452c',a:'#dd7d4e',L:'#f8b186',s:'#b95c38',w:'#ffeeda',W:'#fff8ee',n:'#5a2f38',m:'#94452c',p:'#ff9cb0',r:'#ff4d6d',R:'#ff9cb0',d:'#c9264b',y:'#fff0b0',g:'#3f9a5f',G:'#8fe09a'};
look('pet:squirrel',{fx(s,q,t,i){const x=50,y=GR+3-20,c=t%26<16?(t>>1)%2:0,w=[0,0,1,1][(t>>3)%4];
spr(s,x,y,'..o....o/.oao..oao/.oaaooaaao/.oLLaaaaaao/oLLaaaaaaaao/oLaaaaaaaaao/oaaaaaaaaaso/oaaaaaaaaaso/owwaaaawwaso/oppwnnwwppoo/.owwmmwwaaooo/..owwwwaaaaso/...owwwaaaaaso/..oawwwwaaaaso/..oawwwwwaaasso/..oawwwwwaaasso/..oaawwwwaaasso/..osaaawaaaasso/.oaasooosaaaso/.oooo..oooooo',petSq);
spr(s,x,y+10-c,'...g.g/..gGgGg/.dgGgGgd/drRrgrrrd/drryrryrd/drrrrrrrd/.dryrrrd/..drrrd/...ddd',petSq);
spr(s,x-2,y+14-c,'.oo.......oo/oaao.....oaa/oaao.....oaa/.oo.......oo',petSq);
spr(s,x+9,y-3+w,'....ooooo/..ooLLaaaoo/.oaLLaaaaaso/.oaLaaaaaaaso/oaaaaaaaaaaso/oaaaaaaooaaso/oaaaaaso.oaso/oaaaaaso..oo/.oaaaaaso/.osaaaaaso/..osaaaaaso/...oaaaaaaso/...oaaaaaaso/...oaaaaaaso/..oaaaaaaaso/..oaaaaaasso/.oaaaaaasso/.oaaaaasso/.osssssoo/..ooooo',petSq,1);
petEyes(s,x+3,y+5,5,petZ(t,57,i))},x:-7,r:73});
const petNa={o:'#6f94d8',a:'#b7d6fb',A:'#d5e8ff',L:'#eef6ff',s:'#96bbf0',w:'#fbfdff',W:'#e6f0ff',m:'#6f94d8',p:'#ffa9cc',g:'#d9922e',G:'#ffd257',H:'#fff3b8',d:'#8fd0ff',D:'#d9f1ff',K};
look('pet:narwhal',{fx(s,q,t,i){const x=48,y=24+round(sin(t*.17)*1.7),f=(t>>3)%2;
spr(s,x,y,'.g/.gG/..HG/..gGg/...HG/...gGgoooooo/....ooAAAAaaaoo/...oALLAAaaaaaaoo/..oALLAAaaaaaaaaao/..oALAaaaaaaaaaaaao/.oAAaaaaaaaaaaaaaaao/.oAaaaaaaaaaaaaaaaaao/.oaaaaaaaaaaaaaaaaaaso/.oppaaaaaaaappaaaaaaso/.owwwwmwwmwwwwwaaaaaso/.owwwwwmmwwwwwwwaaasso/..owwwwwwwwwwwwwwssso/...oowwwwwwwwwwWWsoo/.....ooooWWWWWoooo/.........ooooo',petNa);
spr(s,x+18,y+(f?5:6),f?'oo..oo/oaooao/.oaao/.oaao/oaao/aao':'/oo.ooo/oaoaao/.oaao/oaaso/aao',petNa);
spr(s,x+12,y+14+(f?0:1),f?'oaaso/.oaaso/..oooo':'oaaso/oaaso/.ooo',petNa);
petEyes(s,x+4,y+10,7,petZ(t,65,i));
for(let n=0;n<9;n++){const u=fr(t*.045+n/9),k=(n%3-1)*3.4;s.back(x+12+k*u,y+4-sin(u*PI)*9+u*2,u<.6?petNa.d:petNa.D);if(n%3===1&&u<.7)s.back(x+13+k*u,y+4-sin(u*PI)*9+u*2,petNa.D)}},x:-7,r:73});
const petPy={o:'#a06238',a:'#e3a86f',A:'#f6cc9d',s:'#c98a54',w:'#fff0de',W:'#ffffff',M:'#fff6e0',n:'#f0d3a4',N:'#cfa26a',p:'#ff9cb0',h:'#b98a68',H:'#9a6b52',r:'#ff7fab',y:'#ffc94d',l:'#b48cf5'};
look('pet:pony',{fx(s,q,t,i){const x=47,y=GR+3-23,f=i>=9&&i<21?t%8:t%44-24,k=f>=0&&f<16&&(f>>2)%2===0,w=(t>>3)%2;
spr(s,x,y,'.....oo...oo/.....oao.oao/.....oaMMMao/....oaMMMnMMo/...oaaMMnMMnMo/..oAaaaMMnMMnMo/..oAaaaaMnMMnMo/.oAaaaaaaMnMMnMo/.oaaaaaaaaaMnMMo/.oaaaaaaaaaMMnMMo/owwaaaaaaaaaMnMMo/owwwaappaaaaMMnMoooooo/owwwwaaaaaosMMMnAAaaaao/.oowwwaaoooaaMMnAaaaaaao/...oooooo.oaaaMMaaaaaaso/..........oaaaaaaaaaaaso/..........oaaaaaaaaaaaso/..........oaaaaaaaaaaaso/..........osaaaaaaaaasso/...........oaaaooooaasso',petPy);
if(k){spr(s,x+11,y+20,'ossso',petPy);spr(s,x+7,y+17,'..oooo/.oaaaa/oaaooo/ohho/.oo',petPy)}else spr(s,x+11,y+20,'oaaso/ohhho/ooooo',petPy);
spr(s,x+18,y+20,'oaaso/ohhho/ooooo',petPy);
spr(s,x+16,y+20,'ss/HH',petPy,1);
spr(s,x+22,y+11+w,'.NNN/NMMMN/NnMMMN/.NnMMN/..NMMN/..NnMN/.NnMMN/.NMMN/..NN',petPy,1);
for(const [X,Y,c] of [[8,3,'r'],[11,7,'l'],[13,11,'r']])spr(s,x+X,y+Y,'.c/cyc/.c',{c:petPy[c],y:petPy.y});
petEyes(s,x+4,y+6,5,petZ(t,67,i))},x:-7,r:76});
const petPa={o:'#9c86ba',W,c:'#ece4f6',d:'#5d4066',D:'#80608a',k:'#46304f',e:'#a98dbb',n:'#5d4066',m:'#80608a',p:'#ff9cb0',b:'#4fae74',B:'#a9eba9',g:'#2f8f5b',G:'#7fd68f'};
look('pet:panda',{fx(s,q,t,i){const x=51,y=GR+3-21,c=t%36<22?(t>>2)%2:0;
spr(s,x,y,'.kkk........kkk/kdDdk......kdDdk/kdDdkooooookddDk/kddWWWWWWWWWWddk/.koWWWWWWWWWWok/.oWWWWWWWWWWWWco/oWWeeWWWWWWeeWWco/oWeeeeWWWWeeeeWco/oWeeeeWWWWeeeeWco/oWeeeeWWWWeeeeWco/oWWeeWWnnWWeeWWco/oppWWWmWWmWWWppco/.oWWWWWmmWWWWWco/..ooWWWWWWWWcoo/...kkddddddddk/..kdddWWWWWcddk/..kdddWWWWWWcddk/.kkkkWWWWWWWckkkk/kddddkWWWWWckddddk/kdppdkooooookdppdk/.kkkk........kkkk',petPa);
spr(s,x-5,y+10+c,'.g/gGg/gGGg/.gGgg/..ggGg/...bBbb/....bBBb/.....bBBb/......bBBb/.......bbbb',petPa);
spr(s,x,y+15+c,'.kkk/kdDdk/kdddk/.kkk',petPa);
spr(s,x+4,y+11,c?'.g/gGgm/.gg':'/gGgm/gG',petPa);petEyes(s,x+3,y+7,8,petZ(t,63,i))},x:-7,r:70});
const petFa={o:'#a5603f',a:'#e6a672',A:'#f7cda2',s:'#cf8855',w:'#fff3e2',W,n:'#5a2f38',m:'#a5603f',p:'#ff9cb0',P:'#ffb9c8',h:'#b9805a',H:'#8a5a48',r:'#f27fa5',R:'#ffd9e6',y:'#ffc94d',g:'#7fcf95',l:'#fff0f6'};
look('pet:fawn',{fx(s,q,t,i){const x=49,y=GR+3-29,b=(t>>4)%2,c=i>=9&&i<=20;
for(let n=0;n<(c?9:5);n++){const u=fr(t*(c?.05:.012)+n*.23),X=x+3+(n*7)%20+sin(u*7+n)*3,Y=y+4+u*26;if(Y<GR+2)petal(s,X,Y,n+(t>>3),n%2)}
spr(s,x,y+b,'..rr.........rr/.rRRr.......rRRr/rrRyrrr...rrryRrr/RRrrrRRr.rRRrrrRRr/RyRhrRyR.RyRrhRyRr/rrrh.rrr.rrr.hrrr/..ghh.h...h.hhg/....hhh...hhh/.....hhoooh/.oo..oAAaaao..oo/oAPoooAaaaaaoooPao/.oaPPaaaaaaaaaPPao/..ooaaaaaaaaaaaoo/...oaaaaaaaaaaao/...oaaaaaaaaaaso/...oawaaaaaaawso/...oppwwnnnwwppo/....owwwwnwwwwo/.....oowmmmwoo/.......ooooo',petFa);
petEyes(s,x+4,y+12+b,7,petZ(t,71,i));
spr(s,x+6,y+17,'..ooooo/.owwwwoooooo/.owwwaaaaaaaoo/.owwaaWaaaWaaao/.owwaaaaWaaaaaoo/.oawaWaaaaWaWaww/.oaaaaaWaaaaasoo/.osaaaaaaaaasso/.oaasooooosaaso/.oaso.....oaaso/.oaso.....ooaso/.oHHo......oHHo',petFa,1);
for(const [R,k,m] of [[14,'#fff9ea',0],[18,'#fff3ec',1]])for(let j=-R;j<=R;j++)for(let e=-R;e<=R;e++){const d=Math.hypot(e,j);if(d<R&&(d<R-2.5||(e+j+99)%2))s.back(x+10+e,y+15+j,k)}},x:-7,r:73});
// ---- four friends drawn anew
// Baby berry: bobs like Berry, with a stub of a tail, its first two leaves and a dummy
look('pet:babyberry',{fx(s,q,t,i){const g=new G(30,32,-46,-10),c=i>=9&&i<21,x=61,y=31+sin(t*.42-.9)*1.6-(c?abs(sin((i-9)*.55))*3:0),L=[[0,15,5.6],[4.6,11,3],[-4.4,10.4,2.8]],wv=sin(t*.5)*1.2;
const tail=(k,w,m=g.mask())=>{for(const [o,l,v] of L)petSt(g,[[x-1+o*.5,y-1-o*.8,v*w],[x-l*.5*k+o*.4,y-l*.32*k-o*.5+wv*.3,v*w*.62],[x-l*k*.9+o*.3,y-l*.56*k-o*.3-wv,.6]],m);return m};
let m=tail(1,1);g.disc(m,x,y,7.8,7.6);g.lay(m,'#cf2355','#ff5578');m=tail(.66,.5);g.disc(m,x-.9,y-.9,6,5.8);g.fill(m,'#ff91a8');
for(const [a,b] of [[-9.4,-5.4],[-6.4,-1.8],[-5.4,3],[-1.6,-5.4],[3.4,-5.4],[-2.6,6]])g.rect(x+a,y+b,1,2,'#fff0b0');
g.fill(g.disc(g.mask(),x+.5,y+1.2,6,5),'#ffe6ea');
const X=round(x),Y=round(y),d=(t>>2)%8>5;
spr(g,X-7,Y-12,d?'........d/.ddd...d/dGGgdd.d..ddd/.dGGggddddgGGd/..dddggdgggGGd/.....dddddddd':'........d..ddd/..dd...d..dGGGd/.dGGdd.d.dgGGd/dGGgggddggggd/.dggggdgdddd/..ddddd',{d:'#2f8f5b',g:'#63c983',G:'#a9eba9'});
if(c||t%59>55)petEyes(g,X-3,Y-1,6,1);else for(const e of [-4,2])spr(g,X+e,Y-2,'.KK/KKWK/KKKK/KvKK/.KK',{K,W,v:'#a85f8f'});
g.rect(X-5,Y+3,2,1,'#ff9cb0');g.rect(X+4,Y+3,2,1,'#ff9cb0');
spr(g,X-1,Y+3+((t>>2)%6===0?1:0),'.ddd/dlhld/dllld/.dyd/.y.y/..y',{d:'#8a68d4',l:'#e2d3ff',h:'#ff6fa0',y:'#f0ab35'});
petPut(s,g)},x:-7,r:71});
// Bee: small loops all day, and a dotted line that shows where it has been
const petBee={o:'#b9782a',a:'#ffd25e',A:'#fff0a6',s:'#f2b23e',b:'#8a553c',f:'#fff3cf',F:'#ffe3a0',p:'#ff9cb0',m:'#b9603a',W,t:'#8a553c',T:'#ff86b0',w:'#f4fbff',v:'#9fcdf2',V:'#d3edff',r:'#e8709c',y:'#ffc94d',c:'#fff8e8'};
look('pet:bee',{fx(s,q,t,i){const c=i>=9&&i<21,P=n=>{const a=n*.11;return[58.5+cos(a)*6,24+sin(a*2)*5.4]},[x,y]=P(t),fl=sin(t*.11)<0,X=round(x)-10,Y=round(y)-9;
petEyes(s,X+(fl?9:3),Y+9,5,c||t%49>45);
spr(s,X,Y,'.TT..rr.rr..TT/.TT.rWWrWWr.TT/..t.rWWyWWr.t/...t.rWWWr.t/....oorrroo.oooo/..ooAAaaaaacbbaaoo/.oAAaaaaaaaacbbaabo/.oafffffffffcbbaabso/oaffffffffffFcbaabso/oaffffffffffFcbaabso/oaffffffffffFcbaabso/oappffffffppFcbaabso/.oafffmmffffcbbaabo/.osFffffffFccbbabo/..osFFFFFFscoooo/...oooooooo',petBee,1,fl);
const w=t%2?'....vvvv/..vvVwwwv/.vVwwwwwwv/.vwwwwwwwv/vVwwwwwwv/vwwwwwwv/vwwwwvv/.vvvv':'//...vvvvv/.vvVwwwwv/vVwwwwwwwv/vwwwwwwwwv/vwwwwwwvv/.vvvvvv',W2=t%2?'.vvv/vVwwv/vwwwv/vwwwv/.vwwv/.vwwv/..vv':'/vvv/vVwwv/vwwwv/.vwwv/.vwwv/..vv';spr(s,X+(fl?1:10),Y-2,w,petBee,1,fl);spr(s,X+(fl?9:7),Y-2,W2,petBee,1,fl);
for(let k=9;k<48;k+=3){const [a,b]=P(t-k);s.back(a,b+1,k<26?'#e0a03a':'#f7cf87')}},x:-7,r:75});
// Teddy: sits, opens its arms every now and then, and a heart comes out of the hug
const petTe={o:'#a5683e',a:'#e6ae7a',A:'#f7d2a6',s:'#d0925c',i:'#c98a58',w:'#fff1dd',W,p:'#ff9cb0',q:'#ffc4b8',n:'#7a4436',m:'#a5683e',h:'#ff5c93',H:'#ffc4d9',d:'#8a68d4',l:'#c9adff',L:'#efe4ff'};
look('pet:teddy',{fx(s,q,t,i){const x=51,y=GR+3-23,f=(t+30)%72,ch=i>=9&&i<21,k=ch||f>=38&&f<62?2:f===37||f===36||f===62||f===63?1:0;
spr(s,x,y,'..ooo.......ooo/.oaaao.....oaaao/oaqqaaoooooaaqqao/oaqqaaAAAaaaaqqao/.oaaAAAaiaaaaaao/.oaAAaaaiaaaaaao/.oaAaaaaaaaaaaso/.oaaaaaaaaaaaaso/.oaaaaawwwaaaaso/.oppaawnnnwaappo/.ossaawwnwwaasso/..osaawmwmwaaso/...ooassssssoo/...oaaaaaaaaso/..oaaaawwwaaaso/..oaaawwwwwaaso/..oaawhhwhhwaso/..oaawhHhhhwaso/..ooaawhhhwasoo/.oAAoawwhwwaoAAo/oAwwAoaawaaoAwwAo/oawwaooooooaawwao/.ooo.........ooo',petTe);
spr(s,x+4,y+12,'.dd...dd/dLlddlLld/dlllLllld/.dd.d.dd',petTe);
const arm=k===2?'.oo/oAAo/oaaao/.oaaao/..oaaa/...oaa/....oo':k?'/.oo/oAAoo/oaaaao/.oaaaa/..ooaa/....oo':'//...oo/..oaaa/.oAaao/.oaao/..oo';
spr(s,x-(k?4:1),y+(k===2?9:11),arm,petTe);spr(s,x+(k?15:12),y+(k===2?9:11),arm,petTe,0,1);
petEyes(s,x+3,y+6,9,k===2||petZ(t,59));
if(k===2){const u=ch?(i-9)/12:(f-38)/24;hrt(s,x+8.5+sin(u*7)*1.5,y-2-u*12,u<.7?'#ff5c93':'#ff9cc4',u<.12?0:u<.8?ch?2:1:0)}},x:-7,r:73});
// Gingerbread girl: warm from the oven, she sways to and fro. On a cheer she jumps high, and icing hearts and sweets fly over the stage
const petGi={k:'#9a5432',a:'#d98c55',A:'#f0b680',s:'#c27440',w:'#fffaf6',v:'#ffd3e0',u:'#dd8fae',r:'#ff8fb8',R:'#ffc4d9',d:'#d9507f',p:'#ff8fa0',m:'#a83a52',g:'#63c983',y:'#ffd257',l:'#b48cf5'};
const petSw=[['.cc.cc./cRRcRRc/cRRRRRc/.cRRRc./..cRc../...c...',['#e8709c','#ff8fb8',W]],['c.....c/ccrrrcc/crRrRrc/ccrrrcc/c.....c',['#d9507f','#ff8fb8',W]],['.ccc./crRrc/cRrRc/crRrc/.ccc./..w../..w../..w..',['#8a68d4','#cbb0ff',W]],['.ccc./crRrc/crrrc/.ccc.',['#2f9a6a','#8fe0ac',W]],['.cc.cc./cRRcRRc/cRRRRRc/.cRRRc./..cRc../...c...',['#c9487f','#ff7fab','#ffc4d9']],['.ccc./crRrc/crrrc/.ccc.',['#d9922e','#ffd873',W]]];
look('pet:ginger',{fx(s,q,t,i){const n=i-9,c=n>=0&&n<=11,h=c?round(17*sin(PI*min(1,(n+.6)/11.6))):0,b=(t>>2)%4,d=c?0:[0,1,0,-1][b],x=51,y=GR+3-29-h,L=c||b===1,R=c||b===3,j=b&1&&!c?1:0;
const AD='...kk/..kaa/.kAak/kwak/kwwk/.kk',AU='.kk/kwwk/kwak/.kAak/.kAaak/..kaaa/...kkk';
spr(s,x+d,y+17,'....kkrwrrrwrkk/....krrwwwwwrrk/....krrrrgrrrrk/...drrrrrrrrrrdd/...dRrrrryrrrrrd/..dRrrrrrrrrrrrrd/..dwwrwwrlrwwrwwd/..dvwwwvwwwvwwwvd/...dkkaask.kaask/.....kaask.kaask/.....kwwwk.kwwwk/.....kkkkk.kkkkk',petGi);
spr(s,x+d-(L?2:0),y+(L?13:18),L?AU:AD,petGi);spr(s,x+d+(R?15:14),y+(R?13:18),R?AU:AD,petGi,0,1);
spr(s,x+d,y+j,'.........uu/........uwwu/........uvwwu/.......uwwvvu/......uwwwwwwu/......uvvwwwwu/....kkuwwvvvwukk/...kaauuwwwvuuaak/..kaawwwwwwwwwwaak/..kawwwwwwwwwwwwak/..kwwwuwwwuwwwuwsk/..kwwuauwuauwuauwk/..kwuaaauaaauaaauk/..kaaaaaaaaaaaaask/..kaaaaaaaaaaaaask/..kppaaamaamaaappk/...kaaaaammaaaask/....kksaaaaaasskk/......kkkkkkkkk',petGi);
petEyes(s,x+5+d,y+12+j,7,c||petZ(t,59));
spr(s,x+d,y+4+j,petBowS,petBow);
// steam, or sweets that fly
if(!c)for(let k=0;k<3;k++){const u=fr(t*.022+k*.37),X=x+3+k*7,Y=y-1-u*11+(k===1?-3:0);for(let e=0;e<5;e++){const a=X+sin(u*7+e*.9+k)*1.7;s.back(a,Y-e,u<.75?W:'#ffeef4');s.back(a+1,Y-e,u<.6?'#f7bfd2':'#fbd9e5')}}
if(c)for(let k=0;k<26;k++){const a=-PI*.04-k/25*PI,v=3+hxx(k)*3,X=x+10+cos(a)*v*n*1.2,Y=GR-8+sin(a)*v*n*1.5+n*n*.32,[S,C]=petSw[k%6];if(Y<GR+3)spr(s,X-3,Y-3,S,{c:C[0],r:C[1],R:C[2],w:'#f3c9d8'},1)}},x:-7,r:74,crest:'#ff9cc4'});

// ---------- scenes1: Berry's little worlds ----------
// A scene is painted from far to near on a sheet of its own (g) and then put behind Berry. What never moves is painted once and kept: far first, then what moves, then near.
const s1G=c=>{const g=new G(1);g.w=136;g.h=72;g.mx=40;g.my=8;g.c=c||Array(9792).fill(null);return g},
 s1put=(s,g,h='#b03a72')=>{for(let y=0,n=0;y<72;y++){const R=s.b[y];for(let x=0;x<136;x++,n++){const k=g.c[n];if(k)if(!R[x])R[x]=k;else if(R[x]==='shadow')R[x]=h?mix(k,h,.26):k}}},
 s1over=(g,c)=>{for(let n=0;n<9792;n++)if(c[n])g.c[n]=c[n]},
 // o.front: things that swim, hop or fall in front of the scene and of Berry's shadow, but never over Berry or a buddy (with o.over the near sheet stands before them)
 s1top=s=>{const set=(x,y,k)=>{const R=s.b[floor(y)+8];x=floor(x)+40;if(R&&x>=0&&x<136&&(!R[x]||R[x]==='shadow'))R[x]=k};return{set,rect(x,y,w,h,k){for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,k)}}},
 s1=(id,far,move,near,o={})=>{const M={},sh=o.sh===undefined?'#b03a72':o.sh;look('bg:'+id,{...o,fx(s,q,t,i,g,r){const k=o.grow?g:0,L=M[k]||(M[k]=[far,near].map(f=>{if(!f)return;const p=s1G();f(p,g);return p.c})),p=s1G(L[0].slice());if(move)move(p,t,i,r,q,g);if(L[1])o.over?s1put(s,{c:L[1]},sh):s1over(p,L[1]);if(o.front)o.front(s1top(s),t,i,r,q);s1put(s,p,sh)}})};
// shapes: D ellipse, B ball lit from the top left (C: edge, shade, middle, light), F a heap of leaves or blossoms (the same C and a glint), P a smooth outline, C clouds with a flat foot, W a way that winds (points x, y, half width)
const s1D=(g,x,y,a,b,k,cut=99)=>{for(let j=floor(y-b);j<=y+b;j++){const v=(j+.5-y)/b,w=v*v<1?min(a*Math.sqrt(1-v*v),a>2.4?a-.3:a):0;if(j>=cut||w<(a>2.4?1:.4))continue;for(let i=round(x-w);i<round(x+w);i++)g.set(i,j,k)}},
 s1B=(g,x,y,a,b,C)=>{const e=(1-1.2/min(a,b))**2;for(let j=floor(y-b);j<=y+b;j++)for(let i=floor(x-a);i<=x+a;i++){const u=(i+.5-x)/a,v=(j+.5-y)/b,d=u*u+v*v;if(d>1)continue;const l=-(u*.6+v*.85);g.set(i,j,C[0]&&d>e?C[0]:l>.36?C[3]:l<-.38?C[1]:C[2])}},
 s1F=(g,L,C)=>{if(C[0])for(const [x,y,r] of L)s1D(g,x,y,r+1,r*.95+1,C[0]);for(const [x,y,r] of L){s1D(g,x,y,r,r*.95,C[1]);s1D(g,x-r*.12,y-r*.2,r*.86,r*.78,C[2]);if(r>2)for(const [a,b,c] of [[-.36,-.34,.44],[.12,-.5,.36],[-.6,.06,.26]])s1D(g,x+a*r,y+b*r,max(1,c*r),max(.8,c*r*.86),C[3]);if(C[4]&&r>2.6){g.rect(x-r*.5,y-r*.5,2,1,C[4]);g.set(x+r*.1,y-r*.62,C[4])}}},
 s1P=(g,L,e,f,rim=1,sm=1)=>{const m=g.poly(g.mask(),sm?blob(L):L);g.lay(m,e,f,rim);return m},
 s1W=(g,L,k,e)=>{const P=curve(L,14);if(e)for(const [x,y,w] of P)s1D(g,x,y,w+1,max(.6,w*.34)+.7,e);for(const [x,y,w] of P)s1D(g,x,y,w,max(.6,w*.34),k)},
 s1C=(g,x,y,r,C=[W,'#fdeaf6','#e6d2f6'],L=[[-1.95,.5],[-1.15,.8],[0,1.12],[1.1,.86],[1.9,.52]])=>{for(const [k,d,z] of [[2,0,0],[1,1,.2],[0,1.9,1]])for(const [a,c] of L)s1D(g,x+a*r-(2-k)*.3,y-c*r*.6-d,c*r-z,c*r-z,C[k],k?round(y)-(2-k):99)};
// Berry's shadow, for scenes where it falls higher up (they switch the usual one off with sh:0)
const s1Sh=(g,q,y,k,n=3)=>{const w=round((q.r+2)*(1-cl((GR-q.r-q.y)/46)*.75));for(let j=0;j<n;j++)for(let i=-w+(j===0||j===n-1?1:0);i<w-(j===0||j===n-1?1:0);i++){const c=g.get(q.x-1+i,y+j);if(c)g.set(q.x-1+i,y+j,mix(c,k,.3))}};
// sky in flat bands that melt into each other over three rows
const s1S=(g,C,y1=36,y0=-8)=>{const n=C.length;for(let y=y0;y<y1;y++){const v=(y-y0)/(y1-y0)*n,i=min(n-1,floor(v)),h=(y1-y0)/n,k=h-(v-i)*h;for(let x=-40;x<96;x++){const p=k<=1?(x+y&3)!==0:k<=2?(x+y)&1:k<=3?((x&3)===(y&1)*2):0;g.set(x,y,C[i+(p&&i<n-1?1:0)])}}},
 // land under a line f(x) down to y1: C rim, top, middle
 s1H=(g,f,C,y1=64,x0=-40,x1=96)=>{for(let x=x0;x<x1;x++){const a=round(f(x));for(let y=a;y<y1;y++){const d=y-a;g.set(x,y,d<1?C[0]:d<3?C[1]:C[2])}}},
 // tufts of grass, wider apart the nearer they are; only where the ground still has the colour on
 s1T=(g,y0,y1,on,C,n=1,sd=1)=>{const R=rng(sd);for(let y=y0;y<y1;){const z=(y-y0)/(64-y0),w=(8+z*11)/n;for(let x=-40-R()*w;x<96;x+=w*(.7+R()*.6)){const X=floor(x),Y=floor(y+R()*2),k=R()<.55?C[0]:C[1],q=z>.3?[[0,-1],[0,0],[1,1],[2,0],[2,-1],[3,1],[4,0]]:[[0,0],[1,1],[2,0]];if(q.every(([a,b])=>g.get(X+a,Y+b)===on))for(const [a,b] of q)g.set(X+a,Y+b,k)}y+=2.6+z*3}},
 // light: s1M a mixer that remembers its colours, s1L a pool of light in steps
 s1M=(k,a)=>{const m=new Map();return e=>{let c=m.get(e);if(!c)m.set(e,c=mix(e,k,a));return c}},
 s1L=(g,x,y,r,k,a=.5,n=3,b=r)=>{const F=[];for(let j=0;j<n;j++)F.push(s1M(k,a*(n-j)/n));for(let j=floor(y-b);j<=y+b;j++){const v=((j+.5-y)/b)**2;for(let i=floor(x-r);i<=x+r;i++){const d=((i+.5-x)/r)**2+v;if(d<1){const c=g.get(i,j);if(c)g.set(i,j,F[floor(Math.sqrt(d)*n)](c))}}}},
 s1R=(g,x,y,rows,pal,fl)=>spr(g,x,y,rows,pal,0,fl),
 // a butterfly in the colours c and e (o: wings spread) and a pillow with a heart or a hem in C[2]
 s1Fly=(g,x,y,o,c,e,b=e)=>{for(const s of [-1,1]){g.rect(x+(s<0?-2-o:1),y,2+o,2,c);g.rect(x+(s<0?-1:1),y+2,1,1,c);g.set(x+(s<0?-2-o:2+o),y,e)}g.rect(x,y,1,3,b)},
 s1Pil=(g,x,y,w,h,C,n)=>{s1P(g,[[x-w,y-h],[x,y-h*.84],[x+w,y-h],[x+w*.92,y],[x+w,y+h],[x,y+h*.88],[x-w,y+h],[x-w*.92,y]],C[0],C[1]);g.rect(x-w*.6,y-h*.55,w*.7,1,W);n?hrt(g,x+.5,y+.5,C[2],2):g.rect(x-w*.6,y+h*.5,w*1.2,1,C[2])};
const S1STAR='....o..../...oyo.../...oyo.../ooooyoooo/.oyyWyyo./..oyyyo../..oyyyo../.oyo.oyo./.oo...oo.',S1ST='..y../..y../yyWyy/.yyy./.y.y.';
// daisies and roses in three sizes
const S1DA=['.w./wyw/.s.','.w.w./wwwww/.wyw./wwwws/.w.s.','..w.w../.wwwww./wwwywws/.wyyyw./wwwywws/.wwwws./..w.s..'],s1Da=(g,x,y,n,w=W,s='#f3d3e4',m='#ffc02e')=>s1R(g,x-1-n,y-1-n,S1DA[n],{w,s,y:m}),
 S1RO=['.k./kld/.d.','.eee./ekkle/eklke/ekkke/.eee.','..eee../.ekkke./eklllke/eklekke/ekkekke/.ekkke./..eee..'],S1RC=[['#c9386f','#ff7fab','#ffc4d9'],['#e0709f','#ffb8d2','#fff0f5'],['#e0a0b8','#fff4f8',W],['#a82458','#f0568a','#ff9cbf']],s1Ro=(g,x,y,n,c=0)=>{const [e,k,l]=S1RC[c];s1R(g,x-1-n,y-1-n,S1RO[n],{e,k,l,d:e})};
// flowerroad: a treasure. 1 a road at golden hour, 2 daisies along it, 3 blossom trees, 4 arches of roses and the big sunset
const S1BLO=['#d6568a','#ff9cc4','#ffc0d8','#ffdfea',W],s1Tree=(g,x,y,z,C,b='#a5705a',l='#c99478')=>{s1P(g,[[x-1.1*z,y],[x+1.1*z,y],[x+1.2*z,y+6*z],[x+2.4*z,y+9*z],[x-2.4*z,y+9*z],[x-1.2*z,y+6*z]],0,b,0,0);g.rect(x-1*z,y,max(1,.7*z),8*z,l);s1F(g,[[x-4.8*z,y+.2*z,3.2*z],[x+4.8*z,y+.4*z,3*z],[x-3*z,y-3.6*z,3.4*z],[x+3.2*z,y-3.4*z,3.3*z],[x,y-6*z,3.5*z],[x-1.6*z,y-.2*z,3.2*z],[x+1.8*z,y,3*z]],C)};
// an arch: two posts and a round top y1, white wood with leaves and roses; z how near it is
const s1Arch=(g,x,y,w,y1,ry,z)=>{const P=[],s=y1+ry;for(let b=y;b>s;b-=.5)P.push([x-w,b]);for(let a=0;a<=PI;a+=.5/w)P.push([x-cos(a)*w,s-sin(a)*ry]);for(let b=s;b<y;b+=.5)P.push([x+w,b]);
 let d=0,n=0,c=P[0];const Q=P.filter(p=>{d+=Math.hypot(p[0]-c[0],p[1]-c[1]);c=p;if(d<z*(z<1.5?3:1.9))return 0;d=0;return 1});
 if(z>1.5)for(const o of [-1.6,1.6])for(const [a,b] of P){const u=Math.atan2(b-s,a-x),i=b>s?[a+o*(a<x?-1:1),b]:[a+cos(u)*o,b+sin(u)*o];g.rect(i[0],i[1],1,1,o<0?'#e9c9b8':'#fffaf0')}
 if(z<1.5){for(const [a,b] of P)g.rect(a-1,b-.5,z>.8?2:1,2,'#4fa870');Q.forEach(([a,b],i)=>g.rect(a-1,b-1,z>.8?2:1,z>.8?2:1,['#ff6fa3','#ffe3ee'][i&1]));return}
 Q.forEach(([a,b],i)=>s1D(g,a+sin(i*2.3)*z*.7,b,z*1.25+.8,z*1.15+.8,'#3f8f5b'));Q.forEach(([a,b],i)=>{s1D(g,a+sin(i*2.3)*z*.7,b,z*1.25,z*1.15,i%3?'#5cb878':'#7fd08e');g.rect(a+sin(i*2.3)*z*.7-1,b-1,2,1,'#b2eaa6')});
 Q.forEach(([a,b],i)=>{if(i&1)return;const k=[0,1,2,0,3,1][(i>>1)%6],o=sin(i*2.3)*z*.7;s1Ro(g,a+o,b,2,k)})};
s1('flowerroad',(g,n)=>{s1S(g,[0,['#ffd6b0','#ffe0bc','#ffebcf','#fff6e2'],['#ffcfae','#ffdcb6','#ffe9c8','#fff6e0'],['#ffbfb4','#ffcfb4','#ffe0bc','#fff2d6'],['#f79cc4','#ffb0bc','#ffc6b0','#ffdfae','#fff3c8']][n],34);
 const X=n>3?53:51,Y=n>3?26:28,R=[0,4.4,5,6,9.4][n];if(n>3)for(let a=0;a<18;a++)for(let d=11;d<58;d+=.5){const b=a/18*tau+.1;for(let e=-1;e<=1;e++){const x=X+cos(b+e*.035)*d,y=Y+sin(b+e*.035)*d,c=y<33&&g.get(x,y);if(c&&a%2)g.set(x,y,mix(c,'#fff6d0',.03125*3))}}
 s1L(g,X,Y,R*2.2,'#fff3c0',.7,3);s1D(g,X,Y,R,R,n>3?'#ffd98a':'#fff0b8');s1D(g,X-.4,Y-.6,R-1,R-1,n>3?'#fff0b4':'#fffbe4');
 for(const [x,y,r] of n>3?[[-22,9,4.4],[78,10,4.6],[16,3,3],[62,1,2.6]]:[[-22,9,4],[74,8,4.4],[24,2,3]])s1C(g,x,y,r,n>3?['#fff4e6','#ffd9d3','#f4aac6']:[W,'#fff0e2','#f8d8c8']);
 s1H(g,x=>31+sin(x*.055+2.6)*2.6,n>3?['#ffe9a8','#f3c69c','#eab896']:['#fff3c4','#ecdca4','#e0d298'],64);
 s1H(g,x=>35.6+sin(x*.06+.2)*2,['#fff6c4','#d8e09c','#c3d58c'],64);
 for(const [x,y,r] of [[-33,34,2.6],[-28,35,2],[22,33,1.8],[86,33,2.6]])s1F(g,[[x-r*.7,y,r],[x+r*.8,y+.3,r*.9],[x,y-r*.8,r]],n>2?['#e889ae','#ffb3d0','#ffcbde','#ffe6ee']:['#9ab86c','#b5cc80','#cbdc96','#e4edb4']);
 const N='#b9d88c';s1H(g,x=>42.4+sin(x*.08+2)*1.1,['#fdfacb','#d6e8a2',N],64);
 s1W(g,[[52,31.6,.6],[47,33.4,1],[51,36,1.7],[57,39,2.8],[50,42.6,4.6],[37,47.4,8.4],[33,55,13],[35,70,22]],'#fff0e2','#e8bd9c');for(const [x,y] of [[30,53],[41,51],[26,57],[36,59],[47,57],[33,47],[45,46],[55,40]])g.rect(x,y,2,1,'#f6d3ba');
 s1T(g,45,63,N,['#dcefae','#93c077'],1,5);
 if(n>2){s1Tree(g,-24,32,1.5,S1BLO);s1Tree(g,44,30.6,.42,[0,...S1BLO.slice(1)]);s1Tree(g,59,32,.6,[0,...S1BLO.slice(1)]);s1Tree(g,82,31,1.6,S1BLO);s1Tree(g,n>3?-7:0,33,1.3,S1BLO);s1Tree(g,n>3?72:63,32,1.45,S1BLO)}
 if(n>3){s1Arch(g,48.6,35.4,2.6,28,3,.62);s1Arch(g,55.4,42.6,5.6,24.6,6,1)}
 if(n>1){for(const [x,y,a] of [[42,33.4,0],[46,36,0],[53,34,0],[56,36,0],[47,39,1],[62,39,1],[41,42,1],[60,43,1],[25,44.6,1],[52,47.6,1],[-14,47,1],[69,46,1],[-28,51,1],[82,50,1]])a?flo(g,x,y,x%3?W:'#ffd3e2'):g.set(x,y,W);
  for(const [x,y,s,k] of [[17,50,1,0],[8,55,2,0],[12,46,0,0],[0,51,1,1],[-9,56,2,0],[-17,52,1,0],[55,51,1,0],[62,55.6,2,1],[70,52,1,0],[78,56,2,0],[57,59,1,0],[3,60,1,1]]){const L=3+s*2;lf(g,x,y+s*1.4,2.7,L,L*.24,'#6aa35c','#a5d47e');lf(g,x,y+s*1.4,.4,L,L*.24,'#6aa35c','#a5d47e');k?s1Da(g,x,y,s,'#ffb3d0','#ff86b0','#fff0a0'):s1Da(g,x,y,s,W,'#ecd3e6')}}
 if(n>2)for(let k=0;k<26;k++){const x=-36+hxx(k+5)*128,y=46+hxx(k+31)*16;petal(g,x,y,k)}
 if(n>3)s1Arch(g,33,57,31.4,-3,25,2.1);
},(g,t,i,r,q,n)=>{if(n===2||n===1)for(let k=0;k<n;k++){const x=(k?64:-6)+sin(t*.05+k*3)*8,y=(k?18:24)+sin(t*.13+k)*4,o=(t>>1)%2,c=k?'#ffb3cd':'#fff3b8',e=k?'#e0709f':'#eab54a';s1Fly(g,x,y,o,c,e)}
 if(n>2)for(let k=0;k<(n>3?22:14);k++){const u=fr(t*.011+hxx(k)),x=-40+fr(hxx(k+50)+u*.3)*136+sin(t*.12+k)*2,y=-9+u*66;petal(g,x,y,k+(t>>3))}
 if(n>3)for(let k=0;k<6;k++)if((t*.1+k*.7)%2<1)star4(g,[-1,8,24,40,57,58][k],[38,9,-1,1,14,34][k],'#fff3c8',1)},0,{grow:1,crest:'#ff8fb8',sh:'#b0703a'});
// strawfield: rows and rows of strawberries, a little barn and a full basket
const S1BR=['r/d','.g./rRr/rrr/.d.','.ggg./rgRgr/rRrry/.rrd./..d..','..g.g../.ggggg./rrgRgrr/rRrryrr/ryrrrrd/.rrryd./.drrd./..dd..','...g..g..../..gGggGgg../.dgggGgggd./drRggrggrrd/drRryrrrrrd/drrrrrryrrd/.dryrrrrrd./.drrrryrrd./..drryrrd../...drrrd.../....ddd....'],S1BP={r:'#ff4d6d',R:'#ff9db0',y:'#fff0b0',g:'#3f9f63',G:'#8fe09a',d:'#cf2355'},s1Br=(g,x,y,n)=>s1R(g,x-[.5,1.5,2.5,3.5,5.5][n],y,S1BR[n],S1BP);
s1('strawfield',g=>{s1S(g,['#93d0ff','#aedcff','#c9e9ff','#e3f5ff','#fffaf0'],32);s1C(g,-26,10,3.4);s1C(g,53,9,4.6);s1C(g,86,17,3.4);s1C(g,14,2,3);
 s1H(g,x=>27+sin(x*.05+2.2)*2.2,['#e0f5e2','#c3ead0','#b1dfc2'],64);s1H(g,x=>32+sin(x*.07)*1.4,['#dcf6c4','#aee4a0','#97d692'],64);
 for(const [x,y,r] of [[-36,30,3],[-28,31,2.4],[58,29,2.8],[64,29,3.4],[72,30,2.6],[93,30,3]])s1F(g,[[x-r*.8,y,r],[x+r*.9,y+.2,r*.9],[x,y-r,r]],['#5fb27c','#7dcb90','#9fdfa2','#cdf3bf']);
 // a little pink barn
 g.rect(-6,23,13,12,'#ff9cb8');g.rect(4,23,3,12,'#ee7fa2');for(let y=26;y<34;y+=2)g.rect(-6,y,10,1,'#ffb3c9');g.lay(g.poly(g.mask(),[[-9,25],[-6.4,19],[.5,14],[7.4,19],[10,25]]),'#c9487f','#fff3f7',1);g.rect(-1,19,4,3,'#c9487f');g.rect(0,20,2,1,'#ffe58a');g.rect(-3,27,7,8,W);g.rect(-2,28,5,7,'#ff7fa2');for(let k=0;k<5;k++){g.set(-2+k,29+k,W);g.set(2-k,29+k,W)}
 const N='#a9df95';s1H(g,x=>35,['#dff8c4','#c0eda8',N],64);
 // fence
 for(const y of [31,34]){g.rect(-40,y,136,1,'#ffe3c2');g.rect(-40,y+1,136,1,'#b87a4e')}for(let x=-38;x<96;x+=8){g.rect(x,29,2,9,'#e0a874');g.rect(x+2,29,1,9,'#a8683c');g.rect(x,29,2,1,'#ffe3c2')}
 // straw between the rows, then the rows
 for(let y=37;y<64;y++)for(let x=-40;x<96;x++){const u=(x+.5-34)/(y-24);g.set(x,y,(x*3+y*5)%17<2?'#fff0c4':(x+y*3+90)%23<2?'#f6d28c':'#ffe2a6')}
 for(const k of [-6,6,-5,5,-4,4,-3,3,-2,2,-1,1]){const u=k*.72-Math.sign(k)*.08,P=[];for(let y=38,n=k&1;y<74;n++){const z=(y-24)/40,r=max(1.6,z*6.6);P.push([34+u*(y-24),y,r,z,n]);y+=r*(z>.5?1.5:1)}
  for(const [x,y,r] of P)s1D(g,x+r*.1,y+r*.1,r*1.2,r*.4,'#f0c77c');
  for(const [x,y,r,z,n] of P){const h=n&1,m=z>.74?3:z>.56?2:z>.44?1:0;
   if(z>.5)for(const [a,l,c] of [[-2.75,1.2,1],[-.4,1.2,0],[-2.1,1.3,2],[-1.04,1.3,1],[-1.57,1.36,2]])lf(g,x,y-r*.1,a,r*l,r*.46,'#2f8f5b',['#5fc583','#7fd58c','#a5e89e'][c]);
   else{s1D(g,x,y-r*.6,r*1.06+.9,r*.8+.9,'#2f8f5b');s1D(g,x,y-r*.6,r*1.06,r*.8,'#5fc583');s1D(g,x-r*.3,y-r*.9,r*.6,r*.4,'#a5e89e')}
   s1Br(g,x+(h?.7:-.66)*r,y-r*.7,m);if(m>1)s1Br(g,x+(h?-.72:.74)*r,y-r*.42,m-1);if(m)flo(g,x+(h?-.1:.16)*r,y-r*.86,W);else if(h)g.set(x,y-r,W)}}
 // the basket
 s1D(g,56,57,12,2,'#e9bd74');for(const [d,k] of [[1,'#a8683c'],[0,'#e8b98a'],[-1,'#c98f5e']])for(let i=0;i<=60;i++){const v=PI*i/60;g.set(56-cos(v)*(9+d),44-sin(v)*(15+d),k)}
 const HB='...gg..../..gggg.../.rRggrrr./rRRrrrrrd/rRyrryrrd/rrrrrrrrd/.rryrrrd./..rrrrd../...rrd...';for(const [x,y,f] of [[52,31,0],[46,35,1],[58,34,1],[51,38,0]])s1R(g,x,y,HB,S1BP,f);
 g.lay(g.poly(g.mask(),[[46,45],[66,45],[64,56],[62,57.6],[50,57.6],[48,56]]),'#a8683c','#e8b98a',1);for(let y=46;y<57;y++)for(let x=47;x<65;x++)if(g.get(x,y)==='#e8b98a'&&(floor(x/3)+floor(y/2))%2)g.set(x,y,'#d29a68');g.rect(45,44,22,2,'#ffe3c2');g.rect(45,46,22,1,'#a8683c');s1R(g,52,46,'.pp...pp./pqpp.ppqp/pppkkkppp/.pp.k.pp./..p...p..',{p:'#ff7fab',q:'#ffc4d9',k:'#c9487f'})
},0,0,{sh:'#c9803a'});
// garden: a secret garden behind an old wall, with a rose gate, a fountain, stepping stones and beds of tulips
const S1TC=[['#ff7fab','#ffc9dc','#d6568a'],['#ffcf57','#fff3b8','#e0982a'],['#c39ff7','#ebdfff','#9a78e0'],['#fff3f7',W,'#e6b4cc'],['#ff947f','#ffd0c2','#dd6a58']],s1Tul=(g,x,y,k,h=8,o=0)=>{const [p,P,q]=S1TC[k%5];x=round(x);y=round(y);for(let j=0;j<h;j++)g.set(x+(j>h*.5?o:0),y-j,'#4fae74');for(const s of [-1,1]){g.rect(x+s,y-3,1,3,'#5fc080');g.rect(x+s*2,y-5,1,3,'#8fdf9c')}s1R(g,x-2+o,y-h-4,'p.P.q/pPPpq/pPppq/pPppq/.ppq.',{p,P,q})};
s1('garden',g=>{s1S(g,['#a9dcff','#c1e8ff','#daf3ff','#f1fbff','#fff6fa'],24);s1C(g,-23,7,3.8);s1C(g,37,5,3.2);s1C(g,86,6,4);
 // trees that look over the wall
 for(const [x,y,z,p] of [[-37,14,1.3,0],[-20,16,1.2,1],[75,14,1.3,1],[92,16,1.2,0]]){const C=p?['#e58fb0','#ffb0ca','#ffcfdf','#ffeaf1',W]:['#5fb07f','#7fcb93','#a4e0a8','#cff3c4','#f0ffe4'];s1F(g,[[x-4*z,y,3.4*z],[x+4*z,y+.4,3.2*z],[x-2*z,y-3*z,3.4*z],[x+2.4*z,y-3*z,3.4*z],[x,y+1,4*z]],C)}
 // the wall
 for(let y=19;y<42;y++)for(let x=-40;x<96;x++){const j=floor((y-22)/4),a=(((x+(j&1)*5)%10)+10)%10;g.set(x,y,y<20?'#fffaf4':y<21?'#ffeedd':y<22?'#d9aba4':a===0||(y-22)%4===0?'#f1d2c5':hxx(floor((x+(j&1)*5)/10)*3.7+j*9.1)<.22?'#f9e0d0':'#fde9da')}
 for(let x=-40;x<96;x+=9)g.rect(x,19,1,2,'#ecc9bb');
 // the gate: beyond it more garden, full of light
 const X=57;for(let y=11;y<43;y++)for(let x=X-8;x<X+8;x++){const v=(x+.5-X)/8;if(y<20&&v*v+((y-20)/8.6)**2>1)continue;g.set(x,y,y<23?'#dff5ff':y<29?'#fffbea':y<35?'#d9f5c8':'#bfeab2')}s1L(g,X,24,9,'#fffce0',.6,3);s1F(g,[[X-5,30,2.6],[X+5,30.4,2.4],[X-1.6,29.4,2.2],[X+2,29.6,2]],['#7cc798','#9fdcac','#c0edc0','#e4fbd9']);for(const [a,b] of [[-5,29],[4,30],[-1,29]])g.rect(X+a,b,2,1,'#ff9cc0');s1W(g,[[X+3,33,.6],[X+1,35,1],[X+2,38,1.6],[X,42,3]],'#fff6ec');
 // ivy, and a hedge along the foot of the wall
 for(const [x,y,r] of [[-30,21,2.6],[-26,24,2.2],[-31,27,2],[73,21,2.6],[77,25,2.3],[74,29,1.9],[90,21,2.2]])s1F(g,[[x,y,r],[x+r,y+.8,r*.8],[x-r*.8,y+1,r*.8]],['#5cb078','#7bcb8e','#a0e0a4','#cdf5c2']);for(const [x,y,k] of [[-29,22,0],[74,23,0],[89,21,1],[-31,27,1],[76,27,1]])s1Ro(g,x,y,0,k);
 for(let x=-42;x<98;x+=7.4)if(abs(x-X)>12){s1F(g,[[x-2.4,41,2.8],[x+2.6,41.2,2.6],[x,39.6,2.8]],['#4fa874','#6cc48a','#92de9e','#c0f1b6']);if(x<-12||x>66)s1Ro(g,x-1,40,1,(floor(x/7)+9)%3)}
 const N='#9fdf98';s1H(g,x=>42.6+sin(x*.09)*.5,['#e6fbd0','#bdeeae',N],64);s1T(g,45,63,N,['#cdf5b8','#76cb86'],1,11);
 // stepping stones to the gate
 for(const [x,y,a] of [[56.6,43.6,3.4],[50,45.6,4.4],[41,47.4,5.6],[31,49.2,7.4],[33.5,54.6,8.6],[28,60.6,10]]){s1D(g,x,y+1.1,a+.8,a*.3+.8,'#7fc487');s1D(g,x,y+.5,a,a*.3+.5,'#c4acd6');s1D(g,x,y,a,a*.3+.2,'#efe2f5');s1D(g,x-a*.2,y-.4,a*.6,a*.13+.3,'#fff9ff')}
 // the fountain
 const F=0,S=['#a48fcc','#cbbbe6','#ece2f8',W];s1D(g,F,48,13,2.4,'#7fc487');g.lay(g.poly(g.mask(),[[F-12,42],[F+12,42],[F+10,48.6],[F-10,48.6]]),S[0],S[2],1);g.rect(F-10,43,3,5,S[3]);g.rect(F+5,43,5,5,S[1]);for(const x of [-4,1])hrt(g,F+x+.5,45.6,'#ffb3cd',0);s1D(g,F,42,13,2.8,S[0]);s1D(g,F,41.8,12.2,2.2,S[3]);s1D(g,F,42,11,1.7,'#7cc6f2');s1D(g,F-1,41.8,9,1,'#b5e4ff');
 g.rect(F-2,33,4,9,S[0]);g.rect(F-1,33,2,9,S[2]);s1D(g,F,32.6,7.4,2.4,S[0]);s1D(g,F,32,6.8,1.8,S[3]);s1D(g,F,32,5.8,1.2,'#8fd2f6');g.rect(F-1,26,2,6,S[1]);hrt(g,F+.5,25,'#ff7fab',1);
 s1Arch(g,X,43.4,9.4,9.6,9.6,1.8);
 // borders of the beds
 const bed=(x,y,a,b)=>{s1D(g,x,y+.6,a+1.6,b+1.2,'#c9b6d8');s1D(g,x,y,a+1.6,b+1.2,'#f3eaf8');s1D(g,x,y+.2,a,b,'#8f625e');s1D(g,x-1,y-.3,a*.8,b*.5,'#a8786c')};bed(-28,54,12,3);bed(12,58.6,11.4,2.8);bed(73,54.6,17,3);
},(g,t)=>{// water that falls, tulips that nod, butterflies
 const F=0,A=(n,x)=>round(sin(t*.09+x*.2+n)*.8);for(let k=0;k<4;k++){const s=k&1?1:-1,b=k>1;for(let n=0;n<11;n++){const u=fr(n/11+t*.055+k*.2),x=b?F+s*(6.6+u*2):F+s*(1+u*5),y=b?32.4+u*u*9:26+u*u*6-sin(u*PI)*3;g.set(x,y,n%3?'#d3f0ff':W);if(b)g.set(x,y+1,'#9fd8f8')}}for(let k=0;k<3;k++){const u=fr(t*.05+k/3);g.set(F-8-u*2.6,42-u*.6,W);g.set(F+8+u*2.6,42-u*.6,W)}
 for(const [x,y,k,h] of [[-37,52,0,8],[-30,51,2,9],[-23,51,1,8],[-17,52,3,7],[-34,55,1,8],[-26,55.6,4,9],[-19,55,0,8], [5,58,2,6],[12,57,0,7],[19,58,3,6],[2,61,1,6],[9,61.6,4,7],[16,61,2,6], [60,53.6,0,7],[67,52.6,1,8],[74,52.6,3,9],[81,53,2,8],[88,54,0,7],[63,57.4,2,8],[71,58,4,9],[78,58,0,8],[85,57.4,1,8]])s1Tul(g,x,y,k,h,A(k,x));
 for(let n=0;n<4;n++){const x=[-9,43,69,-28][n]+sin(t*.045+n*2)*6,y=[17,40,34,30][n]+sin(t*.12+n)*3,o=(t+n>>1)%3===0,[c,e]=[['#ffb3cd','#d6568a'],['#fff3b8','#e0a53a'],['#cdb0ff','#8a68d4'],['#a5e0ff','#5fa8e6']][n];for(const s of [-1,1]){if(o){g.rect(x+(s<0?-1:1),y-1,1,4,c);g.set(x+(s<0?-1:1),y-2,e)}else{g.rect(x+(s<0?-3:1),y-1,3,2,c);g.rect(x+(s<0?-2:1),y+1,2,1,c);g.set(x+(s<0?-3:3),y-2,e);g.set(x+(s<0?-2:2),y,W)}}g.rect(x,y-1,1,4,'#7a4a6e')}
},0,{sh:'#5a7ab0'});
// picnic: a gingham blanket on a hill by the lake, bunting in the trees, cake, a full basket and lemonade
s1('picnic',g=>{s1S(g,['#8fd6f5','#a9e0f8','#c4ebfa','#def6fb','#f6fcf4'],34);s1C(g,-20,17,4.6);s1C(g,56,15,4.4);s1C(g,24,6,3);s1C(g,84,22,3.4);
 // hills, a lake with a little sail, a meadow of poppies
 s1H(g,x=>28+sin(x*.05+1.4)*2.8+sin(x*.13)*.8,['#dff5ea','#b9e6d3','#a5dcc6'],64);
 for(let x=-40;x<96;x++)for(let y=31;y<36;y++)g.set(x,y,y<32?'#f0fdff':(x*3+y*7)%19<4?'#d3f3fb':'#8fd2ea');for(const [x,y] of [[52,31],[-28,31]]){g.rect(x-3,y+1,7,1,'#c9487f');g.lay(g.poly(g.mask(),[[x,y-7],[x,y+1],[x+4.6,y+1]]),0,W,0);g.lay(g.poly(g.mask(),[[x-.6,y-5],[x-.6,y+1],[x-3.6,y+1]]),0,'#ffb3cd',0)}
 s1H(g,x=>35.4+sin(x*.07+3)*1.5,['#eefbc9','#cdeea6','#b8e394'],64);for(let n=0;n<34;n++){const x=-39+hxx(n+2)*134,y=37+hxx(n+44)*5;g.rect(x,y,2,1,n%3?'#ff7f9f':'#ffd257')}
 for(const [x,y,r] of [[-36,35,3],[-30,36,2.4],[88,35,3],[81,36,2.2]])s1F(g,[[x-r*.8,y,r],[x+r*.9,y+.2,r*.9],[x,y-r*.8,r]],['#5fb27c','#7dcb90','#9fdfa2','#cdf3bf']);
 const N='#a5e08c';s1H(g,x=>41.4+sin(x*.08+.6)*.8,['#edfcc9','#c3eda6',N],64);s1T(g,44,63,N,['#d3f7b4','#7ccd7e'],1,21);
 for(const [x,y,k] of [[-33,50,0],[-24,57,1],[-14,51,0],[73,48,0],[82,54,1],[90,49,0],[-37,60,0],[70,60,0]])k?s1Da(g,x,y,1):flo(g,x,y,W);
 // the blanket, squares in perspective, with a fringe
 const VY=16,U=(x,y)=>(x+.5-34)/(y-VY),V=y=>120/(y-VY);for(let y=42;y<64;y++)for(let x=-10;x<80;x++){const u=U(x,y);if(abs(u)>.98)continue;const a=floor(u/.14+50)&1,v=floor(V(y)*1.72)&1,e=abs(u)>.93||y<43;g.set(x,y,e?'#fff6fa':a&&v?'#ff6f9f':a||v?'#ffb0ca':'#fff8fb')}for(let y=42;y<64;y+=2)for(const s of [-1,1])g.rect(34+s*(.98*(y-VY))+(s<0?-1:0),y,2,1,'#ffb0ca');for(let x=9;x<60;x+=3)g.set(x,41,'#ffb0ca');
 // the cake on its stand
 const c=56;s1D(g,c,50.4,9,1.6,'#e58fb0');g.rect(c-1,46,3,4,'#9a78e0');g.rect(c-1,46,1,4,'#e6daff');s1D(g,c+.5,50,5,1.2,'#9a78e0');s1D(g,c+.5,49.6,4,.8,'#d9c6ff');s1D(g,c+.5,45.4,11,2.4,'#9a78e0');s1D(g,c+.5,44.8,10.2,1.8,'#efe4ff');
 g.rect(c-8,35,17,10,'#e0709f');g.rect(c-7,35,15,9,'#ffe2b4');g.rect(c-7,38,15,2,'#ff7f9f');g.rect(c-7,43,15,1,'#f2c48a');g.rect(c-8,33,17,4,'#e8a3bd');g.rect(c-7,33,15,3,'#fffafc');for(const [a,h] of [[-7,2],[-4,4],[-1,2],[2,3],[5,5],[7,2]])g.rect(c+a,35,2,h,'#fffafc');s1D(g,c+.5,33,8.4,1.7,'#e8a3bd');s1D(g,c+.5,32.6,7.6,1.4,W);for(const a of [-5,.4,5.6])s1Br(g,c+a,27-(a>-1&&a<3?1.6:0),2);g.rect(c-7,35,1,8,'#fff6e0');
 // the basket, open: bread, roses, strawberries
 const b=1;for(const [d,k] of [[1,'#8f5a34'],[0,'#e8b98a'],[-1,'#c08850']])for(let i=0;i<=60;i++){const v=PI*i/60;g.set(b-cos(v)*(8.6+d),43-sin(v)*(13+d),k)}
 g.lay(g.poly(g.mask(),blob([[b+3,43],[b+9,31.4],[b+12.6,32],[b+8,44]],5)),'#b9783c','#e8ac66',1);for(const [x,y] of [[8.6,35],[7.2,38],[5.8,41]])g.rect(b+x,y,3,1,'#ffe0b0');s1F(g,[[b-6,41,2.6],[b-2,39.4,2.8],[b+2.6,41,2.4]],['#3f8f5b','#5cb878','#86d694','#b9f0b0']);s1Ro(g,b-6,38,1,0);s1Ro(g,b-1.6,36,2,1);s1Ro(g,b+2.6,39.4,1,2);
 g.lay(g.poly(g.mask(),[[b-11,43],[b+11,43],[b+9.4,52],[b+8,53.4],[b-8,53.4],[b-9.4,52]]),'#8f5a34','#e0a874',1);for(let y=44;y<53;y++)for(let x=b-10;x<b+10;x++)if(g.get(x,y)==='#e0a874'&&(floor((x+40)/3)+floor(y/2))%2)g.set(x,y,'#c98f5e');g.rect(b-12,42,24,2,'#ffe3c2');g.rect(b-12,44,24,1,'#8f5a34');g.lay(g.poly(g.mask(),[[b-9,43],[b+1,43],[b-4,50.6]]),'#e0709f',W,.8);for(const [x,y] of [[-6,44],[-3,44],[-5,46],[-2,46],[-4,48],[-8,44]])g.rect(b+x,y,1,1,'#ff7f9f');
 // lemonade with slices, two glasses
 const j=73;g.lay(g.poly(g.mask(),blob([[j-5,37],[j+5,37],[j+6.4,43],[j+5.6,52],[j-5.6,52],[j-6.4,43]],4)),'#e0b23a','#fff0a0',1);g.rect(j-5,37,10,3,'#f4fbff');g.rect(j-6,35,12,2,'#d9b98a');s1D(g,j-2,45,2,2,'#ffd257');s1D(g,j-2,45,1.2,1.2,'#fff8d0');s1D(g,j+2.4,48.6,2,2,'#ffd257');s1D(g,j+2.4,48.6,1.2,1.2,'#fff8d0');g.rect(j-4,41,1,8,W);g.rect(j+3,41,2,2,'#ff7f9f');g.rect(j+1,29,1,8,'#ff5c93');g.rect(j+2,28,3,1,'#ff5c93');
 for(const [x,k] of [[63,'#ff9cc4'],[84,'#a5d8ff']]){g.lay(g.poly(g.mask(),[[x-2.6,51],[x+3.6,51],[x+2.6,59],[x-1.6,59]]),mix(k,'#7a4a9a',.3),'#fff0a0',.8);g.rect(x-1,52,3,1,'#fffdf0');g.rect(x+1,46,1,6,k)}
 for(const [x,y,k] of [[18,57,0],[49,59,1]]){s1D(g,x+.5,y+1,6,1.9,'#e58fb0');s1D(g,x+.5,y+.6,5.2,1.4,W);k?s1R(g,x-3,y-5,'..ppp../.pWppp./ppppppp/.aaaaa./.babab.',{p:'#ff9cc4',W,a:'#d9a26a',b:'#f0c894'}):[-2,2].forEach(a=>s1Br(g,x+a+.5,y-4,1))}
},(g,t)=>{// bunting moves in the breeze
 const C=['#ff6f9f','#ffcf57','#7fcdf0','#c39ff7','#8fdc9c'];for(const [x0,x1,y0,y1,sag] of [[-17,83,2,1,8]])for(let k=0,n=round((x1-x0)/7.2);k<n*7;k++){const u=k/(n*7),x=lerp(x0,x1,u),y=lerp(y0,y1,u)+sin(u*PI)*sag;g.set(x,y,W);if(k%7===2){const c=C[floor(k/7)%5],o=sin(t*.16+k)*.9;for(let j=0;j<7;j++){const w=(6.6-j)*.5;for(let d=-w;d<w;d++)g.set(x+1.5+d+o*j/5,y+1+j,d<-w*.35?mix(c,W,.4):c)}}}
 for(const [x0,y0,c,e] of [[-16,33,'#fff3b8','#e0a53a'],[66,24,'#a5d8ff','#5fa8e6']]){const x=x0+sin(t*.05+y0)*10,y=y0+sin(t*.13+x0)*3,o=(t+x0>>1)&1;s1Fly(g,x,y,o,c,e,'#7a4a6e')}
},g=>{// two trees hold the bunting
 for(const [x,s] of [[-20,1],[88,-1]]){s1P(g,[[x-3,-2],[x+3,-2],[x+2.4,22],[x+3.4,42],[x+7,48.6],[x+1,47.6],[x-3,49],[x-7,48],[x-3.4,40],[x-2.6,20]],'#8a5a4a','#c48a66',1,1);g.rect(x-1,4,1,34,'#e6b48c');s1F(g,[[x-14,2,6],[x+14,1,5.4],[x-7,7,6],[x+7,6,5.6],[x-9,-5,7],[x+7,-5,7],[x,-1,7]],['#4fa874','#66c68c','#90df9c','#bff1b2','#ecfdd8']);for(const [a,b] of [[-9,4],[6,3],[0,-3],[12,-1],[-14,0]])s1R(g,x+a-1,b-2,'..g./rRr./rrrd/.rd.',{g:'#8a5a4a',r:'#ff6f86',R:'#ffb3bd',d:'#d6486a'})}},{sh:'#c9487f'});
// bakery: a pink shop that smells of fresh croissants. A long glass counter, bread and macarons on the shelf, an awning at the window
const S1BK={cup:['....r..../...rRr.../..fFfff../.fFffffs./.ffffffs./fffffffss/.pPpPpPp./.pPpPpPp./..pPpPp..',{r:'#ff4d6d',R:'#ffb3c4',p:'#ff8fb8',P:'#ffd3e2'}],
 slice:['..rr......./.rRrr....../wwwwwwwww../wwwwwwwwwww/yyyyyyyyyys/pppppppppps/yyyyyyyyyys/yyyyyyyyyys/eeeeeeeeeee',{r:'#ff4d6d',R:'#ffb3c4',w:'#fffdfb',y:'#ffe2a8',p:'#ff7f9f',s:'#f2c48a',e:'#d9b0c4'}],
 donut:['..ppppp../.pPPpppp./pPpppuppq/pup...ppq/ppp...ppq/apupppupa/.aaaaaaa./..aaaaa..',{p:'#ff9cc4',P:'#ffd9e8',q:'#e8709f',a:'#e0a874',u:'#fff3b8'}],
 macs:['..mMmmm../.mMmmmmm./..wwwww../.mmmmmmm./..lLlll../.lLlllll./..wwwww../.lllllll./..eeeee..',{m:'#8fdcb0',M:'#cdf5da',w:'#fffaf0',l:'#c39ff7',L:'#ebdfff',e:'#d9b0c4'}],
 roll:['..aaaaa../.abbbbba./abpppppba/abpbbbpba/abpbpppba/abpbbbbba/abppppppa/.aaaaaaa.',{a:'#d99a5c',b:'#ffe9bd',p:'#ff8fb8'}],
 tart:['..r.b.r.r../.rRbBrRrRb./yyyyyyyyyyy/aAaAaAaAaAa/.aAaAaAaAa./..eeeeeee..',{r:'#ff4d6d',R:'#ffb3c4',b:'#6f8fe0',B:'#c3d3ff',y:'#fff0b0',a:'#d99a5c',A:'#f0c48a',e:'#d9b0c4'}],
 cho:['....r..../...cCc.../..ccCccc./.cccccccd/.kkkkkkkk/.kKkKkKkK/.kkkkkkkk/..eeeeee.',{r:'#ff4d6d',c:'#8a5034',C:'#c98a5e',d:'#6b3722',k:'#a9683f',K:'#c98a5e',e:'#d9b0c4'}]},s1Bk=(g,x,y,k,o)=>{const [r,p]=S1BK[k];s1R(g,x,y-r.split('/').length,r,o?{...p,...o}:p)};
s1('bakery',g=>{// wall and floor
 for(let y=-8;y<64;y++)for(let x=-40;x<96;x++){if(y<44){const a=((x%12)+12)%12,b=((y+8+(floor((x+48)/12)&1)*7)%14);g.set(x,y,a===0?'#ffdbe4':(b===3&&(a===5||a===7))||(b===4&&a>4&&a<8)||(b===5&&a===6)?'#ffd3df':'#ffeef1');continue}
  const u=(x+.5-34)/(y-14)*4.6+50.5,v=floor(74/(y-33)*2.1);g.set(x,y,y<45?'#c98fa8':(floor(u)+v)&1?'#c9eedd':'#fffdf6')}
 // the shelf on the left: jars of macarons, loaves, a basket of baguettes
 for(let x=-40;x<13;x++){g.set(x,15,'#fff');g.set(x,16,'#e8b48a');g.set(x,17,'#c98f66')}for(const x of [-34,-14,8])s1P(g,[[x-1,18],[x+1,18],[x,21]],0,'#c98f66',0,0);
 const jar=(x,C)=>{g.rect(x,4,9,11,'#a9cdea');g.rect(x+1,5,7,10,'#eef8ff');g.rect(x+1,3,7,2,'#ff8fb8');g.rect(x+3,2,3,1,'#c9487f');C.forEach((k,n)=>{const X=x+1+(n%2)*4,Y=12-floor(n/2)*3;g.rect(X,Y,3,1,k);g.rect(X,Y+1,3,1,W);g.rect(X,Y+2,3,1,mix(k,'#7a4a6e',.18))});g.rect(x+1,5,1,8,W)};jar(-4,['#ff9cc4','#8fdcb0','#c39ff7','#ffd98a','#8fdcb0','#ff9cc4']);jar(-29,['#8fdcb0','#ffd98a','#ff9cc4','#c39ff7','#ffd98a','#8fdcb0']);
 for(const [x,a] of [[-17,-1.9],[-14,-1.6],[-11,-1.3]])for(let d=0;d<11;d++){const X=x+cos(a)*d,Y=11+sin(a)*d;s1D(g,X,Y,1.9,1.7,d%4===2?'#ffe3b0':'#e0a05a')}g.rect(-21,9,14,6,'#a8683c');g.rect(-20,10,12,5,'#e0a874');for(let k=0;k<12;k+=2)g.rect(-20+k,11+(k&2?0:2),2,1,'#c98f5e');
 s1B(g,9,12.4,4,3,['#b9743c','#d9964f','#f0bd7a','#ffe0ab']);g.rect(6,11,2,1,'#fff0cf');g.rect(9,10,2,1,'#fff0cf');s1B(g,-36,12,4.6,3.4,['#b9743c','#d9964f','#f0bd7a','#ffe0ab']);
 // window with its awning, the street in the sun
 const x0=44,x1=74;g.rect(x0-1,5,x1-x0+2,20,'#c9487f');g.rect(x0,6,x1-x0,19,W);for(let y=8;y<24;y++)for(let x=x0+2;x<x1-2;x++)g.set(x,y,y<13?'#bfe6ff':y<17?'#dff3ff':y<20?'#c2edc0':'#f7dcc4');s1C(g,63,13,2.4);s1F(g,[[67,17,2.6],[71,17.4,2.4],[69,15,2.6]],['#e58fb0','#ffb0ca','#ffcfdf','#ffeaf1']);for(const [x,w,k] of [[47,7,'#ffd9a0'],[54,6,'#cdb8ff']]){g.rect(x,14,w,9,k);g.lay(g.poly(g.mask(),[[x-1,14],[x+w/2,9.6],[x+w+1,14]]),0,'#ff8fb8',0);g.rect(x+1,16,2,2,'#fff6d0');g.rect(x+w-3,18,2,5,'#a8683c')}g.rect(58,6,2,19,W);g.rect(x0,23,x1-x0,2,W);g.rect(x0,24,x1-x0,1,'#f0a9c4');
 for(let x=x0-4;x<x1+4;x++){const u=(x-x0+4)/(x1-x0+8),k=floor((x-x0+4)/4),q=(x-x0+4)%4;for(let y=-1;y<11;y++){const w=y<8?1:0;if(y>8&&(y-8)>(q===0||q===3?1:2))continue;g.set(x,y,y===8?(k&1?'#f3d3df':'#d6568a'):k&1?(q>2?'#fbe6ee':W):(q<1?'#ffb0cc':'#ff7fab'))}}g.rect(x0-4,-2,x1-x0+8,1,'#c9487f');
 // the counter: marble, glass, sweets, pink wood
 g.rect(-40,25,136,3,'#fffdfb');g.rect(-40,25,136,1,W);g.rect(-40,27,136,1,'#e8c3d2');for(let x=-38;x<96;x+=11)g.rect(x,26,3,1,'#f0dce6');
 g.rect(-40,28,136,12,'#fff1dc');g.rect(-40,28,136,1,'#ffe0c0');g.rect(-40,39,136,1,'#e8b48a');
 const L=['tart','cup','donut','slice','macs','roll','cho','cup','slice','donut','tart'],C=[{},{f:'#fff6fa',F:W,s:'#f0cfe0'},{},{},{},{},{},{f:'#d9c6ff',F:'#f3ebff',s:'#b99af0',p:'#8fdcb0',P:'#cdf5da'},{},{p:'#8a5034',P:'#c98a5e',q:'#6b3722'},{}];for(let n=0,x=-40;x<96;n++){const k=n%11;s1Bk(g,x+1,39,L[k],C[k]);x+=S1BK[L[k]][0].split('/')[4].length+3}
 for(let x=-34;x<96;x+=26)for(let y=29;y<39;y++)for(const d of [0,1,4]){const X=x+d+(39-y)*.7,c=g.get(X,y);g.set(X,y,mix(c,W,.55))}for(let x=-40;x<96;x+=34)g.rect(x+9,28,1,12,'#ffb3cd');
 g.rect(-40,40,136,4,'#ff9cc4');g.rect(-40,40,136,1,W);g.rect(-40,43,136,1,'#c9487f');for(let x=-40;x<96;x+=6)hrt(g,x+3,42,'#ffd3e2',0);
 // on top: warm croissants, a till with a heart, a cake under glass, a pot of flowers
 g.rect(-12,23,26,2,'#c39ff7');g.rect(-11,23,24,1,'#ebdfff');const cr='....aaaa..../..aAbAbAba../.aAbAAbAAba./aAbAAbAAbAba/abAa....aAba/aba......aba/.a........a.',CR={a:'#a8642f',A:'#ffd08c',b:'#e09a4e'};for(const x of [-11,1])s1R(g,x,17,cr,CR);
 const c=53;s1D(g,c+.5,24.6,7,1,'#9a78e0');g.rect(c-1,22,3,2,'#9a78e0');s1D(g,c+.5,21.6,9,1.5,'#9a78e0');s1D(g,c+.5,21.2,8.2,1,'#efe4ff');g.rect(c-6,14,13,7,'#e0709f');g.rect(c-5,14,11,6,'#ffd3e2');g.rect(c-5,17,11,1,'#ff7f9f');g.rect(c-6,13,13,3,W);for(const a of [-5,-2,1,4])g.rect(c+a,16,2,1+(a&1),W);s1D(g,c+.5,13,6.4,1.2,W);for(const a of [-3.6,.5,4.6])s1Br(g,c+a,9.4,1);
g.lay(g.poly(g.mask(),[[-31,18],[-19,18],[-17,25],[-33,25]]),'#c9487f','#ff9cc4',1);g.rect(-28,14,7,4,'#c9487f');g.rect(-27,15,5,2,'#c2f0dc');for(let k=0;k<3;k++)g.rect(-29+k*3,20,2,1,W);hrt(g,-24.5,23,W,0);
 g.lay(g.poly(g.mask(),[[79,17],[87,17],[86,25],[80,25]]),'#5fa8e6','#d3ecff',1);for(const [x,y,n,k] of [[79,14,1,1],[87,14,1,0],[83,11.6,2,0]])s1Ro(g,x,y,n,k);
 // lamps
 for(const x of [17,36]){g.rect(x,-8,1,7,'#c98f66');g.lay(g.poly(g.mask(),[[x-1,-3],[x+2,-3],[x+6,3],[x-5,3]]),'#4fae94','#a5ecd2',1);g.rect(x-1,3,3,1,'#fff6cf');s1L(g,x+.5,5,7,'#fff3c0',.5,2,5)}
},(g,t)=>{for(let k=0;k<4;k++){const x=[-7,-3,5,9][k];for(let d=0;d<9;d++){const u=fr(t*.02+k*.27),y=16-d-u*4,X=x+sin(d*.7+t*.18+k*2)*1.4,c=g.get(X,y);if(c&&d<8-u*3)g.rect(X,y,d<4?2:1,1,mix(c,W,.8-d*.07))}}
 for(let n=0;n<4;n++)if((t*.1+n*.8)%3<1)star4(g,[49,59,17,36][n],[11,17,5,5][n],'#fff6d0',1)},0,{sh:'#c9487f'});
// swanlake: a big soft moon over a lilac lake; two swans glide past each other
const S1SW='.............ooo..../............owwwo.../...........owwKwbb../...........owwwpbbb./...........owwooo.../...........owwo...../............owwo..../..oo.........owwo.../.owwo..oooo...owwo../.owwwoowwwwoo.owwo../.osswwwwwwwwwoowwwo./..owwsswwwwwwwwwwwo./..osswwssswwwwwwwso./...osswwwwsswwwwso../....osssswwwwwsso.../......ooooooooo.....',S1SP={o:'#a88ad2',w:W,s:'#e4d5f5',b:'#ff9a5c',p:'#ffb3cd',K};
// a swan at x, y (its waterline), n what it wears: 0 a crown, 1 a bow, 2 a crown and three little ones behind it
const s1Swan=(s,t,x,y,fl,n)=>{x=round(x);y=round(y);for(let j=0;j<4;j++)for(let i=0;i<13-j*2;i++)if((i+j+(t>>2))%4)s.set(x+(fl?3:4)+j+i+round(sin(j*1.6+t*.2)*.8),y+1+j,j<2?'#d9c9f5':'#c4b0ee');for(let d=0;d<6;d++)s.set(x+(fl?20+d:-1-d),y+((d+(t>>3))%3?0:1),'#efe4ff');spr(s,x,y-15,S1SW,S1SP,0,fl);n===1?spr(s,x+(fl?3:12),y-7,'pp.pp/.pkp./pp.pp',{p:'#ff7fab',k:'#c9487f'}):spr(s,x+(fl?5:12),y-17,'y.y.y/yyryy',{y:'#ffc94d',r:'#ff5c93'});
 if(n>1)for(let k=0;k<3;k++){const X=x-9-k*9,Y=y-(sin(t*.2+k*1.9)>.3?1:0);spr(s,X,Y-6,'...ooo./..occKb/ooocco./occcco./occsso./.oooo..',{o:'#c08aa8',c:'#fff1f6',s:'#f3cfe0',K,b:'#ff9a5c'});s.rect(X+1,Y+1,5,1,'#c4b0ee')}};
s1('swanlake',g=>{s1S(g,['#9f90ea','#b49ff0','#cbb0f3','#e3c0f0','#f7cfe6','#ffe0e2'],37);
 for(let n=0;n<44;n++)g.set(-39+hxx(n+3)*134,-7+hxx(n+61)*30,n%3?W:'#fff0c0');
 // the moon
 const X=55,Y=14;s1L(g,X,Y,25,'#fff6e0',.5,4);s1D(g,X,Y,11.5,11.5,'#ffe2a8');s1D(g,X,Y,10.5,10.5,'#fffbe6');s1D(g,X+1.4,Y+1.6,8.6,8.4,'#fff3d2');s1D(g,X-1.4,Y-1.4,7.6,7.4,'#fffbe6');for(const [a,b,r] of [[4,-3,2],[-3,4,2.4],[5,5,1.4],[-5,-3,1.3],[0,-7,1.1]]){s1D(g,X+a,Y+b,r,r*.9,'#fbe3bd');s1D(g,X+a+.5,Y+b+.4,r*.7,r*.6,'#ffeccd')}
 s1C(g,41,22,2.6,['#fff3fa','#f7d6ec','#dcb4ea']);s1C(g,75,8,3.4,['#fff3fa','#f7d6ec','#dcb4ea']);s1C(g,-24,9,3.6,['#fff3fa','#f7d6ec','#dcb4ea']);
 // hills and the wood on the far shore
 s1H(g,x=>30+sin(x*.055+.6)*3+sin(x*.16)*1,['#e6c9f5','#c9a8ec','#bb9ae6'],38);for(let n=0;n<30;n++){const x=-41+n*4.7+sin(n*2)*1.6,h=2.4+hxx(n+5)*2.4;if(x>-14&&x<16)continue;s1D(g,x,36-h*.4,2.6,h,'#8f78d2');s1D(g,x-.6,35.4-h*.5,1.6,h*.7,'#a48ee0')}
 // a pavilion on its island
 const p=1;s1D(g,p,37,15,2.2,'#7f9ec0');s1D(g,p,36.4,14,1.7,'#a5d8c4');for(const [a,r] of [[-11.5,2.4],[11.5,2.6]])s1F(g,[[p+a-r*.8,33.6,r],[p+a+r*.8,33.8,r*.9],[p+a,30.6,r],[p+a,33,r]],['#5f8fa8','#7fb8b8','#a5d8c4','#d3f3dc']);
 g.rect(p-8,34,16,2,'#b99ade');g.rect(p-7,34,14,1,W);g.rect(p-6,24,12,10,'#ffe3b8');g.rect(p-6,24,12,3,'#fff3d2');for(const a of [-7,-3,1,5]){g.rect(p+a,24,2,10,'#c9b3ea');g.rect(p+a,24,1,10,W)}g.rect(p-8,22,16,2,'#b99ade');g.rect(p-8,22,16,1,W);for(let j=0;j<6;j++){const w=7.4*Math.sqrt(1-(j/6.4)**2);for(let x=floor(p-w);x<p+w;x++)g.set(x,21-j,x<p-w+1||x>p+w-1.4?'#9a5fb0':x<p-w*.3?'#ffc9de':x<p+w*.4?'#ff9cc4':'#e87fae')}g.rect(p-.5,13,1,2,'#ffd257');g.set(p-.5,12,'#fff3b8');
 // water in four tones, the shore and the moon in it
 for(let y=37;y<64;y++)for(let x=-40;x<96;x++)g.set(x,y,y<38?'#fbe0f0':y<41?'#cdb0f0':y<46?'#b79eea':y<53?'#a68fe2':'#9883d8');for(let y=38;y<46;y++)for(let x=p-8;x<p+8;x++)if((x+y)&1||y<42){const v=(y-38)/8;if(abs(x+.5-p)<7.6-v*2&&(y*3+x)%5)g.set(x,y,v<.55?'#e6cdf6':'#e2a8d8')}
},(g,t)=>{// ripples, the long path of the moon, and the swan with the bow further out
 for(let n=0;n<46;n++){const y=39+floor(hxx(n)*24),w=2+(y-38)*.26,x=-42+fr(hxx(n+30)+t*.0009)*142;g.rect(x,y,w,1,n%3?'#c4aef2':'#e3d0fb')}
 for(let y=38;y<63;y++){const w=5.4+sin(y*1.7)*1.4+(y-38)*.16,o=sin(y*.9+t*.16)*1.3;for(let x=-w;x<w;x++)if((floor(x+20)+y*2+(t>>2))%6<4||abs(x)<w*.35)g.set(55+x+o,y,abs(x)<w*.5?'#fff6d6':'#ffe2c4')}
 for(const k of [0,.5])s1Swan(g,t,98-fr(t/650+.627+k)*160,45-sin(t*.12+k*9)*.5,true,k?0:1);
},g=>{// lilies and reeds
 const pad=(x,y,z,f)=>{s1D(g,x+.5,y+.8,3.4*z+1,1.1*z+.6,'#5a86b4');s1D(g,x+.5,y+.4,3.4*z,1.1*z,'#8fd6bc');g.set(x+z*1.6,y,'#5a86b4');if(f)s1R(g,x-3,y-5,'...p.../.p.P.p./pPpPpPp/pPPyPPp/.pPyPp./..ppp..',{p:'#ff86b8',P:'#ffd9ea',y:'#fff0a0'})};
 for(const [x,y,z,f] of [[-12,56,1.5,1],[-3,59,1.1,0],[-22,49,1,1],[66,57,1.5,1],[75,60,1.2,0],[82,50,1,1],[43,60,1,0],[-31,57,1.3,0],[90,58,1.3,0]])pad(x,y,z,f);
 for(const [x,h,l] of [[-37,24,-1],[-34,30,0],[-31,21,1],[-9,13,-1],[-6,17,0],[73,20,-1],[77,28,0],[81,23,1],[62,12,1],[92,26,0]]){const b=h<18?66:65;for(let d=0;d<h;d++){g.set(x+l*d*d*.006,b-d,d%2?'#5fa88f':'#79c4a4')}const X=x+l*h*h*.006;g.rect(X-1,b-h-6,3,7,'#8a5a5a');g.rect(X-1,b-h-6,1,7,'#c08a78');g.set(X,b-h-7,'#c08a78');for(let d=0;d<h*.6;d++)g.set(x+2+d*.34*(l||1),b-d*1.1,'#8fd6bc')}
},{sh:'#5a4ab8',over:1,front(s,t){// the family swims in front of Berry's shadow
 for(const k of [0,.5])s1Swan(s,t,-62+fr(t/540+.616+k)*160,56+sin(t*.12+k*9)*.7,false,k?1:2)}});
// starry: a violet night, a sleepy moon and one lit house
s1('starry',g=>{s1S(g,['#8f7fdc','#a78fe6','#c0a2ec','#d9b5ee','#f0c8ea','#ffdbe6'],37);
 for(let n=0;n<40;n++)g.set(-38+hxx(n+1)*132,-6+hxx(n+77)*32,n%3?W:'#ffe9b0');
 s1L(g,50,10,18,'#fff0d8',.36,3);const m=g.disc(g.mask(),50,10,8.6),h=g.disc(g.mask(),54.6,6.6,7.6);for(let n=0;n<9792;n++)if(h[n])m[n]=0;g.lay(m,'#e8b04a','#fff0b4',1);for(const [x,y] of [[43,9],[44,10],[45,10],[46,9],[47,13],[48,12]])g.set(x,y,'#b87a3a');g.rect(43,12,2,1,'#ff9cb8');
 s1H(g,x=>31+sin(x*.075+1)*2.6+sin(x*.19)*1.2,['#e3c4f5','#c9abee','#ba9ae6'],64);
 const A='#8f80d6';s1H(g,x=>39-4*Math.exp(-(((x-2)/17)**2))-3.4*Math.exp(-(((x-66)/22)**2))+sin(x*.09+2.4)*.8,['#cbbaf6','#a694e4',A],64);
 const tr=(x,y,z,C)=>{g.rect(x-1.1*z,y,2.2*z,8*z,'#6f5cb4');s1F(g,[[x-4*z,y+.4*z,3*z],[x+4*z,y+.6*z,2.8*z],[x-2.2*z,y-3.2*z,3.2*z],[x+2.6*z,y-3*z,3.1*z],[x,y-5.6*z,3.2*z],[x,y-.4*z,3.4*z]],C)},N1=['#5f55ac','#7776cc','#8f9ee0','#b0c4f0','#dfeaff'];
 tr(-22,31,1.3,N1);tr(-33,34,1,N1);tr(56,34,.95,N1);tr(66,32,1.35,N1);tr(82,34,1.1,N1);
 for(const [x,y] of [[-25,27],[-19,31],[-23,33],[63,27],[69,31],[64,33],[56,33],[70,25],[60,31]])g.set(x,y,'#ffe58a');
 const N='#7ec4b4';s1H(g,x=>43+sin(x*.11)*.8,['#cdf3dc','#9adac4',N],64);
 // the house
 g.rect(4,22,3,5,'#b0689e');g.rect(3,21,5,1,'#ffd3e6');g.rect(-6,32,14,12,'#efe0ff');g.rect(5,32,3,12,'#d0b8f2');g.lay(g.poly(g.mask(),[[-9.4,34],[-3,23.6],[5,23.6],[11.4,34]]),'#c9487f','#ff8fb8',1);for(let y=26;y<33;y+=2)for(let x=-10+(y%4?1:3);x<12;x+=4)if(g.get(x,y)==='#ff8fb8'&&g.get(x+1,y)==='#ff8fb8')g.rect(x,y,2,1,'#ffbdd4');g.rect(-6,34,14,1,'#b590de');
 g.rect(-5,36,5,5,'#c9487f');g.rect(-4,37,3,3,'#ffe58a');g.set(-4,37,W);g.rect(2,37,4,7,'#c9487f');g.rect(3,38,2,6,'#ff9cc4');g.set(4,41,'#ffe58a');hrt(g,1.5,29.5,'#ffe58a',0);
 s1W(g,[[4,44.6,1.2],[11,45.6,1.8],[21,46.6,4],[32,48.6,8],[34,54,11],[26,66,19]],'#e9dcfa','#bfa9ea');s1L(g,-2.5,38.5,5,'#fff0b0',.3,1);g.rect(2,44,4,1,'#ffe9a0');
 s1T(g,46,63,N,['#aee6ce','#66b0a8'],1,3);
 for(const [x,y,k] of [[-31,55,1],[-20,50,0],[-12,57,1],[64,49,1],[73,54,0],[80,50,1],[89,57,0]])flo(g,x,y,k?W:'#e2d0ff');
 for(const [x,y,r,a] of [[4,55,3.2,.2],[-4,52,2.6,.6],[53,52,3.2,.1],[60,56,2.8,.5]]){lf(g,x,y+2,2.7,6,1.6,'#3f8f86','#7fd0b4');lf(g,x,y+2,.4,6,1.6,'#3f8f86','#7fd0b4');blm(g,x,y,r,W,'#a98be0','#ffe58a',a)}
},(g,t)=>{for(const [x,y,b] of [[22,2,1],[34,5,0],[-15,6,1],[74,9,1],[-30,15,0],[90,6,1]])s1R(g,x-4,y+round(sin(t*.08+x)*.8),b?S1STAR:S1ST,{o:'#e8b04a',y:'#ffe58a',W});
 for(let n=0;n<9;n++)if((t*.13+n*.9)%3<1){const x=[-34,-6,12,29,39,63,68,90,-22][n],y=[4,17,8,-3,-2,4,20,18,-4][n];star4(g,x,y,'#fff3c8',1)}
 for(let n=0;n<3;n++){const u=fr(t*.012+n/3);hrt(g,6+sin(u*7+n)*1.4-u*5,20-u*15,u<.55?'#ffd3e6':'#e6c6f2',u>.12&&u<.7?1:0)}
 const u=fr((t+56)/90)*6-4.6;if(u>0&&u<1.15)for(let d=19;d>=0;d--){const x=64-u*92+d*1.6,y=-7+u*24-d*.42;if(d<1)star4(g,x,y,'#fff3c8',2);else if(d>2)g.rect(x,y,d<9?2:1,1,d<6?W:d<12?'#ffe9c8':'#f6cdee')}},0,{sh:'#5a3aa0'});
// swing: a warm afternoon under the big tree
s1('swing',g=>{s1S(g,['#a4d9ff','#bfe5ff','#d9f1ff','#f0faff','#fff8ea'],34);
 s1C(g,-24,20,3.6);s1C(g,70,17,4.2);s1C(g,38,31,2.4);
 s1H(g,x=>31+sin(x*.06+2)*2.4,['#e4f7e4','#cdeed6','#bfe7cd'],64);for(const [x,y,r] of [[-30,32,2.4],[-25,33,1.8],[64,31,2.2],[69,32,2.8],[75,32,2],[90,30,2.4]])s1F(g,[[x-r*.7,y,r],[x+r*.8,y+.3,r*.9],[x,y-r*.8,r]],['#93cfa8','#a8dcb6','#bde9c4','#d8f5d6']);
 s1H(g,x=>37+sin(x*.05+.4)*1.8,['#eafbd6','#c9f0b8','#b4e7a8'],64);
 const N='#9bdd94';s1H(g,x=>43+sin(x*.09+1)*.7,['#eafcce','#b9ecA8',N],64);
 for(const [x,y,a,b] of [[-20,49,7,1.6],[7,51,6,1.4],[52,47,9,1.6],[70,52,7,1.8],[30,58,9,1.8]])s1D(g,x,y,a,b,'#b9eca8');
 s1T(g,45,63,N,['#c9f4b4','#74c784'],1,8);
 // the trunk with a carved heart
 const T=['#8a5a4a','#c48a66','#e6b48c'];s1P(g,[[-6.4,4],[4.4,4],[4,20],[4.6,36],[8.6,46],[3,47.4],[-1,46],[-5,48.4],[-13,47],[-8,38],[-7,20]],T[0],T[1],1,1);for(const [x,y,h] of [[-5,10,30],[-4,14,24],[-6,40,5]])g.rect(x,y,1,h,T[2]);for(const [x,y,h] of [[2,9,9],[3,26,8],[0,38,6],[-3,42,3]])g.rect(x,y,1,h,'#a87054');hrt(g,-.4,31.5,'#ff8fb0',1);
 s1P(g,[[2,11],[12,6.6],[30,4.6],[52,3.4],[74,2],[74,5],[52,6.6],[30,7.6],[14,10],[4,16]],T[0],T[1],1,1);
 for(const [x,y] of [[-32,52],[-26,57],[-15,55],[14,55],[46,55],[62,50],[69,57],[78,51],[88,56],[52,58]])flo(g,x,y,x%4?W:'#ffc4d9');
},(g,t)=>{const a=sin(t*.11)*1.7,X=(x,y)=>x+a*(y-4)/36;for(const [x,s] of [[47,-1],[57,1]]){for(let y=5;y<38;y++){g.set(X(x,y),y,'#b9805c');g.set(X(x,y)+1,y,'#f0cda6')}
  for(let y=6;y<37;y++){const o=[0,1,2,1,0,-1][y%6];g.set(X(x,y)+o,y,y%3?'#5cc488':'#a9eba9')}for(let n=0;n<5;n++)flo(g,X(x,10+n*6)+(n+(s>0)&1),10+n*6+(s>0),['#ff86b0',W,'#c9acff',W,'#ff86b0'][n],'#ffc94d')}
 const x=X(0,38);g.rect(x+43,38,19,3,'#a8683c');g.rect(x+44,38,17,2,'#e0a874');g.rect(x+44,38,17,1,'#ffe3c2');g.lay(g.poly(g.mask(),blob([[x+45,38],[x+46,34.6],[x+52.5,34],[x+59,34.6],[x+60,38]])),'#d6568a','#ff9cc4',1);g.rect(x+48,35,5,1,'#ffd3e2');
 for(const k of [48,59]){const c=X(k,38);s1R(g,c-3,39,'pp...pp/pqp.pqp/.ppkpp./.pp.pp./.p...p.',{p:'#ff7fab',q:'#ffc4d9',k:'#c9487f'})}
},g=>{const G=['#4fa874','#66c68c','#90df9c','#bff1b2','#ecfdd8'],L=[];for(let n=0;n<15;n++){const x=-42+n*8.4;L.push([x,-3+sin(n*1.7)*2,6.4+sin(n*2.3)])}for(const [x,y,r] of [[-34,6,5],[-24,8,5.4],[-15,5,4.6],[8,5,3.6],[20,3,3.4],[40,2.6,3.6],[67,4,4.6],[76,5,5]])L.push([x,y,r]);s1F(g,L,G);
 for(const [x,y] of [[-30,11],[-19,13],[-10,10],[72,10],[80,11],[63,9]]){g.rect(x,y,2,1,G[2]);g.set(x+1,y+1,G[1])}
 for(const [x,y,r,k,a] of [[1,55,3,'#ffd3e2',.3],[8,57.6,2.6,W,0],[-7,53,2.6,W,.5],[63,55,3,W,.2],[56,57.6,2.6,'#ffd3e2',.6]]){lf(g,x,y+2,2.7,6,1.7,'#4fa874','#90df9c');lf(g,x,y+2,.4,6,1.7,'#4fa874','#90df9c');blm(g,x,y,r,k,'#f27fa5','#ffc94d',a)}},{sh:'#2f8f7a'});
// snowday: soft hills, pines with bows and a snow bunny that waves
const s1Pine=(g,x,y,z,bow)=>{const C=['#3f8f8a','#5fb8a4','#86d6bd'];g.rect(x-1*z,y-2*z,2*z,3*z,'#a8785c');for(let n=0;n<3;n++){const b=y-2*z-n*5.4*z,w=(7.6-n*1.9)*z,h=8.4*z;s1P(g,[[x-w,b],[x-w*.5,b-h*.42],[x,b-h],[x+w*.5,b-h*.42],[x+w,b],[x+w*.6,b+1.1*z],[x+w*.2,b+.2*z],[x-w*.2,b+1.2*z],[x-w*.6,b+.3*z]],C[0],C[1],1,0);
  const m=g.poly(g.mask(),[[x-w*.92,b-.4],[x-w*.5,b-h*.42],[x,b-h],[x+w*.5,b-h*.42],[x+w*.3,b-h*.36],[x+w*.1,b-h*.5],[x-w*.1,b-h*.3],[x-w*.3,b-h*.36],[x-w*.5,b-h*.08]]);g.fill(m,W);g.rect(x+w*.14,b-h*.2,2*z,1,C[2]);g.rect(x-w*.3,b-h*.1,1.6*z,1,C[2])}
 for(const [a,b,k] of [[-3,-4,'#ff8fb8'],[2.4,-6,'#ffd257'],[-1.4,-9.4,'#cdb0ff'],[3,-3,'#ff8fb8'],[1,-12,'#ff8fb8']])g.rect(x+a*z,y+b*z,max(1,z),max(1,z),k);if(bow)s1R(g,x-4,y-20*z-2,'pp..k..pp/pqpkpkpqp/ppp.k.ppp/..p...p..',{p:'#ff5c93',q:'#ffc4d9',k:'#c9487f'})};
s1('snowday',g=>{s1S(g,['#97c6fb','#aed4ff','#c8e2ff','#e0ecff','#fbeef8'],34);
 s1C(g,-24,8,3.4,[W,'#f3f6ff','#cfdcf6']);s1C(g,20,2,3,[W,'#f3f6ff','#cfdcf6']);s1C(g,74,13,4,[W,'#f3f6ff','#cfdcf6']);
 s1H(g,x=>29+sin(x*.06+1)*3+sin(x*.13)*1,[W,'#e6eefe','#d6e4fb'],64);for(const [x,y,z] of [[-34,30,.42],[-22,29,.5],[62,31,.44],[69,29,.5],[77,28,.42]])s1Pine(g,x,y,z);
 s1H(g,x=>36+sin(x*.055+3.4)*2.4,[W,'#f0f6ff','#e3edfd'],64);
 s1Pine(g,-27,44,1.3,1);s1Pine(g,83,45,1.25,1);s1Pine(g,-3,43.6,1.12,1);
 s1H(g,x=>43.4+sin(x*.09)*1,[W,W,'#f1f6ff'],64);for(const [x,y,w] of [[-30,50,9],[-8,55,12],[10,49,6],[26,57,11],[58,57,10],[70,50,8],[84,55,9]]){g.rect(x,y,w,1,'#d3e2fa');g.rect(x+2,y+1,w-5,1,'#e3edfd')}
 for(const [x,y] of [[-22,52],[-3,50],[17,54],[38,55],[48,51],[66,54],[78,57],[90,50]])star4(g,x,y,'#bcd6ff',1);
 // a mound with little presents on the left
 for(const [x,y,w,h,k,e,b] of [[4,41,9,8,'#ffb3cf','#d6568a',W],[-3,45,7,6,'#cdb8ff','#8a68d4','#fff3b8']]){g.rect(x,y,w,h,e);g.rect(x+1,y+1,w-2,h-2,k);g.rect(x+floor(w/2),y,1,h,b);g.rect(x-0,y+2,w,1,b);s1R(g,x+floor(w/2)-2,y-2,'bb.bb/.bbb.',{b:e})}
},(g,t)=>{
 // the bunny: ears, head, scarf, body and an arm that waves
 const E='#93b2e6',S='#dbe7fc',x=53,w=sin(t*.5),T=(a,b,rx,ry)=>{s1D(g,a,b,rx+1,ry+1,E);s1D(g,a,b,rx,ry,S);s1D(g,a-.7,b-.8,rx-.8,ry-.9,W)};
 s1D(g,x,49.6,9,1.8,'#cfdef8');for(const o of [-3,3]){s1D(g,x+o,20,2.5,6.5,E);s1D(g,x+o,20,1.5,5.5,W);g.rect(x+o-.6,17,1,6,'#ffa9c8')}
 T(x,42.6,6.6,6.4);T(x,30,5.8,5.4);
 g.rect(x-3,28,1,2,K);g.rect(x+2,28,1,2,K);g.rect(x-1,30,2,1,'#ff6fa0');g.set(x-2,31,'#c9487f');g.set(x+1,31,'#c9487f');g.rect(x-1,32,2,1,'#c9487f');g.rect(x-5,31,2,1,'#ffb3cd');g.rect(x+3,31,2,1,'#ffb3cd');
 for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)g.set(x+i-.5,34.6+j+(abs(i)>3?-1:0),(i+9)%4<2?'#ff5c93':'#ffc4d9');for(let j=0;j<7;j++)for(let i=0;i<3;i++)g.set(x+2+i+(j>3&&w>0?1:0),37+j,j%4<2?'#ff5c93':'#ffc4d9');
 hrt(g,x-1.5,42.5,'#ff8fb8',0);hrt(g,x-1.5,46.5,'#ff8fb8',0);
 const a=-2.3+w*.45;for(let d=0;d<7;d++){const X=x-5.4+cos(a)*d,Y=39+sin(a)*d;s1D(g,X,Y,1.7,1.7,d<6?E:E)}for(let d=0;d<7;d++)s1D(g,x-5.4+cos(a)*d,39+sin(a)*d,1.05,1.05,W);s1D(g,x+7,41.6,1.8,2.4,E);s1D(g,x+7,41.6,1,1.6,W);
 // snow, near flakes big and quick, far ones small
 for(let n=0;n<84;n++){const z=n%3,y=-9+fr(t*(.006+z*.005)+hxx(n))*74,X=-40+fr(hxx(n+90)-t*.0012*(z+1))*136+sin(t*.09+n)*1.4;if(z>1){g.rect(X,y,2,2,W)}else g.set(X,y,z?W:'#f3f8ff')}
},0,{sh:'#5f86d8'});
// podium: first place between velvet curtains, with a cup and confetti
s1('podium',g=>{for(let y=-8;y<46;y++)for(let x=-40;x<96;x++){const a=Math.atan2(y-24,x-34)/tau*22,d=Math.hypot(x-34,(y-24)*1.1);g.set(x,y,(floor(a+50)&1)?(d<26?'#fff8fb':'#ffeaf2'):(d<26?'#ffeef5':'#ffdce9'))}
 for(let n=0;n<26;n++){const x=-30+hxx(n+3)*128,y=8+hxx(n+44)*32;n%3?g.set(x,y,'#ffc4d9'):star4(g,x,y,'#ffd98a',1)}
 // boards
 for(let y=42;y<64;y++)for(let x=-40;x<96;x++){const u=(x+.5-34)/(y-8)*5.4;g.set(x,y,y<43?'#fff0e0':fr(u)<.055*30/(y-8)+.03?'#e5b08e':(floor(u)+80)%2?'#f9d5b8':'#f5cbaa')}
 // the steps: top, edge, front
 const box=(x,w,y,f,F,E)=>{g.rect(x,y,w,f,'#ffe3ee');g.rect(x+1,y,w-2,f-1,'#fff3f8');g.rect(x-1,y+f,w+2,2,'#ffd257');g.rect(x-1,y+f+1,w+2,1,'#d9922e');g.rect(x,y+f+2,w,64,F);g.rect(x+w-3,y+f+2,3,64,E);g.rect(x,y+f+2,1,64,'#ffb3cd')};
 box(-2,19,46,3,'#ff8fb8','#e86a9c');box(50,18,48,3,'#ff8fb8','#e86a9c');box(16,36,41,4,'#ff7fab','#e05a90');
 const S9='......o....../.....oyo...../.....oyo...../....oyYyo..../oooooyYyooooo/.oyyyyYyyyyo./..oyyYWYyyo../...oyyYyyo.../...oyyyyyo.../..oyyyoyyyo../..oyoo.ooyo../..oo.....oo..';s1R(g,28,47,S9,{o:'#d9922e',y:'#ffd257',Y:'#ffd257',W:'#ffd257'});g.rect(34,51,1,5,'#c9487f');g.set(33,52,'#c9487f');g.rect(33,56,3,1,'#c9487f');g.rect(34,49,1,1,W);
 for(const [x,y] of [[5,54],[56,56]])hrt(g,x+2.5,y+1,'#ffd3e2',1);
 // roses on the left step, the cup on the right one
 g.lay(g.poly(g.mask(),[[3,40],[12,40],[10,48],[5,48]]),'#9a78e0','#d9c6ff',1);for(const [a,L] of [[-2.7,7],[-.4,7],[-1.2,8],[-2,8]])lf(g,7.5,40,a,L,1.6);for(const [x,y,c] of [[3,37,1],[12,37,0],[7.5,33.6,0],[5,40,0],[10.4,40,2]])s1Ro(g,x,y,2,c);
 const c=56,G1='#d9922e';for(const s of [-1,1])for(let a=-1.7;a<1.7;a+=.12)g.rect(c-1+s*(5.4+cos(a)*3),35+sin(a)*3.2,2,1,G1);g.lay(g.poly(g.mask(),blob([[c-6.6,30],[c+6.6,30],[c+5.8,38],[c+2,42],[c-2,42],[c-5.8,38]],4)),G1,'#ffd257',1);g.rect(c-4,32,2,5,'#fff3b8');g.rect(c+3,32,2,5,'#f2b43c');g.rect(c-7,29,14,2,'#fff3b8');g.rect(c-7,31,14,1,G1);g.rect(c-1,42,3,4,G1);g.rect(c-1,42,1,4,'#ffe58a');g.rect(c-5,46,11,3,'#c9487f');g.rect(c-4,46,9,2,'#ff9cc4');hrt(g,c+.5,36,'#ff5c93',1);
 // curtains, tied back
 for(const s of [-1,1]){const X=x=>s<0?x-4:72-x;for(let y=-8;y<60;y++){const e=y<29?6.6-3.6*cos(min(PI/2,(29-y)/24*PI/2)-.0)*1.6+(29-y)*.02:min(5.4,.84+(y-29)*.42),w=s<0?e:e;for(let x=-40;x<w;x++){const u=(x-w)/(1+abs(y-29)*.024),k=((floor(u*1)%7)+7)%7;g.set(X(x)-(s>0?1:0),y,x>w-1.4?'#c9386f':k<1?'#d6447c':k<3?'#ee6295':k<5?'#ff86b0':k<6?'#ffa6c6':'#ee6295')}}
  for(let x=-40;x<2;x++){const y=28+round(sin(min(0,x)*.12)*1.4);g.rect(X(x)-(s>0?1:0),y,1,2,(x&1)?'#ffd257':'#d9922e')}g.rect(X(0)-1,30,3,2,'#ffd257');for(let k=0;k<3;k++)g.rect(X(0)-1+k,32,1,5,k&1?'#fff0a8':'#e9a93a')}
 // swags along the top
 for(let n=-3;n<=3;n++){const c=34+n*21;for(let x=-11;x<=11;x++){const d=round(5.6-(x/10.5)**2*6.6);for(let y=-8;y<=d;y++)g.set(c+x,y,y>d-1?'#d9922e':y>d-2?'#ffd257':['#ff8fb4','#f56d9e','#ff86b0','#ffa6c6','#ee6295'][((y+floor((x/10.5)**2*7)+20)>>1)%5])}}
 for(let n=-3;n<=4;n++){const c=23.5+n*21;g.rect(c-1,-8,3,10,'#ff9cc0');g.rect(c-1,1,3,2,'#ffd257');for(let k=0;k<3;k++)g.rect(c-1+k,3,1,4,k&1?'#fff0a8':'#e9a93a')}
},(g,t,i,r,q)=>{s1Sh(g,q,41,'#c9487f',4);const C=['#ff5c93','#ffd257','#8fe0ac','#a5d8ff','#cdb0ff','#ffffff'];for(let n=0;n<58;n++){const u=fr(t*(.009+hxx(n+7)*.007)+hxx(n)),x=-40+hxx(n+20)*136+sin(t*.13+n)*3,y=-6+u*66,f=(t+n*3>>1)%4;if(y<62)g.rect(x,y,f<2?2:1,f===1||f===3?1:2,C[n%6])}},0,{sh:0});
// beach: a pink sunset, waves that roll in, a striped parasol and a palm
const s1Frond=(g,x,y,X,Y,b,w,C)=>{const n=14,U=[],D=[];for(let i=0;i<=n;i++){const u=i/n,q=v=>[x+(X-x)*v,y+(Y-y)*v-b*4*v*(1-v)],[a,c]=q(u),[d,e]=q(u+.04),l=Math.hypot(d-a,e-c)||1,nx=-(e-c)/l,ny=(d-a)/l,k=nx*0+ny>0?1:-1,h=w*sin(PI*min(1,u*.92+.08));U.push([a-nx*k*h*.36,c-ny*k*h*.36]);D.unshift([a+nx*k*h*(i&1?1.15:.5),c+ny*k*h*(i&1?1.15:.5)])}s1P(g,[...U,...D],C[0],C[1],.9,0);for(let i=1;i<n*2-1;i++){const u=i/n/2;g.set(x+(X-x)*u,y+(Y-y)*u-b*4*u*(1-u),C[2])}};
s1('beach',g=>{s1S(g,['#ff9fc0','#ffb3be','#ffc8bb','#ffdcc0','#fff0cf'],31);
 s1L(g,53,27,26,'#fff3cf',.5,4);s1D(g,53,27,9,9,'#ffd98a');s1D(g,52.6,26.6,8,8,'#fff3bf');
 const C=['#fff0e6','#ffd0d8','#f79fc4'];s1C(g,-24,9,4,C);s1C(g,24,4,3,C);s1C(g,-2,22,2,C);s1C(g,85,21,3,C);
 for(let y=31;y<50;y++)for(let x=-40;x<96;x++)g.set(x,y,y<32?'#d9f3f0':y<35?'#7fc4e6':y<39?'#93d4ea':'#aee4ee');
 g.lay(g.poly(g.mask(),[[-33,24],[-24,24],[-25,18],[-28,16],[-31,18]]),0,0);// a little boat far out
 g.lay(g.poly(g.mask(),[[-30,28.6],[-19,28.6],[-21,32],[-28,32]]),'#a8567a','#ff9cc4',.8);g.lay(g.poly(g.mask(),[[-25,16],[-25,28],[-32,28]]),'#d98aa8',W,.8);g.lay(g.poly(g.mask(),[[-24,18],[-24,28],[-19,28]]),'#d6568a','#ffb3d0',.8);
},(g,t)=>{for(let y=32;y<45;y++){const w=3.5+(y-32)*.55;for(let x=-7;x<8;x++)if(abs(x)<w&&(x+y*3+(t>>2))%5<3&&y%2)g.set(53+x+sin(y*2+t*.2)*1.4,y,y<37?'#fff3cf':'#fff9e6')}
 for(let k=0;k<4;k++){const u=fr(t*.0075+k/4),y=32.6+u**1.7*13,m=.4+u;for(let x=-40;x<96;x++){const a=y+sin(x*.13+k*2+t*.05)*m*.9+sin(x*.31+k)*m*.4;if(sin(x*.21+k*1.7+t*.03)>-.75+u*.5||u>.6){g.rect(x,a,1,u>.62?2:1,W);if(u>.35)g.set(x,a+(u>.62?2:1),'#d6f3f4')}}}
 const s=sin(t*.09)*1.7;for(let x=-40;x<96;x++){const a=round(44.4+sin(x*.075+1)*1.3+s+sin(x*.24+t*.05)*.5),b=round(46.6+sin(x*.075+1)*1.3);for(let y=a;y<64;y++){const d=y-a;g.set(x,y,d<1?W:d<2?'#fff3e4':y<b+2?'#f3c79c':y<b+3?'#ffe0b0':(x*7+y*13)%37<1?'#f3c48e':(x*5+y*11)%53<1?'#fff6dc':'#ffe6ba')}}
},g=>{
 // parasol, towel, ball
 g.lay(g.poly(g.mask(),[[-24,52],[1,52],[4,57],[-26,57]]),'#9a78e0',W,.8);for(let k=0;k<6;k++)g.lay(g.poly(g.mask(),[[-23+k*4.4,52.8],[-21+k*4.4,52.8],[-22+k*4.9,56.4],[-24.4+k*4.9,56.4]]),0,'#cdb0ff',0);
 for(let y=30;y<54;y++){g.set(-4+(y-30)*-.16,y,W);g.set(-3+(y-30)*-.16,y,'#e0a0bc')}
 const R=(a,b)=>{const c=cos(-.14),s=sin(-.14);return[-3+a*c-b*s,34+a*s+b*c]},m=g.mask(),P=[];for(let i=0;i<=24;i++){const a=PI*i/24;P.push(R(-cos(a)*14,-sin(a)*13))}for(let i=0;i<=24;i++){const u=1-i/24;P.push(R(-14+28*u,abs(sin(u*PI*4))*-2.2+1.4))}g.poly(m,P);const d=g.dist(m);
 for(let n=0;n<9792;n++)if(m[n]){const x=n%136-40+.5+3,y=(n/136|0)-8+.5-34,c=cos(.14),s=sin(.14),a=x*c-y*s,b=x*s+y*c,k=a/max(.6,Math.sqrt(max(.02,1-(b/13.6)**2))*14),j=floor((k+1)*3.5);g.c[n]=d[n]<=1?'#c9487f':j&1?(k<-.1?W:'#ffe9f1'):(k<-.1?'#ff8fb8':'#f56d9e')}const T=R(0,-14);s1D(g,T[0],T[1],1.4,1.4,'#c9487f');
 for(let j=-5;j<5;j++)for(let i=-5;i<5;i++){const d=Math.hypot(i+.5,j+.5);if(d<5.1)g.set(12+i,53+j,d>4.05?'#c9487f':Math.hypot(i+2,j+2.4)<1.3?W:[W,'#ff8fb8',W,'#8fd8f0',W,'#ffd257'][floor((Math.atan2(j+3,i+2.5)+PI)/tau*6)%6])}
 // shell and starfish
 const sh=(x,y,z,C)=>{const Q=[[x-1.6*z,y]];for(let i=0;i<=20;i++){const a=PI*i/20;Q.push([x-cos(a)*6*z,y-sin(a)*6.4*z*(.92+.08*abs(cos(a*5)))])}Q.push([x+1.6*z,y]);g.lay(g.poly(g.mask(),Q),C[0],C[1],1);for(let i=1;i<5;i++){const a=PI*(i/5);for(let r=2*z;r<5.4*z;r+=.5)g.set(x-cos(a)*r,y-sin(a)*r,C[2])}g.rect(x-2.4*z,y-1,4.8*z,2,C[0]);g.rect(x-1.6*z,y-1,3.2*z,1,C[1])};
 sh(53.5,56,1,['#c9487f','#ffc4d9','#ff8fb8']);sh(64,53,.6,['#9a78e0','#e6d6ff','#b99af0']);s1R(g,24,54,'...o.../..oyo../oooyooo/.oyyyo./.oyoyo./.oo.oo.',{o:'#e58a5a',y:'#ffc49a'});
 // palm
 const T1=['#a5705a','#d9a27e','#f0c8a2'];s1P(g,[[72,56],[70,40],[66,24],[60.6,6],[64,5],[69.6,22],[74,38],[77,56]],T1[0],T1[1],1,1);for(let k=0;k<11;k++){const y=11+k*4.2,x=62.2+(y-6)*.262-(y>30?(y-30)*.06:0);g.rect(x-.6,y,4+k*.12,1,T1[0]);g.rect(x-.6,y+1,2,1,T1[2])}
 const L=['#3f9a6e','#66c98c','#b9f0b0'],M=['#38886a','#4fb57e','#8fe0a0'];for(const [X,Y,b] of [[52,19,5],[76,20,5],[88,10,7],[41,9,7]])s1Frond(g,62,5,X,Y,b,4.6,M);for(const [X,Y,b] of [[45,0,5],[56,-9,2],[72,-9,3],[82,0,6]])s1Frond(g,62,5,X,Y,b,4.6,L);s1B(g,60,8.6,2.2,2.2,['#8a5034','#b9805c','#c98f66','#e6b98c']);s1B(g,64.4,8.8,2.2,2.2,['#8a5034','#b9805c','#c98f66','#e6b98c']);
},{sh:'#d9705a'});
// paris: a lilac evening on the terrace, and the tower that sparkles
const S1TW=y=>{y*=1.17;return y<4?.6:y<9?1.7:y<23?2+(y-9)*.14:y<34?4.4+(y-23)*.32:8.2+(y-34)**1.25*.42},s1Tw=y=>{y*=1.17;return y<23?0:y<34?.6+(y-23)*.2:4+(y-34)**1.2*.42};
s1('paris',g=>{const X=55;s1S(g,['#a08be2','#b79be8','#d0aeea','#e9c0e6','#fbd0dc','#ffe2d4'],42);
 for(let n=0;n<34;n++)g.set(-38+hxx(n+4)*132,-7+hxx(n+61)*26,n%3?'#f6e6ff':'#fff0b8');
 const C=['#ffe6f0','#f9c9e2','#dfa6de'];s1C(g,-26,8,3.4,C);s1C(g,86,14,3.6,C);s1C(g,24,3,2.8,C);
 // houses far behind
 const R=rng(12);for(let x=-40,n=0;x<96;n++){const w=6+floor(R()*5),h=5+floor(R()*6);g.rect(x,42-h,w,h+4,n&1?'#c9a4e0':'#d3b0e6');g.rect(x,41-h,w,1,'#e6caf0');for(let i=1;i<w-1;i+=2)for(let j=2;j<h;j+=3)if(R()<.5)g.set(x+i,42-h+j,'#ffe9b0');if(n%3===0)g.rect(x+2,38-h,2,3,'#c9a4e0');x+=w}
 // the tower
 s1L(g,X,22,24,'#fff0c0',.36,3,28);for(let y=-1;y<41;y++){const w=S1TW(y),v=s1Tw(y);for(let x=floor(X-w);x<=X+w;x++){const a=abs(x+.5-X);if(a>w||a<v)continue;const l=(x+y)%4===0||(x-y+400)%4===0;g.set(x,y,a>w-1&&w>1?'#bf6f42':v&&a<v+1?'#d98a4a':x+.5<X-w*.3?'#fff0b8':l?'#e9a35a':'#ffd48a')}}
 for(const [y,w] of [[6,3],[19,6],[29,10.4]]){g.rect(X-w,y-1,w*2,1,'#fff6cc');g.rect(X-w,y,w*2,1,'#ffd48a');g.rect(X-w,y+1,w*2,1,'#bf6f42')}for(let a=0;a<=PI;a+=.04){g.set(X+cos(a)*5.6,37-sin(a)*6.4,'#bf6f42');g.set(X+cos(a)*6.4,37-sin(a)*7.2,'#ffd48a')}
 // two town houses on the left
 const H=(x,y,w,n,r)=>{g.rect(x,y,w,50-y,n?'#ffe3dc':'#fbd3d8');g.rect(x+w-2,y,2,50-y,n?'#edbfc8':'#e6b0c4');g.lay(g.poly(g.mask(),[[x-1,y],[x+1,y-7],[x+w-1,y-7],[x+w+1,y]]),'#6f6cc0','#9a9ae2',1);g.rect(x+2,y-6,w-4,1,'#c3c6f6');g.rect(x-1,y,w+2,1,'#fff3ee');for(let c=x+2;c<x+w-3;c+=5){g.rect(c,y-5,3,4,'#6f6cc0');g.rect(c,y-4,3,3,(c*7+y)%3?'#ffe58a':'#fff3c4');for(let j=y+3;j<44;j+=7){g.rect(c,j,3,4,(c*5+j)%4?'#ffe58a':'#b9a6ea');g.set(c+1,j+1,W);g.rect(c-1,j+4,5,1,'#8a5a9e');if((c+j)%3===0)g.rect(c-1,j+3,5,1,'#ff8fb8')}}g.rect(x+r,y-10,2,4,'#e58a8a');g.rect(x+r+3,y-9,2,3,'#d6788a')};
 H(-44,25,17,0,4);H(-27,20,16,1,8);H(-11,28,13,0,3);
 // the terrace
 for(let y=41;y<64;y++)for(let x=-40;x<96;x++)if(y>43){const u=(x+.5-34)/(y-20),v=36/(y-30);g.set(x,y,y<45?'#fff3fa':fr(u*3.4+.5)<.11||fr(v*2.6)<.12?'#d3b6e2':(floor(u*3.4+.5)+floor(v*2.6)&1)?'#efdcf4':'#f7e8f8')}
 for(let x=-40;x<96;x++){const k=((x%5)+5)%5;g.rect(x,37,1,1,'#fffafd');g.rect(x,38,1,1,'#d9b8e0');if(k<3)g.rect(x,39,1,5,k===0?'#fffafd':k===1?'#f3def2':'#c9a2d6');if(k===1)g.rect(x,41,1,1,'#fffafd')}for(const x of [-34,-4,30,64,94]){g.rect(x-2,35,6,10,'#f3def2');g.rect(x-2,35,1,10,'#fffafd');g.rect(x+3,35,1,10,'#c9a2d6');g.rect(x-3,34,8,2,'#fffafd');g.rect(x-3,36,8,1,'#d9b8e0')}
},(g,t)=>{const X=55;for(let n=0;n<22;n++){const k=n+(t>>1)*7,y=floor(hxx(k)*36),w=S1TW(y),v=s1Tw(y),x=X+(hxx(k+9)<.5?-1:1)*(v+(w-v)*hxx(k+17));n<7?star4(g,x,y,'#fff3c8',1):g.set(x,y,W)}star4(g,X,-1,'#fff3c8',(t>>2)%3?1:2);
 for(let n=0;n<8;n++)if((t*.08+n*.8)%3<.9)star4(g,[-33,-18,-7,12,30,42,72,90][n],[-3,3,14,-3,8,2,5,-2][n],'#fff3c8',1)},g=>{
 // the lamp with its flower basket
 const c=2;g.rect(c,24,2,30,'#7a5fc0');g.rect(c,24,1,30,'#a48ae6');g.rect(c-1,40,4,1,'#7a5fc0');g.lay(g.poly(g.mask(),[[c-2,54],[c-1,49],[c+3,49],[c+4,54]]),'#7a5fc0','#a48ae6',1);g.rect(c-3,54,8,2,'#7a5fc0');
 for(let d=0;d<9;d++){g.set(c+2+d,27-sin(d/8*PI)*2.4,'#7a5fc0')}s1D(g,c+1,18,6.2,6.2,'#ffe9b0');s1D(g,c+1,18,5,5,'#fff6d4');g.lay(g.poly(g.mask(),[[c-3.4,14.6],[c+5.4,14.6],[c+4,22.6],[c-2,22.6]]),'#7a5fc0','#ffdf80',1);g.rect(c-1,16,2,5,W);g.rect(c-3,13,8,2,'#7a5fc0');g.rect(c-1,11,4,2,'#7a5fc0');g.set(c+.5,10,'#ffd257');g.rect(c-1,22.6,4,2,'#7a5fc0');
 g.rect(c+10,27,1,3,'#7a5fc0');s1F(g,[[c+7,34,2.6],[c+13,34,2.6],[c+10,33,3]],['#3f8f6a','#5cb878','#86d694','#b9f0b0']);for(const [x,y,k] of [[c+7,32,0],[c+11,31,1],[c+14,33,0],[c+9,35,2],[c+12.4,36,0]])s1Ro(g,x,y,k===2?0:1,k);
 for(const [x,y] of [[68,56],[-22,56]]){g.lay(g.poly(g.mask(),[[x-6,y-3],[x+7,y-3],[x+5,y+7],[x-4,y+7]]),'#c9487f','#ffb3cd',1);s1F(g,[[x-3.4,y-6,3.4],[x+4.4,y-6,3.4],[x+.5,y-9,3.8]],['#3f8f6a','#5cb878','#86d694','#b9f0b0']);for(const [a,b,k] of [[-4,-7,1],[5,-6,0],[0,-11,0],[1,-5,2]])s1Ro(g,x+a,y+b,1,k)}
},{sh:'#7a4ab0'});
// moon: craters of rose quartz, the Earth with a heart on it, and a rabbit that hops by
s1('moon',g=>{s1S(g,['#7f74d8','#957fe0','#ad94ea','#c8a9f0','#e2bff0','#f7d3ea'],37);
 for(let n=0;n<60;n++)g.set(-39+hxx(n+2)*134,-7+hxx(n+31)*42,n%4?W:'#ffe9b0');
 for(let n=0;n<60;n++){const x=-40+n*2.3,y=26-n*.42+sin(n*1.7)*3;if(n%3)g.set(x,y,mix(g.get(x,y)||W,W,.45))}
 // the Earth
 const X=55,Y=11,R=10;s1L(g,X,Y,17,'#e9f3ff',.42,3);for(let j=-11;j<11;j++)for(let i=-11;i<11;i++){const d=Math.hypot(i+.5,j+.5);if(d>R)continue;const u=Math.hypot(i+3.5,j+3.5);g.set(X+i,Y+j,d>R-1?'#5b8fe0':u>10.4?'#7ab4f0':u<4?'#c3e8ff':'#9ad2ff')}
 s1R(g,X-6,Y-5,'..gg.gg../.gGGgGGg./.gGGGGGg./.gGGGGGd./..gGGGd../...gGd.../....d....',{g:'#7fd6a0',G:'#a9ecb4',d:'#5cbf8c'});s1R(g,X+3,Y+2,'.gG./gGGd/.gd.',{g:'#7fd6a0',G:'#a9ecb4',d:'#5cbf8c'});
 for(const [x,y,w] of [[-8,-2,5],[-5,4,6],[1,-6,5],[2,6,4]])g.rect(X+x,Y+y,w,1,W);
 // a planet with a ring
 const px=-9,py=8;s1B(g,px,py,5,5,['#d9708f','#f58fae','#ffb0c4','#ffd9d6']);for(let a=0;a<tau;a+=.05){const x=px+cos(a)*9.4,y=py+sin(a)*2.6-cos(a)*2.6;if(sin(a)>-.2||abs(cos(a))>.62)g.set(x,y,sin(a)>0?'#fff0c0':'#e9c0f0')}
 s1B(g,82,24,2.6,2.6,['#8a68d4','#a98be8','#c9b0ff','#e9dcff']);
 // the ground: far ridge, near plain
 const cr=(x,y,a,C)=>{const b=a*.36;s1D(g,x,y+.9,a+1,b+.9,C[0]);s1D(g,x,y,a+.6,b+.5,C[1]);s1D(g,x,y+.5,a-.2,b,C[2]);s1D(g,x+.4,y+1.1,a*.72,b*.62,C[3])};
 s1H(g,x=>34.6+sin(x*.07+1.2)*2.2+sin(x*.23)*.7,['#fff3fa','#f6c9e0','#efb9d6'],64);for(const [x,y,a] of [[-27,40,4],[6,40,3],[52,39,3.4],[72,40,5]])cr(x,y,a,['#fbdcea','#d993ba','#e3a4c8','#eab2d0']);
 const N='#ffdcea';s1H(g,x=>43+sin(x*.06+4)*1.3,[W,'#ffeef5',N],64);
 for(const [x,y,a] of [[-22,51,8],[4,49,5.4],[62,50,7],[86,55,8],[20,57,7],[46,59,5],[-34,59,6]])cr(x,y,a,[W,'#e59cbc','#f0b3cc','#f7c6da']);
 for(const [x,y,w] of [[-8,56,5],[33,53,4],[50,46,4],[74,47,5],[12,45,3],[-36,46,5],[38,61,6]]){g.rect(x,y,w,1,'#f6bcd3');g.rect(x+1,y-1,w-2,1,W)}
 // flag and crystals
 g.rect(0,27,1,19,'#c9487f');g.rect(1,27,1,19,'#ffb3cd');g.set(0,26,'#ffd257');for(const [x,y,h,k,l] of [[69,44,8,'#b99af5','#e6daff'],[73,45,6,'#8fc6f5','#d6efff'],[66,45,5,'#ff9cc4','#ffd9e8'],[-30,46,7,'#b99af5','#e6daff'],[-27,47,5,'#ff9cc4','#ffd9e8']]){g.lay(g.poly(g.mask(),[[x-2.4,y],[x-2,y-h*.6],[x,y-h],[x+2,y-h*.6],[x+2.4,y]]),mix(k,'#7a4ab0',.35),k,.9);g.rect(x-1,y-h*.6,1,h*.55,l)}
},(g,t,i)=>{for(let n=0;n<11;n++)if((t*.09+n*.7)%3<1)star4(g,[-34,-20,6,16,27,37,41,72,76,90,-3][n],[2,20,2,8,0,5,-4,3,16,8,25][n],'#fff3c8',n%3?1:2);
 // the flag flutters in a wind that is not there
 for(let x=0;x<11;x++){const o=round(sin(x*.6-t*.5)*.9);for(let y=0;y<8;y++)g.set(2+x,27+y+o,y===0||y===7||x===10?'#d6568a':'#ff9cc4')}hrt(g,7,31.5+round(sin(3-t*.5)*.7),W,1);
},0,{sh:'#b0508a',front(s,t){// the rabbit goes there and back, in front of Berry's shadow
 const T=150,u=(t+144)%T,b=u>=T/2,v=(b?u-T/2:u)/(T/2),x=round(b?-12+v*74:62-v*74),h=fr(v*8),up=h>.14&&h<.86,y=56-round(sin(h*PI)*4),Q={o:'#c487b4',w:W,s:'#f3dcec',p:'#ffa3c4',k:K};for(let d=-5;d<6;d++)s.set(x+7+d,56,'#e8a3c2');
 spr(s,x,y-12,up?'.....ooo.ooo...../....owwwowwwo..../....oppwoppwo..../..oowwwwwoooo..../.owwkwwwwwwwwoo../owwwkwwwwwwwwwwo./oppwwwwwwwwwwwwwo/.oowwwwwwwwwwwwwo/...owwwwwwwwwwwo./..owwoowwwoooswwo/.owwo..ooo...owwo/..oo..........oo.':'....oo.oo...../...owoowo...../...opwopwo..../...opwopwo..../..owwwwwo...../.owwwwwwwooo../.owkwwwwwwwwo./owwkwwwwwwwwwo/oppwwwwwwwwwwwo/.owwwwwwwwwwwwo/..oowwwwwwwsso./...owwosswwwso./....ooo.ooooo..',Q,0,b)}});
// candyland: a chocolate river, lollipop trees and a gingerbread house
const s1Lol=(g,x,y,r,y1,C,ph=0)=>{for(let b=y;b<y1;b++){g.rect(x-1,b,2,1,(b+90)%6<3?W:C[2]);g.set(x+1,b,C[0])}for(let j=floor(y-r);j<=y+r;j++)for(let i=floor(x-r);i<=x+r;i++){const a=i+.5-x,b=j+.5-y,d=Math.hypot(a,b);if(d>r)continue;const s=fr(Math.atan2(b,a)/tau*2+d/(r*.92)+ph);g.set(i,j,d>r-1?C[0]:s<.5?C[1]:C[2])}g.rect(x-r*.5,y-r*.6,2,1,W);g.set(x-r*.64,y-r*.34,W)};
const S1RV=curve([[53,33.4,1],[46,35.2,1.8],[52,38,3],[66,40.6,4.4],[69,45,6.4],[52,51.6,8.6],[22,55.4,10],[-10,57,11],[-46,60,12]],22);
s1('candyland',g=>{s1S(g,['#9be3dc','#b5ecdf','#d0f4e6','#ecfbf0','#fff3f4'],33);
 s1C(g,-23,10,4.4,['#ffe6f1','#ffc6de','#ff9dc4']);s1C(g,25,4,3.4,['#e6f8ff','#c4e9fb','#9ccff0']);s1C(g,88,14,4.6,['#f1e6ff','#dcc6ff','#bb9cf2']);s1C(g,67,6,4,['#ffe6f1','#ffc6de','#ff9dc4']);
 // ice-cream hills
 for(const [x,y,a,b,C] of [[-30,38,17,12,['#ffd9a8','#fff0cf','#fff8e6']],[80,38,20,13,['#c9b0f6','#e2d2ff','#f3ebff']],[18,39,19,9,['#ff9dc4','#ffc6de','#ffe6f1']],[52,40,16,10,['#8fdcb8','#bdf0d2','#e2fbe9']]]){s1D(g,x,y,a,b,C[0]);s1D(g,x-.8,y+.6,a-1.4,b-1.2,C[1]);s1D(g,x-a*.3,y-b*.44,a*.42,b*.3,C[2])}
 for(let n=0;n<46;n++){const x=-40+hxx(n+3)*136,y=27+hxx(n+66)*8;if(g.get(x,y)&&g.get(x,y)!=='#fff3f4'&&g.get(x,y)!=='#ecfbf0')n&1?g.rect(x,y,2,1,['#ff6fa3','#6fc3ff','#ffd257',W][n%4]):g.rect(x,y,1,2,['#ff6fa3','#6fc3ff','#ffd257',W][n%4])}
 const N='#c4f3d6';s1H(g,x=>36+sin(x*.07+1)*1.4,['#f4fff4','#dcfae4',N],64);
 for(const [x,y,w,e] of S1RV)s1D(g,x,y,w+1.6,w*.36+1.5,'#e9fbe6');for(const [x,y,w] of S1RV)s1D(g,x,y,w+.7,w*.36+.8,'#7a452c');for(const [x,y,w] of S1RV)s1D(g,x,y+.4,w,w*.36,'#a5663f');
 for(let n=0;n<70;n++){const x=-40+hxx(n+9)*136,y=39+hxx(n+25)*24;if([[0,0],[1,0],[0,1]].every(([a,b])=>g.get(x+a,y+b)===N))n&1?g.rect(x,y,2,1,['#ff8fb8','#8fc9ff','#ffd257','#c9acff'][n%4]):g.rect(x,y,1,2,['#ff8fb8','#8fc9ff','#ffd257','#c9acff'][n%4])}
 // the gingerbread house
 const x=-13,G2='#8a5030';g.rect(x,29,20,17,G2);g.rect(x+1,29,18,16,'#d9935c');g.rect(x+16,29,3,16,'#c27c48');for(const [a,b] of [[3,31],[13,31],[2,42],[15,42]])g.rect(x+a,b,2,1,'#e9b07c');
 g.lay(g.poly(g.mask(),[[x-4,31],[x+10,13],[x+24,31]]),G2,'#d9935c',1);
 for(const [d,a,b,k] of [[.5,3.3,3,'#d6789f'],[.9,2.5,2,'#ffbdd4'],[0,2.2,1.7,'#fffafc']])for(const s of [-1,1])for(let k2=0;k2<=20;k2++){const u=k2/20;s1D(g,x+10+s*u*14.4,12.6+d+u*17,a,b,k)}for(let k=1;k<5;k++)for(const s of [-1,1])g.rect(x+9+s*k*3.1,12.8+k*3.7,2,2,['#ff5c93','#ffb52e','#4fa8f0','#4fc48a'][k-1]);
 hrt(g,x+10.5,24.5,'#ff5c93',1);for(const a of [2,13]){g.rect(x+a,33,5,5,W);g.rect(x+a+1,34,3,3,'#ffe58a');g.set(x+a+2,34,W)}g.rect(x+8,35,5,11,'#fff');g.rect(x+9,36,3,10,'#ff9cc4');g.set(x+11,41,'#ffd257');for(let k=0;k<20;k+=2)g.rect(x+k,45,2,2,k%4?'#ff8fb8':W);
 g.rect(x+15,12,4,8,G2);g.rect(x+16,13,2,7,'#e9b07c');g.rect(x+13,9,8,4,'#d6789f');g.rect(x+14,10,6,2,'#fffafc');
 // lollipop trees, canes and gumdrops
},(g,t)=>{const v=t*.006;s1Lol(g,12,25,2.6,37,['#8a68d4','#cdb0ff',W],-v);s1Lol(g,54,15,7.4,42,['#c9487f','#ff8fb8',W],v);s1Lol(g,68,22,5.6,43,['#3f9f86','#8fe6c4',W],.3-v);s1Lol(g,-26,18,6.4,46,['#8a68d4','#cdb0ff',W],.6+v);s1Lol(g,86,14,7,44,['#d98a2b','#ffd873',W],.2-v);
 // waves of chocolate run down the river
 const n=S1RV.length;for(let k=0;k<34;k++){const u=fr(k/34+t*.0036),a=S1RV[floor(u*(n-1))],w=a[2],L=round(1+w*.34),X=a[0]+(hxx(k+3)-.5)*w*.7,Y=a[1]+(hxx(k)-.5)*w*.5,c=k%3?'#c98a5e':'#f0c49a';for(let d=-L;d<=L;d++){const y=Y+(abs(d)>L-1?1:0);if((g.get(X+d,y)||'')[1]==='a')g.set(X+d,y,c)}}
 for(let k=0;k<3;k++){const u=fr(t*.013+k/3);hrt(g,3+sin(u*7+k)*1.4,9-u*14,'#ffb3cd',u>.15&&u<.75?1:0)}},g=>{for(const [x,y,f] of [[-34,45,0],[76,50,1]]){for(let b=0;b<15;b++)g.rect(x,y-b,3,1,(b+x+90)%5<2?'#ff5c93':W);for(let a=0;a<=PI;a+=.1)s1D(g,x+1.5+(f?-1:1)*(3.4-cos(a)*3.4),y-15-sin(a)*3.6,1.6,1.6,floor(a*3)%2?'#ff5c93':W);g.rect(x+3,y-14,1,15,'#e5a3bd')}
 for(const [x,y,C] of [[12,46,['#d9922e','#ffc94d','#ffe08a','#fff3c4']],[57,60,['#c9487f','#ff7fab','#ff9cc4','#ffd3e2']],[66,58,['#3f9f86','#6fd6ac','#a5ecc8','#dcfbe9']],[-4,50,['#7a58c4','#a98be8','#cdb0ff','#efe4ff']]]){s1B(g,x,y-2,3.8,3.8,C);g.rect(x-3.6,y-1,7.2,2,C[1]);g.rect(x-3.6,y+1,7.2,1,C[0]);g.set(x-1,y-4,W);g.set(x+1,y-2,W)}},{sh:'#3f9f8a'});
// lavender: rows to the horizon that sway, a stone house and an evening sun
s1('lavender',g=>{s1S(g,['#e3b0e0','#f2bed3','#ffcdbf','#ffdfc0','#fff1d6'],31);
 s1L(g,1,23,20,'#fff6d4',.6,4);s1D(g,1,23,6.6,6.6,'#ffd98a');s1D(g,.7,22.7,5.6,5.6,'#fffbe0');
 const C=['#fff2ec','#ffd9d9','#efb0d2'];s1C(g,-24,8,3.8,C);s1C(g,31,3,2.8,C);s1C(g,66,7,3.4,C);
 s1H(g,x=>27+sin(x*.05+.8)*2.6+sin(x*.12)*.8,['#f3d6f2','#d9b6ea','#cba6e4'],64);
 s1H(g,x=>30.4+sin(x*.06+3.6)*1.6,['#f3f4c8','#cfdf9e','#bcd38c'],64);
 for(const [x,y,h] of [[-34,31,9],[-30,31,12],[-26,32,8]])s1P(g,[[x-1.6,y],[x-1.8,y-h*.5],[x,y-h],[x+1.8,y-h*.5],[x+1.6,y]],'#5f9a72','#86c08a',.7);
 // the house of pale stone
 const x=49,E='#b98a8e';g.rect(x,20,16,14,E);g.rect(x+1,20,14,13,'#fff0dc');g.rect(x+12,20,3,13,'#ecd0c2');for(const [a,b] of [[2,30],[5,22],[9,31],[4,26],[10,23]])g.rect(x+a,b,2,1,'#ecd3bf');g.lay(g.poly(g.mask(),[[x-2,21],[x+2.4,13],[x+13.6,13],[x+18,21]]),'#c9607a','#ff9a96',1);for(let y=15;y<20;y+=2)for(let a=0;a<18;a+=3)if(g.get(x+a+(y&2),y)==='#ff9a96')g.rect(x+a+(y&2),y,2,1,'#ffc0b2');g.rect(x+11,9,3,6,E);g.rect(x+11,9,2,5,'#fff0dc');
 for(const a of [2,9]){g.rect(x+a,24,1,4,'#9a78e0');g.rect(x+a+4,24,1,4,'#9a78e0');g.rect(x+a+1,24,3,4,'#ffe58a');g.set(x+a+1,24,W)}g.rect(x+6,28,3,5,'#9a78e0');g.rect(x+6,28,1,5,'#c0a4ff');for(const [a,b] of [[1,33],[4,33],[10,33],[14,32]])s1F(g,[[x+a,b,1.6]],['#4f9a68','#6fbf82','#93d99a','#c3f0b4']);
 for(const [a,b,h] of [[69,33,17],[74,34,13],[43,33,11]])s1P(g,[[a-1.8,b],[a-2.4,b-h*.45],[a,b-h],[a+2.4,b-h*.45],[a+1.8,b]],'#4f8a68','#74b482',.8);g.rect(68,20,1,8,'#a5d69a');
 for(let y=33;y<64;y++)for(let x=-40;x<96;x++)g.set(x,y,y<34?'#e6efae':abs(x+.5-30-(y-25)*.11)<(y-25)*.46?((x*7+y*13)%41<2?'#e9c9a2':(x*5+y*11)%59<2?'#fffaf0':'#f8e4c8'):(x*3+y*5)%17<2?'#dcebac':'#bfd692');
},(g,t)=>{// each row is a line of bushes that lean with the wind
 const VX=30,VY=25;
 for(const k of [-7,7,-6,6,-5,5,-4,4,-3,3,-2,2,-1,1]){const u=k*.74-Math.sign(k)*.18;for(let y=34,n=0;y<72;n++){const v=y-VY,z=v/38,r=z*5.6,x=VX+u*v,w=sin(t*.16-n*.7+k)*z*1.3;if(x>-46&&x<102){
   if(z<.36){g.rect(x-r-1,y-1,r*2+2,2,n&1?'#a07fe6':'#b99af5');g.rect(x-r,y-2,r*2,1,'#d3b8ff')}
   else{s1D(g,x,y,r*1.25,r*.62,'#6fa86e');const m=round(r*1.05);for(let j=-m;j<=m;j++){const h=r*(1.5-abs(j)/m*.55)+((j+n)&1?r*.24:0),X=x+j*1.12,T=X+j*.3+w;for(let d=0;d<h;d++){const f=d/h,c=f<.22?'#7fb87a':f<.42?'#8a66d6':(j&1)===(n&1)?f<.78?'#a683ee':'#cdb0ff':f<.78?'#9370de':'#b796f7';g.set(lerp(X,T,f),y-d,c)}g.set(T,y-h,(j+n)%5?'#dcc6ff':'#f6eeff')}}}
  y+=max(1.1,r*.74)}}
 // bees
 for(let n=0;n<3;n++){const x=[50,-3,72][n]+sin(t*.07+n*2)*5,y=[39,35,22][n]+sin(t*.16+n)*2.6,f=(t+n)%2;s1R(g,x,y,(f?'..ww.ww../.wWWwWWw./..wwwww..':'........./.ww...ww./wWWwwwWWw')+'/.kkkkkkk./kyybybyek/kyybybyyk/.kkkkkkk.',{w:'#a9cdf0',W:'#f2faff',k:'#c98a2b',y:'#ffd95c',b:'#7a4a3a',e:K},cos(t*.07+n*2)<0)}},0,{sh:'#b0607a'});
// fairyforest: mushroom houses with lit windows, moss and little lights that wander
const s1Mush=(g,x,y,a,b,h,C,win)=>{const w=a*.5;s1P(g,[[x-w,y-h],[x+w,y-h],[x+w*1.02,y-h*.4],[x+w*1.25,y],[x-w*1.25,y],[x-w*1.02,y-h*.4]],'#c79aa6','#fff3e2',1,1);g.lay(g.poly(g.mask(),[[x+w*.45,y-h],[x+w*.9,y-h],[x+w*1.1,y-1],[x+w*.6,y-1]]),0,'#f3d9cf',0);
 const Y=y-h+b*.12;s1D(g,x,Y,a*.86,b*.34,'#c9708f');s1D(g,x,Y-.6,a*.82,b*.24,'#ffd9e2');const m=g.mask(),P=[];for(let i=0;i<=26;i++){const v=PI*i/26;P.push([x-cos(v)*a,Y-1-sin(v)*b])}for(let i=1;i<8;i++){const u=1-i/8;P.push([x-a+2*a*u,Y-1+sin(u*PI)*b*.16])}g.poly(m,P);const d=g.dist(m);
 for(let n=0;n<9792;n++)if(m[n]){const u=(n%136-39.5-x)/a,v=((n/136|0)-7.5-Y)/b,l=-u*.55-v*.75;g.c[n]=d[n]<=1.1?C[0]:l>.74?C[3]:l<.12?C[1]:C[2]}
 for(const [p,q,r] of [[-.52,-.42,.15],[.02,-.7,.17],[.5,-.46,.15],[-.12,-.26,.12],[.78,-.16,.1],[-.82,-.14,.09],[.3,-.18,.09]]){s1D(g,x+p*a,Y+q*b,max(1,r*a),max(.9,r*a*.82),'#ffe6ee');s1D(g,x+p*a-.4,Y+q*b-.4,max(.6,r*a*.72),max(.6,r*a*.56),W)}
 if(win)win(x,y,h)};
s1('fairyforest',g=>{s1S(g,['#62a9b0','#72b8b6','#86c8bd','#9ed8c5','#b9e6cf','#d3f2da'],40);s1L(g,34,24,32,'#fffbe0',.3,3,20);
 const T=(x,w,k,l,y=46)=>{for(let j=-8;j<y;j++){const o=sin(j*.09+x)*w*.14,f=j>y-9?(j-y+9)**1.7*.09*w*.4:0;g.rect(x-w/2+o-f,j,w+f*2,1,k);g.rect(x-w/2+o-f,j,max(1,w*.24),1,l)}};
 for(const [x,w] of [[-35,3],[-14,3],[5,2.4],[21,2.6],[43,2.4],[66,3],[88,3]])T(x,w,'#83c3b8','#a0d6c5',40);
 s1H(g,x=>36+sin(x*.09+1)*1.6,['#c9f0c9','#a0d8b4','#8acba8'],64);for(const [x,w] of [[-27,5],[12,4],[74,5],[91,5]])T(x,w,'#5f9fa2','#83bfb4',43);
 for(const [x,y,r] of [[-20,38,3],[24,38,2.4],[45,38,2.6],[80,38,3]])s1F(g,[[x-r,y,r],[x+r,y+.3,r*.9],[x,y-r*.7,r]],['#4fa58c','#66b896','#86cca4','#b6e6bc']);
 const N='#86d093';s1H(g,x=>43+sin(x*.1+2)*1,['#d9f9c4','#a9e4a2',N],64);
 // light falling in from the left
 for(let y=-8;y<56;y++)for(const [o,w] of [[-30,7],[-12,4],[2,6]])for(let k=0;k<w;k++){const x=o+k+(y+8)*.62,c=g.get(x,y);if(c)g.set(x,y,mix(c,'#fffde0',.21875))}
 s1W(g,[[54,45,2.4],[48,46.4,3.4],[40,49,6],[34,54,9],[30,66,15]],'#f3ecd2','#c9d9a4');for(const [x,y] of [[36,52],[28,56],[42,55],[34,59],[47,48]])g.rect(x,y,3,1,'#dfd6b4');
 s1T(g,46,63,N,['#bff0b0','#63b683'],1,6);
 // the houses
 const P1=['#c93f74','#ee5f92','#ff86b0','#ffb8d2'],P2=['#a968c4','#c78ae0','#dda9f0','#f3d3fb'],door=(x,y,w,h)=>{g.rect(x-w/2,y-h+1,w,h-1,'#8a5034');g.rect(x-w/2+1,y-h,w-2,h,'#8a5034');g.rect(x-w/2+1,y-h+1,w-2,h-1,'#c98458');g.rect(x-w/2+1,y-h+1,1,h-1,'#e6ab7c');g.set(x+w/2-2,y-h*.4,'#ffd257')},pane=(x,y,r)=>{s1D(g,x,y,r+1,r+1,'#a8683c');s1D(g,x,y,r,r,'#ffe27a');s1D(g,x-.5,y-.5,r*.6,r*.6,'#fff8d0')};
 s1Mush(g,-24,46,8,7,12,P2,(x,y)=>{pane(x+.5,y-5,1.6)});s1Mush(g,86,47,11,9,15,P1,(x,y)=>{door(x,y,5,7)});
 g.rect(64,8,4,9,'#c93f74');g.rect(65,8,2,9,'#ffb8d2');g.rect(63,7,6,2,'#c93f74');g.rect(64,7,4,1,'#ffe3ee');s1Mush(g,57,46,14,12.4,19,P1,(x,y,h)=>{door(x-2.5,y,6,9);pane(x+4,y-9.4,2);s1D(g,x-2.5,y-10.6,1,1,'#ffe27a');g.rect(x-7,y,9,1,'#e0c8b0')});
 s1Mush(g,0,46,8.6,8,13,P1,(x,y,h)=>{door(x+.5,y,5,7);pane(x+.5,y-h-2.6,1.5)});
 for(const [x,y,z,C] of [[12,49,2.2,P2],[72,51,3.4,P2],[-12,52,3,P1],[79,56,2.4,P1]])s1Mush(g,x,y,z,z*.9,z*1.8,C);
 for(const [x,y] of [[-34,54],[-6,56],[20,58],[56,53],[66,58],[88,53]])flo(g,x,y,x%4?W:'#ffd3e2');
 for(const [x,y,a] of [[2,58,0],[63,58,0]])for(const v of [-2.7,-2.2,-1.6,-1,-.45])lf(g,x,y,v,7,1.2,'#3f9a6e','#7fd49a')
},(g,t)=>{// the lights
 for(let n=0;n<21;n++){const x=-36+n*6.6+sin(t*.031+n*2.1)*6,y=18+hxx(n)*24+sin(t*.052+n*1.3)*5,b=sin(t*.18+n*1.9);if(b>-.7){const c=n%3?'#fff2a0':'#ffd0ec';for(const [a,d] of [[-1,-1],[1,-1],[-1,1],[1,1],[-2,0],[2,0],[0,-2],[0,2]]){const e=g.get(x+a,y+d);if(e)g.set(x+a,y+d,mix(e,c,b>.2?.6:.3))}for(const [a,d] of [[1,0],[-1,0],[0,1],[0,-1]])g.set(x+a,y+d,c);g.set(x,y,W)}}
},g=>{const G1=['#3f8f78','#57ab86','#7cc79a','#aee3b0'],L=[];for(let n=0;n<17;n++){const x=-42+n*8.4;L.push([x,-5+sin(n*2.3)*1.6,5.6+sin(n*1.7)*1.2])}for(const [x,y,r] of [[-34,2,4.6],[-24,3,4],[79,2,4.4],[90,3,5]])L.push([x,y,r]);s1F(g,L,G1);
 for(const [x,l] of [[-29,16],[-19,11],[-8,9],[3,12],[15,7],[45,7],[53,5],[72,10],[82,14],[92,9]])for(let d=0;d<l;d++){const X=x+sin(d*.5+x)*.8;g.set(X,2+d,'#57ab86');if(d%3===1)g.set(X+(d%2?1:-1),2+d,'#8fd6a0');if(d===l-1)flo(g,X,3+d,'#ffb3d0','#fff3b8')}},{sh:'#4a8a7a'});
// bedroom: a canopy bed full of pillows, plushies and fairy lights
const s1At=(L,y)=>{let i=1;while(i<L.length-1&&y>L[i][0])i++;const [a,b]=L[i-1],[c,d]=L[i];return lerp(b,d,cl((y-a)/(c-a)))},S1DR=y=>s1At([[-8,8],[0,11.5],[8,16.5],[16,23],[22,28.5],[27,32.5],[31,34.6],[36,35],[50,33.4],[64,34.4]],y);
s1('bedroom',g=>{
 // wall, skirting, carpet
 for(let y=-8;y<64;y++)for(let x=-40;x<96;x++){const a=((x%10)+10)%10,b=((y+8)%10);g.set(x,y,y>49?(x*3+y*7)%19<2?'#f7c3dc':'#f3b4d2':y>47?'#fffafd':y>46?'#c9a3e6':y>36?((x%8)+8)%8<1?'#c9b0f0':'#dfcdf9':y>35?'#fffafd':(a===2&&b===3)||(a===7&&b===8)?'#f3e6ff':(a===1||a===3)&&b===2||(a===6||a===8)&&b===7?'#e6d3fb':'#d3bef6')}
 // the round window
 const wx=-9,wy=9;s1D(g,wx,wy,10.6,10.6,'#b58ae0');s1D(g,wx,wy,9.6,9.6,'#fffafd');s1D(g,wx,wy,8,8,'#c9a3e6');s1D(g,wx,wy,7.2,7.2,'#8478dc');s1D(g,wx,wy+3.4,6.2,3.8,'#ab98ee');s1D(g,wx-.6,wy-.4,4.4,4.4,'#fff0b4');s1D(g,wx+1.6,wy-1.8,3.8,3.8,'#8478dc');for(const [a,b] of [[3,-4],[4,0],[-6,2],[1,4],[5,3]])g.set(wx+a,wy+b,W);hrt(g,wx+.5,wy-9.5,'#ff8fb8',1);g.rect(wx-9,wy+9,18,2,'#fffafd');g.rect(wx-9,wy+11,18,1,'#b58ae0');
 // a lamp on a little table, far right; a dresser with a mirror, far left
 g.lay(g.poly(g.mask(),[[76,21],[86,21],[89,31],[73,31]]),'#d6568a','#ffc4d9',1);g.rect(75,29,12,1,'#ff8fb8');g.rect(80,32,3,9,'#e8b04a');g.rect(72,41,18,2,'#fffafd');g.rect(73,43,16,12,'#e9d3f6');g.rect(73,43,16,1,'#b58ae0');hrt(g,81.5,48.5,'#ff8fb8',1);
 g.rect(-36,36,17,20,'#fff3f8');g.rect(-37,35,19,2,'#ffc4d9');g.rect(-36,43,17,1,'#f0a9c4');g.rect(-36,49,17,1,'#f0a9c4');for(const y of [39.5,46.5,52.5])g.rect(-29,y,3,2,'#e8b04a');s1D(g,-27.5,24,7,9.4,'#e8b04a');s1D(g,-27.5,24,5.6,8,'#e2f3ff');for(let k=0;k<6;k++)g.set(-31+k,26-k,W);
 // inside the canopy
 const X=34;for(let y=-8;y<50;y++){const w=S1DR(y)-2;for(let x=Math.ceil(X-w);x<X+w;x++){const a=((x+y)%8+8)%8,b=((x-y)%8+8)%8;g.set(x,y,y<22?'#ffeaf3':'#ffeaf3')}}
 for(let n=0;n<20;n++){const x=X-26+hxx(n+3)*52,y=2+hxx(n+9)*24;if(g.get(x,y)==='#ffeaf3')g.set(x,y,'#ffd3e4')}
 // the head of the bed: a tufted heart
 const m=g.mask(),P=[];for(let a=0;a<tau;a+=.12)P.push([X+27*Math.pow(abs(sin(a)),1.6)*Math.sign(sin(a)),33-(15*cos(a)-5*cos(2*a)-1.6*cos(3*a)-.5*cos(4*a))*1.05]);g.lay(g.poly(m,P),'#e8b04a','#ff8fb8',2);const M2=g.poly(g.mask(),P),dd=g.dist(M2);for(let n=0;n<9792;n++)if(M2[n]&&dd[n]>2){const x=n%136-40,y=(n/136|0)-8,a=((x+y)%8+8)%8,b=((x-y)%8+8)%8;g.c[n]=a===0&&b===0?'#fff0a8':a===0||b===0?'#f0709f':a<3&&b>4?'#ffb3cf':'#ff8fb8'}
 // sheet and quilt
 for(let y=42;y<64;y++)for(let x=-6;x<75;x++){if(x<-4-(y-42)*.1||x>72+(y-42)*.1)continue;const u=(x-34)/(1+(y-42)*.02),a=((floor(u)+y)%12+12)%12,b=((floor(u)-y)%12+12)%12;g.set(x,y,y<44?'#fffafd':y<45?'#f0c9de':a===0&&b===0?'#ffd257':a===0||b===0?'#ff9cc0':a>4&&a<8&&b>4&&b<8?'#ffc9dc':'#ffb6d0')}
 // pillows
 s1Pil(g,9,36,8.4,6,['#c9a3e6','#efe4ff','#dcc6f6']);s1Pil(g,57.5,36,8.4,6,['#c9a3e6','#efe4ff','#dcc6f6']);s1Pil(g,17,38.6,7,4.8,['#e58fb0','#fff6fa','#ffd9e6']);s1Pil(g,48,39,6.6,4.6,['#e58fb0','#fff6fa','#ffd9e6']);
},(g,t)=>{// the drapes hang in folds; lights along their edge blink in turn
 const X=34,C=['#ff5c93','#ffc02e','#5fb8ff','#6fd68a','#b48cff'],L=(x,y,k)=>{const on=(t>>2)%3!==k%3,c=C[k%5];if(on)s1L(g,x+.5,y+.5,3.6,c,.3,2);for(const [a,b] of [[0,-1],[-1,0],[0,0],[1,0],[0,1]])g.set(x+a,y+b,on?c:mix(c,'#e9d3f6',.62));if(on)g.set(x,y,W)};
 for(const s of [-1,1]){for(let y=-6;y<37;y+=.5)g.set(X+s*(S1DR(y)-2.4-abs(sin(y*.42))*2.2),y,'#c9a3e6');for(let k=0;k<6;k++){const y=3.7+k*6;L(X+s*(S1DR(y)-4.6),y,k*2+(s>0?1:0))}}
 for(let k=0;k<13;k++){const x=-39+k*10.6;if(x>-26&&x<60)continue;for(let d=0;d<10.6;d++)g.set(x+d,1.5+sin(d/10.6*PI)*3,'#c9a3e6');L(x+5.3,5.4,k)}
},g=>{const X=34;for(let y=-8;y<64;y++){const w=S1DR(y),o=w+s1At([[-8,6],[10,12],[20,11.4],[31,5.6],[36,5.6],[64,12]],y);for(const s of [-1,1])for(let d=w;d<o;d++){const u=(d-w)/(o-w),k=floor(u*7+sin(y*.05)*.6),c=u<.13||u>.9?'#e58fb0':['#ffd3e2','#fff3f8','#ffe3ee','#ffc4d9','#fff3f8','#ffe3ee','#ffc4d9'][((k%7)+7)%7];g.set(s<0?X-d-1:X+d,y,c)}}
 for(const s of [-1,1]){const x=X+s*38;g.rect(x-(s<0?4:4),33,8,2,'#e8b04a');g.rect(x-4,33,8,1,'#ffe08a');s1R(g,x-4,30,'.pp...pp./pqpp.ppqp/pppkkkppp/.pp.k.pp./.p.....p.',{p:'#ff5c93',q:'#ffc4d9',k:'#c9487f'})}
 s1D(g,X,-5,11,5.4,'#e8b04a');s1D(g,X,-5.6,10,4.4,'#ffd98a');for(let k=-3;k<=3;k++)hrt(g,X+.5+k*3,-1.4+abs(k)*-.5,'#ff5c93',0)
 // bunny and bear
 const B={o:'#b77ab0',w:'#fffafd',p:'#ffa3c4',k:K,r:'#ff5c93',s:'#f0dcec'};s1R(g,-1,26,'..oo...oo../.owwo.owwo./.owpo.opwo./.owpo.opwo./.owpooopwo./.owwwwwwwo./owwwwwwwwwo/owkwwwwwkwo/owwwwpwwwwo/oppwwwwwppo/.owwwwwwwo./.orrrrrrro./owwrrkrrwwo/owwwwwwwwwo/owwwwwwwwwo/.owwsswwwo./owwwo.owwwo/.ooo...ooo.',B);
 const D={b:'#a8683c',a:'#e0a874',c:'#ffe3c2',k:K,r:'#ff7fab',n:'#7a4a30'};s1R(g,56,28,'.bbb....bbb./baabbbbbbaab/bacaaaaaacab/.baaaaaaaab./.bakaaaakab./.baaccccaab./.brcannacrb./..bacccca b./...bbbbbb.../.brrrrrrrrb./baabrrrrbaab/baaccccccaab/.bbaccccabb./..baaaaaab../.baabbbbaab./.bbb....bbb.'.replace(' ','a'),D);},{sh:'#c9487f'});
// castle: pink walls, lilac roofs, flags in the wind and a rainbow behind
s1('castle',g=>{s1S(g,['#86c6ff','#a0d4ff','#bde2ff','#daf0ff','#fbf3fb'],43);
 const RB=['#ff9cc0','#ffc49a','#ffe79a','#aeeac0','#a9d6ff','#cdb6ff'];for(let y=-8;y<42;y++)for(let x=-40;x<96;x++){const d=Math.hypot(x+.5-19,(y+.5-44)*1.04),k=floor((44.4-d)/1.9);if(k>=0&&k<6)g.set(x,y,mix(g.get(x,y),RB[k],.84))}
 s1C(g,-31,8,4);s1C(g,38,3,2.6);s1C(g,86,14,4);
 s1H(g,x=>35+sin(x*.06+4)*2,['#e9fbe4','#cdf0d4','#bce6c8'],64);
 s1C(g,-21,42,6);s1C(g,-34,40,4);
 s1H(g,x=>43.6-9.6*Math.exp(-(((x-59)/17)**4))+sin(x*.1)*.5,['#ecfcd6','#c0eeb0','#a3e09c'],64);
 // the castle: x, width, top, foot; roof height
 g.mx-=2;
 const w=['#d6689a','#f3a3c4','#ffc4da','#ffe6f0'],r=['#6f63c4','#8f86e4','#b0a8f6','#dcd6ff'],box=(x,W2,y,y1)=>{g.rect(x,y,W2,y1-y,w[0]);g.rect(x+1,y,W2-2,y1-y,w[2]);g.rect(x+1,y,max(1,W2*.24),y1-y,w[3]);g.rect(x+W2-1-max(1,round(W2*.24)),y,max(1,round(W2*.24)),y1-y,w[1])},
  bat=(x,W2,y)=>{g.rect(x-1,y,W2+2,3,w[0]);g.rect(x,y,W2,2,w[3]);for(let k=x-1;k<x+W2;k+=3){g.rect(k,y-2,2,2,w[0]);g.rect(k,y-1,2,1,w[3])}},
  cone=(x,W2,y,h)=>{const c=x+W2/2;for(let k=0;k<h;k++){const v=(k+1)/h,b=(W2/2+1.6)*v**1.18;for(let i=floor(c-b);i<c+b;i++){const u=(i+.5-c)/b;g.set(i,y-h+k,abs(i+.5-c)>b-1?r[0]:u<-.34?r[3]:u<.3?r[2]:r[1])}if(k%4===3)for(let i=Math.ceil(c-b+1);i<c+b-1;i+=2)g.set(i,y-h+k,r[1])}g.rect(x-1.6,y,W2+3.2,1,r[0]);g.rect(c-.5,y-h-1,1,2,'#ffd257')};
 box(66,8,18,38);cone(66,8,18,12);box(45,8,21,38);cone(45,8,21,11);box(53,12,12,38);cone(54,10,9,11);bat(53,12,11);
 g.rect(48,28,24,11,w[0]);g.rect(49,28,22,11,w[2]);for(const [a,b] of [[50,31],[66,34],[68,30],[51,36],[64,31]])g.rect(a,b,2,1,w[1]);bat(48,24,27);box(43,5,30,40);cone(43,5,30,7);box(71,5,30,40);cone(71,5,30,7);
 g.lay(g.poly(g.mask(),[[55,40],[55,34],[56.4,31.4],[59,30.4],[61.6,31.4],[63,34],[63,40]]),'#e8b04a','#a8503f',1);g.rect(58.5,32,1,8,'#7a3530');for(const y of [34,37])g.rect(56,y,6,1,'#c9705a');hrt(g,59.5,22.6,'#ff5c93',1);
 g.mx+=2;s1F(g,[[46,41,2.4],[50,41.6,2],[68,41.4,2.2],[72,41,2.6]],['#4fa874','#6fc88c','#98e0a0','#cdf4bc']);
 s1W(g,[[57.4,39.6,2.4],[56.6,42.6,3.4],[50,45,5],[38,49,9],[31,55,13],[28,66,20]],'#fff0e6','#f0c6b4');for(const [x,y] of [[36,52],[27,57],[42,54],[33,60],[50,48]])g.rect(x,y,2,1,'#f7d8c8');
 s1T(g,46,63,'#a3e09c',['#d2f6bf','#74c884'],1,7);
 // rose trees along the way
 for(const [x,y,z] of [[-2,38,1.1],[-17,41,1.25],[76,44,1.2]]){g.rect(x-1,y,2,9*z,'#a5705a');s1F(g,[[x-2.6*z,y,3*z],[x+2.8*z,y+.2,2.8*z],[x,y-3*z,3.4*z]],['#3f9a6a','#5cc080','#8adf98','#c2f2b8']);for(const [a,b,k] of [[-3,-1,0],[2.6,-.4,1],[0,-4.4,0],[.4,1.4,1]])s1Ro(g,x+a*z,y+b*z,0,k)}
 for(const [x,y,n,k] of [[4,54,1,0],[-6,56,2,1],[9,57,1,1],[52,55,1,0],[59,53,1,1],[66,57,2,0],[-26,55,1,0],[84,54,1,1]])k?s1Da(g,x,y,n,'#ffb3d0','#ff86b0','#fff0a0'):s1Da(g,x,y,n);
},(g,t)=>{// flags, and windows that light up one after the other
 g.mx-=2; for(const [x,y,k,s] of [[59,-6,'#ff5c93',0],[70,4,'#ffc02e',1],[49,8,'#ffc02e',2],[45.5,21,'#ff5c93',3],[73.5,21,'#ff5c93',4]]){g.rect(x,y,1,4,'#8a68b8');const n=s<3?6:4;for(let i=0;i<n;i++){const o=round(sin(i*.9-t*.6+s)*.8),h=s<3?3-(i>n-3?1:0):2;for(let j=0;j<h;j++)g.set(x+1+i,y+j+o,j?k:mix(k,W,.35))}}
 const Q=[[56,15,2,3],[61,15,2,3],[48,24,2,3],[69,21,2,3],[51,31,1,2],[67,31,1,2],[45,33,1,3],[73,33,1,3],[69,27,2,0]];Q.forEach(([x,y,a,h],n)=>{if(!h)return;const on=((t>>3)+n*5)%8<5;g.rect(x-1,y-1,a+2,h+2,'#d6689a');g.rect(x,y,a,h,on?'#ffe27a':'#a894ea');g.set(x,y,on?W:'#c9bcf6')});g.mx+=2;
 for(let k=0;k<2;k++){const x=(k?24:-10)+sin(t*.05+k*3)*9,y=(k?50:26)+sin(t*.13+k)*3.4,o=(t>>1)%2,c=k?'#ffb3cd':'#fff3b8',e=k?'#e0709f':'#eab54a';s1Fly(g,x,y,o,c,e)}},0,{sh:'#c9707a'});
// sakura: a red bridge between blossom trees, a white mountain and petals on the river
const s1Bridge=(g,x0,x1,y,h)=>{const f=x=>y-h*sin(PI*cl((x-x0)/(x1-x0))),C=['#b8365c','#ec5f80','#ff9cae'];for(let x=x0-1;x<=x1+1;x++){const a=round(f(x));g.rect(x,a,1,4,C[1]);g.set(x,a,C[2]);g.set(x,a+3,C[0]);g.set(x,a-6,C[1]);g.set(x,a-7,C[2]);if((x-x0)%2===0)g.rect(x,a-5,1,5,(x-x0)%4?'#f58aa0':C[1])}
 for(let k=0;k<=4;k++){const x=round(lerp(x0,x1,k/4)),a=round(f(x));g.rect(x-1,a-10,3,12,C[0]);g.rect(x-1,a-10,2,12,C[1]);g.rect(x-1,a-10,1,12,C[2]);g.rect(x-1,a-11,3,1,'#e8b04a');g.set(x,a-12,'#ffd98a')}for(const k of [.27,.73]){const x=round(lerp(x0,x1,k)),a=round(f(x));g.rect(x-1,a+4,3,y+5-a,C[0]);g.rect(x-1,a+4,1,y+5-a,C[1])}};
s1('sakura',g=>{s1S(g,['#93ccff','#a9d8ff','#c0e4ff','#d8effe','#fbf1f8'],35);
 // the mountain
 const f=x=>12+abs(x-57)**1.12*.62+(abs(x-57)<3?0:sin(x*1.1)*.7);for(let x=20;x<96;x++)for(let y=round(f(x));y<36;y++){const s=y<20+((x*5)%7+7)%7*.6+abs(x-57)*.16,l=x<57-(y-12)*.12;g.set(x,y,y===round(f(x))?(l?'#c3d3f6':'#a9b9ea'):s?(l?W:'#dfe8ff'):l?'#aebdf0':'#98a7e2')}
 s1C(g,38,31,4,[W,'#fbf0fb','#dfe0f8']);s1C(g,78,31,4.4,[W,'#fbf0fb','#dfe0f8']);s1C(g,-22,10,3.6);s1C(g,34,2,2.8);
 // far bank with small blossom trees
 for(let x=-40;x<96;x++){const a=round(34.4+sin(x*.1+1)*.8);for(let y=a;y<39;y++)g.set(x,y,y<a+1?'#dff5cc':'#b9e2a8')}
 for(let n=0;n<17;n++){const x=-42+n*8.6+sin(n*3)*2,r=2.6+hxx(n)*1.4;s1F(g,[[x-r,34,r*.9],[x+r,34.2,r*.8],[x,32.6,r]],['#f0a3c2','#ffc0d8','#ffd6e6','#fff0f6'])}
 // the river
 for(let y=38;y<64;y++)for(let x=-40;x<96;x++)g.set(x,y,y<39?'#f3fbff':y<42?'#a9dbec':y<48?'#b9e5f0':'#c6ecf4');
 for(let n=0;n<17;n++){const x=-42+n*8.6;g.rect(x,39,6,1,'#f0cfe2');g.rect(x+2,41,4,1,'#e3d3ea')}
},(g,t)=>{// ripples, the bridge in the water, petals that float by
 for(let y=43;y<62;y+=1)for(let x=44;x<86;x++){const v=(x-44)/40,a=43+9*sin(PI*v),o=round(sin(y*1.3+t*.25)*1.1);if(abs(y-a)<1.3&&y%2)g.set(x+o,y,'#f08fa6');else if(abs(y-a-5)<.6)g.set(x+o,y,'#f7b8c8')}
 for(let n=0;n<44;n++){const y=40+hxx(n)*23,z=(y-38)/26,x=-44+fr(hxx(n+40)+t*(.0012+z*.0016))*144,w=2+z*6;g.rect(x,y,w,1,n%3?'#e3f7fb':W);if(n%4===0)g.rect(x+2,y+1,w*.6,1,'#a3d8ea')}
 s1Bridge(g,44,84,41,9);
 for(let n=0;n<58;n++){const y=41+hxx(n+7)*22,z=(y-40)/24,x=100-fr(hxx(n+80)+t*(.002+z*.0024))*146,o=sin(t*.1+n)*.8;if(y<44&&x>42&&x<88)continue;z<.35?g.rect(x,y+o,2,1,'#ffb3cf'):s1R(g,x,y+o,n%2?'.pp/ppq/pq.':'pp./qpp/.qp',{p:n%3?'#ffc4d9':'#ffe3ee',q:'#ff8fb5'})}
},g=>{// the near bank with the old tree
 g.lay(g.poly(g.mask(),curve([[-42,43],[-16,42.4],[2,44],[12,47.4],[13,51],[4,55],[-6,59],[-14,66],[-42,66]],6)),'#7cba74','#b3e3a0',0);for(let n=0;n<9792;n++)if(g.c[n]==='#b3e3a0'&&!g.c[n-136])g.c[n]='#e3f8cc';for(let n=9791;n>136;n--)if(g.c[n]==='#b3e3a0'&&n<9656&&!g.c[n+136]){g.c[n]='#8fcf88';if(n+136<9792)g.c[n+136]='#7ab8b0'}s1T(g,46,63,'#b3e3a0',['#d9f6c0','#86c87e'],1,4);
 for(const [x,y,r] of [[15,52.6,2.4],[9,56,3],[-1,61,3.6],[19,55.6,1.6]])s1B(g,x,y,r*1.3,r,['#8f8fb8','#a9a9cf','#c6c6e3','#e6e6f6']);
 const T=['#7a4a5a','#a06a72','#c99490'];s1P(g,[[-9,8],[-3,14],[-1,24],[-2,34],[2,43],[7,48],[0,47.6],[-4,49],[-9,48],[-15,49.4],[-9,42],[-9.6,32],[-8,22],[-13,12]],T[0],T[1],1,1);s1P(g,[[-4,20],[3,13],[14,8],[15,10],[6,16],[-1,26]],T[0],T[1],1,1);for(const [x,y,h] of [[-7,24,14],[-6,38,6],[-8,14,6]])g.rect(x,y,1,h,T[2]);for(const [x,y,h] of [[-3,26,5],[-4,35,6],[0,43,3]])g.rect(x,y,1,h,T[0]);
 const B=['#d6568a','#ff9cc4','#ffbdd6','#ffdeea',W];s1F(g,[[-34,2,7],[-37,11,5],[-26,12,6],[-24,0,8],[-14,-4,7],[-3,-4,7.4],[9,-5,6.6],[19,-4,5.4],[27,-5,4.4],[-17,9,6.4],[14,3,5],[22,2,3.8],[-7,4,6.4],[3,3,6],[-29,18,3.6],[8,9,3]],B);
 s1P(g,[[98,-2],[84,1],[72,2.4],[64,6],[72,4.6],[84,4.4],[98,3]],T[0],T[1],.9,1);s1F(g,[[92,-3,6],[82,-4,6],[73,-3,4.8],[66,2,3.6],[88,5,4.6],[78,3,4.4],[61,5.4,2.4],[94,10,4]],B);
 for(let n=0;n<22;n++){const x=-34+hxx(n+3)*42,y=46+hxx(n+70)*14;if(g.get(x,y)==='#b3e3a0')petal(g,x,y,n)}},{sh:'#5a86c0',front(s,t){for(let n=0;n<17;n++){const u=fr(t*.0095+hxx(n+11)),x=90-fr(hxx(n+50)+u*.45)*136+sin(t*.12+n)*2.4,y=-9+u*56;petal(s,x,y,n+(t>>3))}}});
// album: a treasure. 1 to 4 polaroids of Berry's flavours on strings, then hearts, fairy lights and a garland of roses join in
const S1MB='rr........./rorr..gd.../.roorrdggd./.rloordgGgd/..rloodgggd/..rloowwwwr/...rowkwkwr/...rowwwwwr/...robwmwbr/....roowwr./.....rrrr..',S1FL=[['#cf2355','#ff5578','#ff9ab0','#ffe6ea',['#a9ead0','#c9f5e0','#7fd6b0']],['#a81d6c','#e84c9c','#ff96c9','#ffe4f1',['#cdb8ff','#e4d8ff','#a98be8']],['#5a2c18','#8f5236','#c98f66','#ffe6d6',['#ffe39a','#fff2c4','#f2c04a']],['#d98aac','#ffb9d0','#ffe0ec','#fffaf4',['#a5d8ff','#cdeaff','#6fb4ee']]];
// one polaroid: x, y of its pin, k which flavour, a how far it leans
const s1Pol=(g,x,y,k,a)=>{const [r,o,l,w,[b0,b1,b2]]=S1FL[k],B=(i,j,c)=>{if(c)g.set(x-8+i+round((j-1)*a),y+j,c)},L=S1MB.split('/');for(let j=0;j<19;j++)for(let i=0;i<17;i++){let c=i<1||i>15||j<1||j>17?'#d98fb0':'#fffdfb';if(i>1&&i<15&&j>1&&j<14){const u=i-2,v=j-2;c=v>8?b2:(u*3+v*5)%13<1?W:v<4?b1:b0;const q=(L[v-1]||'')[u-1];if(q&&q!=='.')c={r,o,l,w,k:K,g:'#63c983',G:'#a9eba9',d:'#2f8f5b',b:'#ff9ab8',m:r}[q]}else if(j>13&&j<18&&i>0&&i<16){if(j===15&&(i>8&&i<14))c=mix(o,W,.45);if((j===14&&(i===3||i===5))||(j===15&&i>2&&i<6)||(j===16&&i===4))c=o}B(i,j,c)}
 for(let j=1;j<19;j++)g.set(x+9+round((j-1)*a),y+j,'#f3c9d6');hrt(g,x+.5,y+.5,'#ff3f7f',1)};
s1('album',(g,n)=>{// rose wallpaper
 for(let y=-8;y<44;y++)for(let x=-40;x<96;x++){const a=((x%12)+12)%12;g.set(x,y,a<1?'#ffd9de':a<6?'#fff6ee':'#ffefe9')}
 for(let j=0;j<5;j++)for(let i=-4;i<9;i++){const x=i*12+3+(j&1)*6,y=-3+j*10;lf(g,x+1,y+1,.7,4,1,'#cfe8cb','#dcf0d6');lf(g,x-.4,y+1,2.5,4,1,'#cfe8cb','#dcf0d6');s1R(g,x-2,y-2,'.eee./ekkle/eklke/ekkke/.eee.',{e:'#fbc6d4',k:'#ffdbe4',l:'#fff5f6'})}
 // skirting board, floor, rug
 g.rect(-40,40,136,4,'#fffdfb');g.rect(-40,40,136,1,'#eebfcb');g.rect(-40,43,136,1,'#e9b3c0');
 for(let y=44;y<64;y++)for(let x=-40;x<96;x++){const u=(x+.5-34)/(y-14)*6.4,f=floor(u)+80;g.set(x,y,fr(u)<.05?'#cf9a72':(f*7+floor((y+f*5)/7))%5===0&&fr((y+f*5)/7)<.14?'#cf9a72':f%2?'#f0c49a':'#eab88a')}
 s1D(g,33.5,52,31,8.6,'#e889ae');s1D(g,33.5,51.8,29.6,7.7,'#ffd3e2');s1D(g,33.5,51.8,26,6.2,'#ff9cc4');s1D(g,33.5,51.8,24.4,5.4,'#ffc4d9');for(let k=0;k<26;k++){const a=k/26*tau;g.rect(33+cos(a)*27.8,51.4+sin(a)*6.9,1,1,W)}
 // things that come with the treasure
 if(n>1){const x=54,y=46;g.rect(x-6,y,13,10,'#c9487f');g.rect(x-5,y+1,11,8,'#ff9cc4');g.rect(x-5,y+6,11,3,'#fff3f8');g.rect(x-3,y-2,5,2,'#c9487f');g.rect(x+3,y+1,3,2,'#a5d8ff');s1D(g,x+.5,y+4.6,3.6,3.6,'#c9487f');s1D(g,x+.5,y+4.6,2.6,2.6,'#5a4a9a');s1D(g,x+.5,y+4.6,1.5,1.5,'#8fb8ff');g.set(x-1,y+3,W);g.set(x-4,y+2,'#ffd257')}
 if(n>2){const x=5,y=50;g.lay(g.poly(g.mask(),[[x-13,y-2],[x+13,y-2],[x+15,y+8],[x-15,y+8]]),'#c9487f','#ff7fab',1);g.lay(g.poly(g.mask(),blob([[x-11.6,y-2.6],[x-5,y-4],[x,y-2.4],[x,y+5.6],[x-6,y+4.4],[x-13,y+6]],3)),'#e0a8bf','#fffdfb',.7);g.lay(g.poly(g.mask(),blob([[x,y-2.4],[x+5,y-4],[x+11.6,y-2.6],[x+13,y+6],[x+6,y+4.4],[x,y+5.6]],3)),'#e0a8bf','#fff6f2',.7);for(const [a,b,k,e] of [[-10,-1,'#a9ead0','#ff5578'],[-5,0,'#cdb8ff','#e84c9c'],[2,0,'#ffe39a','#9a5c3a'],[7,-1,'#a5d8ff','#ffb9d0']]){g.rect(x+a,y+b,4,4,k);g.rect(x+a+1,y+b+1,2,2,e)}}
 if(n>3){const x=-17,y=54;g.lay(g.poly(g.mask(),[[x-4,y-8],[x+5,y-8],[x+4,y+2],[x-3,y+2]]),'#5fa8e6','#d3ecff',1);g.rect(x-2,y-7,1,7,W);for(const [a,L] of [[-2.5,9],[-.7,9],[-1.9,11],[-1.2,11]])lf(g,x+.5,y-8,a,L,1.6);s1Da(g,x-5,y-13,1,'#ffb3d0','#ff86b0','#fff0a0');s1Da(g,x+6,y-13,1);s1Ro(g,x-1,y-17,2,0);s1Ro(g,x+3,y-11,2,1)}
},(g,t,i,r,q,n)=>{const S=(x,k)=>k?23.6+sin((x+40)/136*PI)*3.4:3.4+sin((x+40)/136*PI)*2.6;
 for(let k=0;k<(n>2?2:1);k++)for(let x=-40;x<96;x++){g.set(x,S(x,k),'#c97a9e');if(n>1&&((x+400)%11)===(k?8:3)){const y=round(S(x,k));const c=['#ff8fb8','#ffd257','#a98be8','#6fc3ff'][(x+400)%4];if(n<3){g.rect(x-2,y+1,5,1,c);g.rect(x-1,y+2,3,1,c);g.set(x,y+3,c)}else{const on=((t>>2)+floor((x+400)/11))%3;if(on)s1L(g,x+.5,y+2.5,3.8,c,.3,2);g.rect(x,y+1,2,3,on?c:mix(c,W,.55));if(on)g.set(x,y+2,W)}}}
 const L=[[54,0,0,.07],[4,0,1,-.06],[54,1,2,-.05],[3,1,3,.06]];for(let k=0;k<n;k++){const [x,row,f,a]=L[k];s1Pol(g,x,round(S(x,row))-1,f,a+sin(t*.07+k*1.7)*.045+(i>8?sin(i*1.3+k)*.05:0))}
 if(n>3)for(let k=0;k<5;k++){const u=fr(t*.01+k/5);hrt(g,[-14,14,24,45,72][k]+sin(u*6+k)*2,42-u*44,k&1?'#ff9cc4':'#ff6fa3',u>.12&&u<.8?1:0)}
},(g,n)=>{if(n<4)return;for(let x=-40;x<96;x+=1){const y=-3+abs(sin((x+6)/20*PI))*4.6;if(x%2)s1D(g,x,y,2.2,1.8,'#3f9a63')}for(let x=-40;x<96;x+=1){const y=-3+abs(sin((x+6)/20*PI))*4.6;if(x%3===0){s1D(g,x,y-.4,1.6,1.2,'#7fd08e')}}for(let k=0;k<20;k++){const x=-38+k*7,y=-3+abs(sin((x+6)/20*PI))*4.6;s1Ro(g,x,y,2,[0,1,2,0,1][k%5])}},{grow:1,crest:'#ff8fb8',sh:'#c9487f'});
// rainywindow: a warm window seat; outside it rains until Berry cheers, then the sun and a rainbow come out
const S1RW={},s1Rw=(id,f)=>S1RW[id]||(S1RW[id]=(()=>{const g=s1G();f(g);return g.c})());
s1('rainywindow',g=>{// outside in the rain: everything out of focus, so it is drawn in pixels twice the size
 const Q=(x,y,w,h,k)=>g.rect(floor(x/2)*2,floor(y/2)*2,w,h,k),R=rng(8),lit=[];['#97a6e6','#a5b3ec','#b4c0f1','#c4ccf6','#d5d5f8','#e4dbf7','#f0def4'].forEach((k,n)=>g.rect(-40,-8+n*7,136,60,k));
 const H=(x,w,h,y0,k,l,f)=>{for(let j=0;j<4;j++)Q(x+j*2-(j?0:2),y0-h-2*j-2,max(2,w-j*4+(j?0:4)),2,j<1?mix(f,'#7a78c8',.35):f);Q(x,y0-h,w,h,k);Q(x,y0-h,2,h,l);for(let j=2;j<h-2;j+=6)for(let a=4;a<w-2;a+=4)if(R()<.66)lit.push([floor((x+a)/2)*2,floor((y0-h+j)/2)*2,R()<.72?'#ffe08f':'#ffc0d6'])};
 for(let x=-40;x<96;){const w=8+floor(R()*3)*2;H(x,w,14+floor(R()*4)*2,42,'#b3b0ee','#c3c0f5','#a894e0');x+=w+2}for(const [x,y,k] of lit)Q(x,y,2,2,mix(k,'#b9b7f0',.35));lit.length=0;
 for(let x=-42;x<96;){const w=12+floor(R()*3)*2;H(x,w,8+floor(R()*4)*2,42,'#9792de','#a9a5ea','#cf8fcf');x+=w+(R()<.4?6:2)}for(const [x,y,k] of lit)Q(x,y,2,4,k);for(const [x,y,k] of lit)s1L(g,x+1,y+2,4.6,k,.42,2);
 for(const [x,y,r,k] of [[-26,30,4,'#ffd98a'],[13,35,3,'#ff9cc4'],[48,34,3.4,'#ffd98a'],[65,30,3.4,'#ffb3d0'],[88,32,4,'#ffd98a']]){s1L(g,x,y,r+2,k,.5,2);s1D(g,x,y,r*.6,r*.6,'#fff6d8')}
 s1Rw('sun',g=>{s1S(g,['#8fd0ff','#a9dcff','#c6e9ff','#e3f5ff','#fff3f0'],38);s1L(g,64,3,26,'#fff6cf',.7,4);s1D(g,64,3,6.4,6.4,'#fff3b8');for(let y=-8;y<42;y++)for(let x=-40;x<96;x++){const d=Math.hypot(x+.5-31,(y+.5-46)*1.06),k=floor((45-d)/2);if(k>=0&&k<6&&g.get(x,y))g.set(x,y,['#ff8fb8','#ffb98a','#ffe58a','#9fe8b4','#96ceff','#c4a9ff'][k])}
  s1C(g,-15,37,5.4);s1C(g,74,36,5);s1C(g,-26,8,3.6);const R=rng(5),B=(x,w,h,n,y0)=>{const C=[['#ffb3cd','#ffd3e2','#e889ae'],['#ffe0a8','#fff0cf','#e8b46a'],['#b8e8cf','#d9f6e4','#7fc6a4'],['#c9b6f6','#e2d6ff','#9a86dc']][n%4];g.rect(x,y0-h,w,h,C[0]);g.rect(x,y0-h,max(1,w*.3),h,C[1]);g.rect(x-1,y0-h-1,w+2,2,C[2]);for(let j=0;j<h-5;j+=6)for(let a=3;a<w-3;a+=5)R()<.62&&(R(),g.rect(x+a,y0-h+4+j,2,3,W),g.set(x+a,y0-h+4+j,'#fff0b0'))};
  for(let x=-40,n=0;x<96;n++){const w=9+floor(R()*6);B(x,w,8+floor(R()*8)-3,n+2,38);x+=w-1}for(let x=-42,n=0;x<96;n++){const w=12+floor(R()*7),h=11+floor(R()*10);B(x,w,h-3,n,42);x+=w+(R()<.5?3:-1)}});
},(g,t,i)=>{// how far it has cleared up
 const c=i<9?0:cl((i-8)/3.4)*cl((21-i)/4),S=S1RW.sun;for(let n=0;n<34;n++){const v=2.4+hxx(n)*1.6,x=-44+fr(hxx(n+3)-t*.004*v)*148,y=-14+fr(hxx(n+9)+t*.02*v)*66;for(let d=0;d<5;d++)g.set(x-d*.4,y+d,'#d3def8')}
 if(c)for(let n=0,y=-8;y<64;y++)for(let x=-40;x<96;x++,n++)if(S[n]&&Math.hypot(x-34,(y-24)*1.2)+((x&1)+(y&1)*2)*2.2<c*92)g.c[n]=S[n];
 // drops on the glass run down, wait, and run on
 for(let n=0;n<40;n++){const x0=-38+hxx(n+1)*132,s=.4+hxx(n+5)*.6,p=t*.05*s+hxx(n+8)*9,u=floor(p)+Math.pow(fr(p),3),y=-10+(u*13.7+n*7)%58,x=x0+sin(floor(y/7)+n)*1.2,z=n%3;if(c&&Math.hypot(x-34,(y-24)*1.2)<c*92){if((n+t)%4===0)star4(g,x,y,'#fff6cf',1);continue}
  if(z<2)for(let d=1;d<4+z*5;d++)if((d+n)%4){const X=x+.5,e=g.get(X,y-d);if(e)g.set(X,y-d,mix(e,W,d<4?.42:.24))}if(z===2){g.set(x,y,'#eef4ff');g.set(x,y+1,'#8c9ad8');continue}g.rect(x,y,2,2,'#dfe9ff');g.rect(x,y+2,2,1,'#7d8cd0');g.set(x,y,W);g.set(x-1,y+1,'#a9b8ea');g.set(x+2,y+1,'#a9b8ea')}

 // the candle flame and steam from the cup
 const f=sin(t*.7)>0?1:0,q=9;s1L(g,q+1,27.5,8,'#ffd98a',.5,3);for(const [a,b,w,k] of [[0,29,2,'#ff9a3d'],[-1,28,4,'#ff9a3d'],[-1,27,4,'#ffb52e'],[-1,26,3,'#ffb52e'],[0,25,2,'#ffb52e'],[f,24,1,'#ffb52e'],[f,23,1,'#ff9a3d'],[0,28,2,'#fff6cf'],[0,27,2,'#fff6cf'],[0,26,1,'#fff3b8']])g.rect(q+a,b,w,1,k);for(let k=0;k<2;k++)for(let d=0;d<8;d++)g.rect(56+k*4+sin(d*.8-t*.22+k*2)*1.3,28-d,d<5?2:1,1,mix(g.get(56+k*4,28-d)||W,W,.72-d*.06));
},g=>{// the window
 const F=(x,y,w,h)=>{g.rect(x,y,w,h,'#fffaf4');w>h?(g.rect(x,y+h-1,w,1,'#dcb0a8'),g.rect(x,y,w,1,W)):(g.rect(x+w-1,y,1,h,'#dcb0a8'),g.rect(x,y,1,h,'#e9c9c0'))};
 F(-18,6,102,3);for(const x of [2,54])F(x,-8,4,50);for(const x of [-21,83])F(x,-8,6,54);for(let y=-8;y<44;y++)for(let x=-40;x<96;x++)if(x<-21||x>88)g.set(x,y,((x%8)+8)%8<4?'#ffe6e4':'#fff3ec');
 // curtains with a ruffle, tied back
 for(const s of [-1,1])for(let y=-8;y<46;y++){const w=s1At([[-8,17],[8,14],[26,8],[30,7],[46,11]],y);for(let d=0;d<w+6;d++){const x=s<0?-33+d:101-d,u=(d/(w+6)*7+sin(y*.06)*.4),k=floor(u);g.set(x,y,d>w+4?'#e58fb0':abs(y-28)<1.5?'#ffd257':['#ffc4d9','#ffe3ee','#fff6fa','#ffd3e2'][k&3])}}for(const x of [-28,95])hrt(g,x,28.5,'#ff5c93',1);
 // the sill
 g.rect(-24,40,118,4,'#fffaf4');g.rect(-24,40,118,1,W);g.rect(-24,43,118,1,'#dcb0a8');g.rect(-22,44,114,1,'#e9c4bb');
 // candle, cup, a pot of violets, a little book pile
 const x=9;g.rect(x-3,38,8,2,'#e8b04a');g.rect(x-3,38,8,1,'#ffe08a');g.rect(x-1,31,4,7,'#f0b8c8');g.rect(x-1,31,3,7,'#ffe6ec');g.rect(x-1,31,1,7,W);g.rect(x-1,31,4,1,'#fff6e0');g.rect(x+2,32,1,3,'#ffd3de');g.rect(x+.5,30,1,1,'#a8683c');
 const c=51;g.rect(c-1,38,14,2,'#c9487f');g.rect(c,38,12,1,'#ff9cc4');g.lay(g.poly(g.mask(),blob([[c+1,30],[c+11,30],[c+10.6,36],[c+8,39],[c+4,39],[c+1.4,36]],4)),'#c9487f','#ffb3cd',1);g.rect(c+1,30,10,2,'#c9487f');g.rect(c+2,30,8,1,'#a8683c');g.rect(c+2,33,2,3,W);hrt(g,c+7,35,'#ff5c93',0);for(const [a,b] of [[11,32],[12,32],[13,33],[13,34],[12,35],[11,36]])g.set(c+a,b,'#c9487f');
 g.lay(g.poly(g.mask(),[[68,34],[77,34],[75.6,40],[69.4,40]]),'#c97a4a','#f2a978',1);s1F(g,[[69.6,32,2.4],[75.4,32,2.4],[72.5,30.4,2.8]],['#3f8f5b','#5cb878','#86d694','#b9f0b0']);for(const [a,b] of [[69,30],[73,28],[76,31],[72,32]])flo(g,a,b,'#b48cff','#fff0a0');
 for(const [y,k,l] of [[37,'#7fc6a4','#b8e8cf'],[34.4,'#ff8fb8','#ffc4d9']]){g.rect(-17+(y<36?1:0),y,12,3,k);g.rect(-16+(y<36?1:0),y,10,1,l);g.rect(-7+(y<36?1:0),y+1,2,1,W)}
 // the seat: a long cushion with buttons
 for(let y=45;y<64;y++)for(let x=-40;x<96;x++){const a=((x+y)%16+16)%16,b=((x-y)%16+16)%16;g.set(x,y,y<46?'#ffe3ee':y>55?(y<57?'#c9487f':((x%12)+12)%12<1?'#f27fa5':'#ff9cc4'):a===0&&b===0?'#c9487f':a===0||b===0?'#f59cbd':a>9&&b<7?'#ffc9dc':'#ffb3cd')}g.rect(-40,55,136,1,'#ffe3ee');
 s1Pil(g,66,48,8.4,6.6,['#9a78e0','#d9c6ff',W],1);s1Pil(g,-14,48.6,8,6.4,['#d9a04a','#ffe39a',W],1);
},{crest:'#a5d8ff',sh:'#c9487f'});
// lanternsky: paper lanterns rise over a lilac lake; a cheer sends up hundreds
const S1LA=['..oooooo../.oyyyyyyo./oyYYyyyyro/oyYYyhyhro/oyYYyhhhro/oyYYyyhyro/oyYYyyyyro/.oyYYyyro./.oyYYyyro./..offffo../...offo...','.ooooo./oyYyyro/oyYyyro/oyYhyro/oyYyyro/.oyYro./.offfo./..off..','.ooo./oYyro/oYyro/oYyro/.off.','oo./Yy./ff.'],S1LC=[['#d9762e','#ffb85a','#ffe39a','#ff9a4d'],['#c94a86','#ff9cc4','#ffd9e8','#f272a8'],['#a8691f','#ffd873','#fff3c0','#f2b43c']],s1La=(g,x,y,z,k)=>{const [o,y1,Y,r]=S1LC[k],w=[10,7,5,2][z];s1R(g,x-w/2,y,S1LA[z],{o,y:y1,Y,r,h:'#ff5c93',f:W})};
s1('lanternsky',g=>{s1S(g,['#6a5cc4','#7f6cd2','#987ee0','#b592e8','#d6aaec','#f3c8e6'],37);
 for(let n=0;n<46;n++)g.set(-39+hxx(n+6)*134,-7+hxx(n+41)*30,n%3?'#efe4ff':'#ffe9b0');
 s1H(g,x=>29+sin(x*.06+4.4)*3.4+sin(x*.17)*1.2,['#c9a6ee','#a98ae0','#9f80da'],40);s1H(g,x=>33.6+sin(x*.09+1)*1.6+sin(x*.27)*.6,['#a98be4','#8a72d2','#7f68ca'],40);
 // trees and a tiny village along the shore
 for(let x=-40,n=0;x<96;n++){const h=2+hxx(n+3)*4;if(n%5===2){g.rect(x,34,5,4,'#8a72d2');g.rect(x-1,32,7,2,'#c95a96');g.rect(x+1,35,1,2,'#ffe58a');g.rect(x+3,35,1,2,'#ffe58a');x+=8}else{s1D(g,x+1.5,37.4-h*.5,1.8,h*.6,'#6f5abf');x+=3}}
 for(let y=38;y<64;y++)for(let x=-40;x<96;x++)g.set(x,y,y<39?'#f3cdea':y<41?'#c79ce6':y<45?'#a586e0':y<51?'#8f77d8':'#7f6acd');
 for(let n=0;n<60;n++){const y=40+floor(hxx(n)*23),w=2+(y-40)*.22;g.rect(-40+hxx(n+30)*136,y,w,1,n%3?'#b59aea':'#d8b8f0')}
},(g,t,i,r)=>{const big=i>=9?cl((i-8)/3)*cl((21-i)/4):0,P=[],S=[];
 // the ones that always rise: slot n has its own size, way and pace
 for(let n=0;n<19;n++){const z=[0,2,1,3,2,1,3][n%7],v=[.0036,.0031,.0026,.002][z],u=fr(hxx(n*3+2)+t*v),x=-38+((n*37)%19)/19*134+sin(t*.045+n*2)*(4-z),y=42-u*58-r*(z<2?5:3);if(n%7===0&&x>4&&x<44)continue;P.push([x,y,z,n%3])}
 for(let n=0;n<16;n++){const u=fr(hxx(n+300)+t*.0016),x=-38+hxx(n+320)*132+sin(t*.03+n)*1.2;P.push([x,37-u*44,3,n%3])}
 if(i>=9)for(let n=0;n<130;n++){const d=(i-8.4)*(1.6+hxx(n)*3.4)-hxx(n+200)*7;const e=15+hxx(n+400)*6,x=-40+hxx(n+90)*136+sin(i*.5+n)*1.2,y=41+hxx(n+7)*4-d;if(d<0||i>e+1.5)continue;if(i>e)S.push([x,y]);else P.push([x,y,n%9===0?1:n%4===0?2:3,n%3,n%3])}
 if(big){const a=s1M('#ffc49a',big*.3),b=s1M('#ffc49a',big*.18);for(let n=34*136;n<9792;n++)if(n>=46*136)g.c[n]=a(g.c[n]);else if(n+(n/136|0)&1)g.c[n]=b(g.c[n])}
 // light on the water, far lanterns first
 for(const [x,y,z,k] of P){if(y>36)continue;const Y=38+(38-y)*.62,w=[4,3,2,1][z],c=S1LC[k][z<2?1:2];for(let j=0;j<w*2;j++){if((j+(t>>2)+k)%4===3)continue;const a=Y+j,b=w*(1.1-abs(j/(w*2)-.35)*1.3);g.rect(x-b+sin(a*1.3+t*.22)*1.1,a,max(1,b*1.9),1,j<w?S1LC[k][j%2?2:1]:mix(c,'#a586e0',.45))}}
 for(const x of [16,52])s1L(g,x+.5,33.5,10,'#ffe0a0',.42,3);
 P.sort((a,b)=>b[2]-a[2]);for(const [x,y,z,k,h] of P){if(z<3)s1L(g,x,y+[5,4,2.5][z],[11,8,5][z],S1LC[k][1],.42,3);else if(!h)s1L(g,x,y+1.5,3,S1LC[k][2],.4,1);s1La(g,x,y,z,k)}for(const [x,y] of S)star4(g,x,y,'#ffe9a0',1)
},g=>{// the jetty, lit by two lamps
 for(let y=42;y<64;y++){const w=14+(y-42)*.76,x0=floor(33.5-w),x1=floor(33.5+w),d=[45,48,52,57,63].indexOf(y),l=[42,46,49,53,58].includes(y);for(let x=x0;x<x1;x++)g.set(x,y,x===x0||x===x1-1?'#a8709e':d>=0?'#c58fb4':l?'#ffe3ea':(x*3+y*11)%31<3?'#f3c9d6':'#eab8cc')}
 for(const s of [-1,1]){const a=round(33.5+s*18);g.rect(a-1,38,3,18,'#8a558c');g.rect(a-1,38,1,18,'#c98fb8');g.rect(a-2,37,5,2,'#f0c0d4');g.rect(a-2,39,5,1,'#8a558c');s1R(g,a-2,30,'..o../.ooo./oYyYo/oYWyo/oYyYo/.ooo.',{o:'#8a558c',Y:'#ffe39a',y:'#fff3c8',W});g.rect(a-1,56,3,1,'#a8709e')}
 // water lilies with a light in them
 for(const [x,y,z] of [[-9,55,1],[6,50,0],[60,51,0],[75,56,1],[-27,49,0],[88,49,0]]){s1D(g,x+.5,y+1,z?6:4,z?2:1.4,'#4f9f9a');s1D(g,x+.5,y+.6,z?5.4:3.4,z?1.5:1,'#7fd0b4');s1R(g,x-2-z,y-3-z,z?'..p.p../.pqpqp./pqqyqqp/pqyyyqp/.ppppp.':'.p.p./pqyqp/pqyqp/.ppp.',{p:'#ff8fc0',q:'#ffd3e6',y:'#fff3b8'})}},{crest:'#ffc94d',sh:'#6a3a9a'});
// concert: Berry on stage, sweeping spotlights and a hall full of heart light sticks
const s1Fan=(g,x,y,r,n,k,l,b)=>{// one fan from behind, hair k with a shine l: a bun, cat ears, pigtails, a bow, buns or a clip
 x=round(x);y=round(y);const h=n%6,D=(a,c,p,q,e=k)=>s1D(g,x+a*r,y+c*r,p*r,q*r,e);if(h===0)D(0,-1.24,.5,.46);if(h===1)for(const s of [-1,1])g.fill(g.poly(g.mask(),[[x+s*r*.98,y-r*.3],[x+s*r*.1,y-r*.9],[x+s*r*.86,y-r*1.7]]),k);if(h===2)for(const s of [-1,1])D(s*1.14,.24,.42,.8);if(h===4)for(const s of [-1,1])D(s*.72,-.92,.5,.48);
 D(0,2.1,1.5,1.3,b);D(0,0,1,1.02);for(let a=-2.75;a<-.4;a+=.1)g.set(x+cos(a)*(r-.6),y+sin(a)*(r-.6),l);if(h===3){for(const s of [-1,1])D(s*.56,-1.06,.5,.42,'#ff8fc8');g.rect(x-.5,y-r*1.2,1,2,W)}if(h===5)D(.5,-.62,.34,.3,'#ffd257')};
const S1BM=[[-26,'#6fd0ff',0],[-7,'#ff7fc8',1.4],[12,'#b99aff',2.6],[34,'#ffc4e6',3.6],[56,'#6fd0ff',.8],[75,'#ff7fc8',2],[93,'#b99aff',3.1]],S1HQ=[],S1HB=(x,y)=>{x/=1.15;y=-y;const a=x*x+y*y-1;return a*a*a-x*x*y*y*y};
s1('concert',g=>{// how big a heart must be to reach each pixel of the screen, so that it can beat cheaply
 for(let y=4;y<36;y++)for(let x=7;x<62;x++){let a=.5,b=60;for(let k=0;k<11;k++){const q=(a+b)/2;S1HB((x+.5-34.5)/q,(y+.5-19.5)/(q*.75))<0?b=q:a=q}S1HQ.push([x,y,b])}
 // the hall, far seats full of lights
 s1S(g,['#5b46ae','#6d4dbb','#8456c6','#a262cf','#c274d2'],44);for(let n=0;n<90;n++){const y=14+hxx(n+3)*26;g.set(-40+hxx(n)*136,y,['#f3a9e6','#a9c9ff','#ffe3a0','#e3c9ff'][n%4])}
 // the big screen
 g.rect(5,2,59,36,'#4a3a9a');g.rect(6,3,57,34,'#ffe3f3');for(let y=4;y<36;y++)for(let x=7;x<62;x++){const v=S1HB((x+.5-34.5)/24,(y+.5-19.5)/17.4),w=S1HB((x+.5-34.5)/17,(y+.5-19.5)/12.6);g.set(x,y,w<0?'#ffc9e6':v<0?'#f9aeda':'#d58fe2')}
 // floor of the stage
 for(let y=38;y<51;y++)for(let x=-40;x<96;x++){const u=(x+.5-34)/(y-18)*3.4;g.set(x,y,y<39?'#ffd3ee':fr(u+.5)<.06?'#a874d8':y<42?'#c893ea':y<46?'#bd86e4':'#b07ade')}
 // speakers
 for(const [x,w,y] of [[-10,14,16],[65,14,16],[-29,13,25],[84,13,25]]){g.rect(x,y,w,41-y,'#43338c');g.rect(x+1,y+1,w-2,39-y,'#6450ba');g.rect(x+1,y+1,1,39-y,'#9a88e4');g.rect(x+1,y+1,w-2,1,'#9a88e4');g.rect(x,y+floor((41-y)/2),w,1,'#43338c')}
},(g,t,i,r)=>{const hit=i>=9,f=hit?cl((21-i)/8):0,bt=max(0,sin(t*.52))**2,B=max(bt,f,r);
 for(const k of [0,1]){const z=fr(t*.03+k*.5),c=mix('#fff3fa','#f3a3d8',z),q=6+z*23;for(const [x,y,h] of S1HQ)if(h<=q&&h>q-1.8)g.set(x,y,c)}
 for(const [x,y,z] of [[-3,22.5,4.5],[-3,34.5,5],[72,22.5,4.5],[72,34.5,5],[-22.5,29.5,3.5],[90.5,29.5,3.5],[-22.5,37,3],[90.5,37,3]]){const q=z+(B>.5?.5:0);s1D(g,x,y,q,q,'#43338c');s1D(g,x,y,q-1,q-1,'#ff8fc8');s1D(g,x,y,q-2,q-2,'#43338c');s1D(g,x,y,q*.36,q*.36,'#ffd3ea')}
 // the lights: every beam lifts the colours under it
 S1BM.forEach(([x0,c,p],n)=>{const a=sin(t*.075+p)*(.42+r*.3)-(x0-34)*.006,s=Math.tan(a),w=.085+f*.05,C=hit&&(i+n)%3===0?W:c,A=s1M(C,.5+f*.16),B=s1M(C,.28+f*.16);for(let y=5;y<48;y++){const X=x0+s*(y-3),h=1.4+(y-3)*w;for(let x=round(X-h);x<X+h;x++){const e=g.get(x,y);if(e)g.set(x,y,(abs(x+.5-X)<h*.5?A:B)(e))}}const X=x0+s*45;for(let j=-2;j<3;j++)for(let x=-10;x<10;x++)if((x/9.6)**2+(j/2.5)**2<1){const e=g.get(X+x,45+j);if(e&&45+j<50)g.set(X+x,45+j,A(e))}});
 if(f>.5){const m=s1M(i&1?'#ffe3f4':'#ffd3ea',.25);g.c=g.c.map(c=>c&&m(c))}
 // truss with lamps
 g.rect(-40,-8,136,5,'#5b46ae');for(let x=-40;x<96;x++){const k=((x%6)+6)%6;g.rect(x,-2,1,4,'#5b46ae');g.set(x,-3,'#c9b8ff');g.set(x,2,'#8a78d8');g.set(x,-2+(k<3?k:5-k)*1.6,'#a996ee')}S1BM.forEach(([x,c],n)=>{g.rect(x-3,1,7,3,'#43338c');g.rect(x-2,4,5,2,hit&&(i+n)&1?W:mix(c,W,.45));g.rect(x-3,1,7,1,'#9a88e4')});
 // edge of the stage with running lights
 g.rect(-40,50,136,1,'#ffe3f3');g.rect(-40,51,136,13,'#5b46ae');for(let x=-40,n=0;x<96;x+=4,n++)g.rect(x,51,2,1,(n+(t>>1))%4?'#ff8fc8':W);
 // the crowd: two rows that sway, hearts of light in their hands
 for(const [y,z,k,l,b,d,o,m] of [[51.4,3.1,'#7656c6','#c3a6fa','#6447b4',9,0,17],[57.6,4.3,'#54409f','#9c82e8','#45338c',12.4,5,13]])for(let n=0;n<m;n++){const x=-42+o+n*d+sin(n*5.1)*1.4,mid=abs(x-33)<14,q=y+(mid?z<4?4:1.6:0)+sin(t*.5+n*1.7)*(.6+B*.8)-(hit?abs(sin((i-9)*.7+n))*2:0),s=1,sw=sin(t*.26+n*.5)*2,X=x+s*z*1.2+sw,Y=q-z*(z>4?2.5:2.7)-(n%3)*1.4-(hit?2:0),c=['#ff5fae','#58c8ff','#ff8fc8','#ffcf4a','#c49aff'][(n*3+m)%5];
  if(!mid){for(let e=0;e<12;e++)g.rect(lerp(x+s*z*.95,X,e/11),lerp(q+z*.8,Y+2,e/11),z>4?2:1,1,e<6?b:W);s1L(g,X+.5,Y,z>4?6:5,c,.32+f*.2,2)}s1Fan(g,x,q,z,n*5+m,k,l,b);if(!mid)hrt(g,X+.5,Y,hit&&(i+n)%3===0?W:c,z>4?2:1)}
 if(hit)for(let n=0;n<90;n++){const d=i-8.6-hxx(n+3)*3;if(d<0||i>16+hxx(n+77)*5)continue;const x=-40+hxx(n)*136+sin(i*.6+n)*2,y=-10+d*(3.4+hxx(n+9)*3.2);n%5===0?hrt(g,x,y,['#ff6fb0','#ffd3ea'][n&1],1):g.rect(x,y,(n+i)&1?2:1,(n+i)&1?1:2,['#ff8fc8','#ffd257','#8fe0ff','#ffffff','#a9ecb4'][n%5])}
},0,{crest:'#ff8fd0',sh:'#5a2a9a'});
// ballroom: golden doors that swing wide when Berry moves, two chandeliers, a checkered floor and couples that waltz
const S1DO={},s1Door=()=>S1DO.g||(S1DO.g=(()=>{// one leaf of the door, 27 by 50, hinge on the left
  const g=new G(27,50),E='#b8742a',D='#dd9c3c',M='#ffcf62',L='#ffeaa6';g.rect(0,0,27,50,M);g.rect(0,0,1,50,E);g.rect(1,0,1,50,L);g.rect(26,0,1,50,E);g.rect(25,0,1,50,D);
  const P=(x,y,w,h)=>{g.rect(x,y,w,h,D);g.rect(x,y,w,1,E);g.rect(x,y,1,h,E);g.rect(x+w-1,y,1,h,L);g.rect(x,y+h-1,w,1,L);g.rect(x+2,y+2,w-4,h-4,'#ffdf8a');g.rect(x+2,y+2,w-4,1,'#fff6cc');g.rect(x+2,y+2,1,h-4,'#fff6cc')};P(4,10,19,14);P(4,27,19,10);P(4,40,19,8);
  hrt(g,13.5,17,'#ff7fab',2);hrt(g,13.5,32,'#ff7fab',1);for(const [x,y] of [[8,44],[13,44],[18,44]])g.rect(x,y,2,2,'#ff9cc4');s1Ro(g,8,31.5,0,0);s1Ro(g,18,31.5,0,0);g.rect(22,24,3,6,E);g.rect(23,25,1,4,W);return g})());
// a waltzing couple in four views: he left and she right, she in front, the other way round, he in front
const S1DU=['....HHH.....KK..../...HHHHH...KKKK.../...HHhhh...hhKKK../...HHhhh...hhKK.../....hhh.....hh..../...gggg....ddd..../..gggggaaaaddd..../..gggggaaaadd...../..ggggg...ddd...../..ggggg...dddd..../..ggggg..dddddd.../..gggg...dDDddde../..gggg..dDDdddde../..gg.gg.dDddddded./..gg.gg.dDdddddde./..gg.ggdDDddddedde/..gg.ggdDddddddede/..gg.ggdDddddddede/.ggg.ggeeeeeeeeee.','.......HHH......../......HHHHH......./......HKKKH......./......KKKKK......./.......KKK......../.....ggdddgg....../....gaadddaag...../....gg.ddd.gg...../....gg.ddd.gg...../......ddddd......./.....ddddddd....../....dDDddddde...../...dDDddddddde..../...dDdddddddde..../..dDDddddeddddde../..dDdddddeddddde../.dDDdddddeddddddde/.dDddddddedddddede/..eeeeeeeeeeeeeee.','','.......HHH......../......HHHHH......./......HHHHH......./......HHHHH......./.......hhh......../.....ggggggg....../....ggggggggg...../...aggggggggga..../...a.ggggggg.a..../.....ggggggg....../....dgggggggd...../...ddgggggggdd..../...Ddgggggggdde.../..dDdggg.gggddde../..dDdggg.gggddde../.dDddggg.gggdddde./.dDddggg.gggdddde./.dDddggg.gggdddde./..eeggg..ggg.eee..'],
 S1DC=[{d:'#c98ae0',D:'#ecc9fa',e:'#9a5cc0',K:'#7a4a6e'},{d:'#ff8fbc',D:'#ffd0e2',e:'#d0588c',K:'#a8683c'},{d:'#8fb0f4',D:'#d3e2ff',e:'#6484d0',K:'#e0a050'}],
 s1Duo=(g,x,y,a,n)=>{const f=((floor(a/tau*4)%4)+4)%4;s1R(g,x-8.5,y-19,S1DU[f===2?0:f],{H:'#5a3a6e',h:'#ffe0d3',a:'#ffe0d3',g:'#6a4fa0',...S1DC[n]},f===2)},
 S1CH='..........o........../..........o........../.........oYo........./.........oYo........./..w..w...oYo...w..w../..w..w..ooYoo..w..w../.ooo.ooooYYYoooo.ooo./..oYYoooYYWYYoooYYo../...oYYYYYYYYYYYYYo.../....b.oooYYYooo.b..../....B..b.oYo.b..B..../....b..B.oYo.B..b..../.......b.bBb.b......./..........B........../..........b..........';
s1('ballroom',g=>{// back wall with tall windows between white and gold pillars
 for(let y=-8;y<40;y++)for(let x=-40;x<96;x++){const a=((x%8)+8)%8,b=((y+8)%8);g.set(x,y,(a===3&&b===3)||(a===7&&b===7)?'#ffdbe2':'#ffeae6')}
 const win=x=>{g.lay(g.poly(g.mask(),[[x-7,37],[x-7,7],[x-5,2.6],[x,.4],[x+5,2.6],[x+7,7],[x+7,37]]),'#d99a3c','#a99af0',1.2);for(let y=2;y<36;y++)for(let i=-6;i<6;i++)if(g.get(x+i,y)==='#a99af0')g.set(x+i,y,y<10?'#8f80e2':y<18?'#a893ea':y<26?'#c9aaf0':'#edc2ea');for(let k=0;k<7;k++)g.set(x-5+hxx(x+k)*10,4+hxx(x+k+40)*18,k%2?W:'#ffe9b0');g.rect(x-.5,2,1,34,'#ffe8b0');for(const y of [12,22])g.rect(x-6,y,12,1,'#ffe8b0');g.rect(x-8,36,16,2,'#fff8ee');g.rect(x-8,38,16,1,'#d99a3c');
  for(const s of [-1,1])for(let y=2;y<38;y++){const w=y<24?5.4-3.6*sin(min(1,(y-2)/22)*PI/2):1.8+(y-24)*.12;for(let d=0;d<w;d++)g.set(x+s*(7-d)-(s>0?1:0),y,d>w-1?'#c9487f':(d+floor(y/9))%3?'#ff86b0':'#ffb3cd');if(y===24)g.rect(x+s*6-1,y,3,1,'#ffd257')}};for(const x of [-9,77,-30,98])win(x);
 const pil=x=>{g.rect(x-3,-8,6,48,'#fff8ee');g.rect(x+1,-8,2,48,'#f3d9d2');g.rect(x-3,-8,1,48,W);g.rect(x-1,-2,1,38,'#f7e3da');for(const y of [-1,36]){g.rect(x-4,y,8,3,'#ffd873');g.rect(x-4,y,8,1,'#fff3c0');g.rect(x-4,y+2,8,1,'#d99a3c')}g.rect(x-4,38,8,3,'#fff8ee')};for(const x of [2,66,-19.5,88])pil(x);
 // what waits behind the doors: a rose garden in the light of a big moon
 for(let y=-8;y<41;y++)for(let x=5;x<63;x++)g.set(x,y,y<2?'#a78ff0':y<10?'#c4a2f4':y<18?'#e3b8f2':y<26?'#ffcfe4':y<33?'#ffe6d6':'#fff3d0');s1L(g,34,14,22,'#fffbe6',.55,4);s1D(g,34,13,9,9,'#fff8dc');for(let k=0;k<16;k++)star4(g,8+hxx(k+3)*52,-6+hxx(k+20)*24,'#fff3c8',k%4?0:1);
 for(const [x,h,w] of [[12,12,4],[16,17,5],[21,10,4],[47,11,4],[52,16,5],[57,10,4]]){g.rect(x,34-h,w,h,'#d8b0ee');g.lay(g.poly(g.mask(),[[x-1,34-h],[x+w/2,27-h],[x+w+1,34-h]]),0,'#b48ae0',0);g.rect(x+1,37-h,1,2,'#ffe9a0')}
 for(let x=4;x<64;x+=4)s1F(g,[[x,36+sin(x)*1,3.4]],['#4f9f78','#66b98a','#8ad3a0','#bdecb8']);for(let x=5;x<64;x+=5)s1Ro(g,x+sin(x)*1.4,35+cos(x*2),1,(x/5|0)%3);g.rect(5,39,58,2,'#ffe9c8');
},(g,t,i,r)=>{const open=cl(.2+r*1.1),TX=s1Door();
 // the leaves turn on their hinges, away from us
 const w=round(27*cos(open*1.36)+.4);for(const s of [-1,1])for(let k=0;k<w;k++){const u=k/w,z=1-.2*u*sin(open*1.36),X=s<0?6+k:61-k,T=min(26,floor(u*27));for(let y=-6;y<41;y++){const v=(y-20)/z+20;if(v<-9||v>40.4)continue;const c=TX.c[min(49,max(0,floor(v+9)))*27+T];if(c)g.set(X,y,open>.3?mix(c,'#c9762e',min(.3,open*.3)*u):c)}}
 // frame of the doorway
 for(let y=-8;y<41;y++)for(const [x,c] of [[4,'#fff3c0'],[5,'#d99a3c'],[62,'#ffd873'],[63,'#d99a3c']])g.set(x,y,c);
 // floor: squares in rose and cream, and the light that falls through the gap
 const gap=27.5-w;for(let y=40;y<64;y++){const v=y-22,j=floor(46/(y-30.5)*1.9+.35);for(let x=-40;x<96;x++){const u=(x+.5-34)/v*2.1+100.5,k=(floor(u)+j)&1;let c=y<41?'#d99a3c':k?'#ffc9da':'#fff6ee';if(y>40){const e=abs(x+.5-34)-gap*(.7+(y-40)*.05);if(e<0)c=mix(c,'#fff3b0',r>.2?.62:.5);else if(e<3&&(x+y)&1)c=mix(c,'#fff3b0',.4);if(y===41)c=mix(c,'#e9a8bc',.4)}g.set(x,y,c)}}
 if(open>.3)for(let y=-6;y<40;y++)for(let x=6;x<62;x++){const a=Math.atan2(y-16,x+.5-34)/tau*18+t*.05;if((fr(a)<.36)&&abs(x+.5-34)>12){const e=g.get(x,y);if(e&&abs(x+.5-34)<gap+4)g.set(x,y,mix(e,'#fffbe0',.25))}}
 // couples waltz in a ring around the room
 const turn=t*.16+(i>=0?sin(min(1,i/20)*PI/2)**2*tau*2:r*3.6),P=[];for(let n=0;n<6;n++){const a=n/6*tau+t*.0055+.12,d=sin(a);P.push([34+cos(a)*(46+d*3),47.4+d*5.2,turn*(n&1?1:-1)+n*1.3,n%3])}
 P.sort((a,b)=>a[1]-b[1]);for(const [x,y,a,n] of P){for(let k=-8;k<9;k++)for(let j=-1;j<2;j++){const e=g.get(x+k,y+j-.4);if(e&&(k/8.4)**2+(j/1.8)**2<1)g.set(x+k,y+j-.4,mix(e,'#a85a9a',.34))}s1Duo(g,x,y+(floor(a*2)&1?-.6:0),a,n)}
 // chandeliers sway a little, and sparkle
 for(const x of [13,55]){const o=sin(t*.05+x)*(.6+r*2.4);s1L(g,x+o,4,17,'#fff3c0',.4+r*.2,3,13);for(let y=-8;y<-1;y++)g.set(x+o*(y+8)/8,y,'#c98a2b');s1R(g,x-10.5+o,-3,S1CH,{o:'#c98a2b',Y:'#ffd257',W,w:'#fffaf0',b:'#a9d0ff',B:W});for(const a of [-8,-5,5,8]){const f=(t+a+20)%5<3?0:-1;g.set(x+a+o,0+f,'#ffb52e');g.set(x+a+o,0,'#fff6cf')}for(let k=0;k<(r>.2?6:3);k++){const h=hxx(floor(t/4)*3+k*7+x);star4(g,x+o-9+h*19,-1+hxx(floor(t/4)+k*5+x)*13,'#fff6d0',h>.6&&r>.2?2:1)}}
 // rose petals and gold dust in the air
 for(let n=0;n<16;n++){const u=fr(t*(.008+hxx(n)*.004)+hxx(n+30)),x=-40+hxx(n+60)*136+sin(t*.1+n)*3;n%3?petal(g,x,-9+u*68,n+(t>>3)):star4(g,x,-9+u*60,'#ffe08a',(t+n)%6<3?1:0)}
},0,{crest:'#ffd257',sh:'#c9487f'});
// starcarousel: a carousel as big as a house turns among the stars, and faster with every move
const S1H1='...............ff...../..............ffF...../..............Mof...../.............MowoM..../...........MMmowwwo.../..........MMmowwwwwo../..........MmmowwwKwwo./.........MMmowwwwKwwwo/.........MmmowwwwgwwwO/.........MmmowwpwgwwPo/.MM......Mmowwwwwwooo./MMmo.ooooddowwwwwo..../MmmoowwddDDdowwwwo..../.MmowwwdDDDDdwwwwo..../.MmowwwdDDDDdwwwso..../..mowwwwdggdwwwwso..../...owwwwwggwwwwsso..../..oowwwwwwwwwsssowoo../.owwwoosssssssoowwwwo./.owwo..ooooooo..ooowwo/owwo..............owho/owso...............hh./.hh...................',
 S1H2='........Mo.../......MMwwo../.....MmowKwo./.....Mmwwwwwo/M....mowwoo../MMoodddwwo.../.MowdDdwwo.../.mowwdwwwo.../..owwwwwsoo../.owooossowwo./.owo......ho./..h..........',
 S1HC=[['#ff8fbc','#ffc9de','#a98be8','#d9c6ff'],['#a98be8','#d3bcff','#ffc02e','#ffe39a'],['#6fb8f0','#b9e0ff','#ff7fab','#ffc4d9'],['#ffb84a','#ffe39a','#58c8a4','#b8f0dc']];
s1('starcarousel',g=>{// a pastel galaxy
 const C=['#fff0f6','#ffdcec','#f7c4ea','#dcb0f2','#bca0f2','#a196ee','#8d8ee8'],B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let y=-8;y<64;y++)for(let x=-40;x<96;x++){const a=x+.5-34,b=(y+.5-24)*1.35,d=Math.hypot(a,b),w=Math.atan2(b,a),v=d*.082+1.05*sin(w*2+d*.075)+.35*sin(w*3-d*.12),q=v+(B[(x&3)+(y&3)*4]/16-.5)*.42;g.set(x,y,C[max(0,min(6,floor(q)))])}
 const R=rng(9);for(let n=0;n<150;n++){const x=-40+R()*136,y=-8+R()*72;g.set(x,y,n%4?W:n%8?'#fff0b8':'#ffd3ea')}for(let n=0;n<14;n++)star4(g,-38+R()*132,-6+R()*66,['#fff3c8','#ffe3f2','#dff0ff'][n%3],n%3?1:2);
 s1B(g,-27,13,5.4,5.4,['#d9708f','#ff9fbc','#ffc0d2','#ffe6ea']);for(let a=0;a<tau;a+=.05){const x=-27+cos(a)*9.6,y=13+sin(a)*2.4+cos(a)*2;if(sin(a)>-.15||abs(cos(a))>.6)g.set(x,y,'#fff0c0')}s1B(g,86,20,3.6,3.6,['#5fb0a0','#86d6c0','#b0ecd8','#e0fbf2']);
},(g,t,i,r)=>{const X=34,far=i>=0?sin(cl((i-3)/17)*PI/2)**2:0,ph=t*.021+far*PI+(i>=0?0:r*1.3),fast=max(r,i>=8?1:0);
 // stars stream past
 for(let n=0;n<30;n++){const z=.4+hxx(n)*.9,x=100-fr(hxx(n+7)+t*.0042*z+far*(n%2+1))*148,y=-7+hxx(n+19)*70,L=1+fast*14*z,c=['#fff6d0',W,'#ffd3ea','#d9f0ff'][n%4];for(let d=0;d<L;d++)g.set(x+d,y-d*.16,d<L*.4?c:mix(g.get(x+d,y-d*.16)||W,c,.5));if(z>.8)star4(g,x,y,c,1)}
 // clouds that carry it
 for(let n=0;n<9;n++){const x=-44+n*17+sin(t*.03+n)*2;s1C(g,x,60+(n&1)*3,3.6+(n%3)*.8,[n&1?'#fff3f9':'#f6efff',n&1?'#ffd9ec':'#e3d3ff',n&1?'#f7b0d4':'#bfa3f2'])}
 // the floor turns
 const FY=46,FX=59,FR=6;for(let y=FY-FR;y<=FY+FR+6;y++)for(let x=-26;x<=94;x++){const a=(x+.5-X)/FX,b=(y+.5-FY)/FR,d=a*a+b*b;if(d<=1){const w=(Math.atan2(b,a)+ph)/(PI/12),e=Math.sqrt(d);g.set(x,y,e>.965?'#ffd257':e>.93?'#fff3c0':(floor(w+400)&1)?'#ffdce9':'#fff3ea')}else if(b>0&&abs(a)<1){const k=y+.5-FY-FR*Math.sqrt(1-a*a);if(k>=0&&k<5.4){const w=(Math.acos(a)+ph)/(PI/24),f=fr(w+400),p=floor(w+400)&1;g.set(x,y,k<1?'#ffd257':k>4.4?'#e0982a':k>1.6&&k<3.6&&f>.3&&f<.7?p?W:'#ff5c93':p?'#ff8fb8':'#fff3f8')}}}
 // horses on their poles, the far side first
 const H=[];for(let k=0;k<8;k++){const a=k*PI/4-ph+.42,d=sin(a);H.push([X+cos(a)*47,d,k%4,sin(a*2+k*PI*.5+t*.02)])}H.sort((p,q)=>p[1]-q[1]);
 const pole=(x,y,y1,w)=>{for(let j=y;j<y1;j++)for(let q=0;q<w;q++)g.set(x+q,j,((j+q*2+floor(t/3))%5+5)%5<2?'#fff3c0':q===w-1&&w>1?'#d9922e':'#ffc94d')},col=()=>{for(let y=6;y<43;y++)for(let x=X-9;x<X+9;x++){const a=(x+.5-X)/9,w=(Math.acos(a)+ph)/(PI/6),f=fr(w+40);g.set(x,y,abs(a)>.88?'#e0982a':f<.14?'#ffd257':f<.24?'#fff3c0':(floor(w+40)&1)?'#ffd3e6':'#e6d6ff')}};
 let c=0;for(const [x,d,k,b] of H){if(!c&&d>=0){col();c=1}const [m,M,s,S]=S1HC[k],y=FY+d*4-(d<0?1:3)-1.6+b*(1.6+fast*1.2);if(d<0){pole(round(x),2,FY+d*4.6,1);s1R(g,x-6.5,y-11,S1H2,{o:'#c79fdc',w:'#fdf3fb',s:'#ead6ee',m:M,M:m,d:s,D:S,K:'#6a4a7a',h:'#f2b43c'},true)}
  else{pole(round(x)-1,4,FY+d*4.4,2);if(fast>.35)for(let n=0;n<3;n++)for(let e=0;e<5+fast*9;e++)g.set(x-12-e,y-13+n*4,mix(g.get(x-12-e,y-13+n*4)||W,n&1?'#ffe08a':W,.6));s1R(g,x-10,y-21,S1H1,{o:'#b878b2',O:'#b878b2',w:W,s:'#f0d9ec',M:m,m:M,d:s,D:S,g:'#ffc02e',K,p:'#ffb3cd',P:'#ff9cc4',h:'#f2b43c',f:s,F:S})}}
 // the roof: stripes that turn, a scalloped edge and bulbs
 const RY=1,RX=60,RR=6;for(let x=-28;x<=96;x++){const a=(x+.5-X)/RX;if(abs(a)>=1)continue;const e=RY+RR*Math.sqrt(1-a*a),th=Math.acos(a);for(let y=-8;y<e;y++){const s=(y+18)/(e+18),q=(x+.5-X)/(RX*s);if(abs(q)>=1)continue;const w=(Math.acos(q)+ph)/(PI/12),p=floor(w+400)&1,f=fr(w+400);g.set(x,y,f<.05?'#e0709f':p?(q<-.55?'#ffa9c8':q>.6?'#ee6a9c':'#ff8fb8'):(q>.6?'#f3d6e0':'#fff6f0'))}
  const w=(th+ph)/(PI/18)+400,f=fr(w),p=floor(w)%3,h=5.4+sin(f*PI)*2.2;for(let j=0;j<h;j++){g.set(x,e+j,j<1?'#fff3c0':j<2?'#ffc94d':j>h-1.1?'#e0982a':['#ff7fab','#fff3f8','#c9acff'][p])}}
 for(let k=0;k<40;k++){const th=fr(k/40+0)*tau-ph%(tau/40)*1,s=sin(th);if(s<.02)continue;const x=X+cos(th)*(RX-.6),y=RY+RR*s+2.4,on=(k+(t>>1))%2||fast>.4;if(on)for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]]){const e=g.get(x+a,y+b);if(e)g.set(x+a,y+b,mix(e,'#fff0a0',.7))}g.set(x,y,on?W:'#ffd98a')}
 for(let n=0;n<(fast>.3?14:7);n++){const h=floor(t/4)*5+n*3;star4(g,-30+hxx(h)*124,-6+hxx(h+9)*50,'#fff6cf',hxx(h+2)>.7?2:1)}
},0,{crest:'#ffc94d',sh:'#c9487f'});

// ---- scenes 2: twenty-two places behind Berry. What stands still is drawn once, in painter's order, on a sheet as big as the stage and kept; near layers go in first.
const S2C=new Map(),S2Q=new Map(),s2lay=(s,id,draw,dx=0)=>{let L=S2C.get(id);if(!L){const g=new G(136,72,40+dx,8);draw(g);L=[];for(let n=0;n<g.c.length;n++)if(g.c[n])L.push(n,g.c[n]);if(S2C.size>18)S2C.delete(S2C.keys().next().value);S2C.set(id,L)}
 const b=s.b;for(let i=0;i<L.length;i+=2){const n=L[i],r=b[n/136|0],x=n%136,k=r[x];if(!k)r[x]=L[i+1];else if(k==='shadow')r[x]=mix(L[i+1],'#b03a72',.26)}};
// a small picture around its own middle, also kept; s2at puts it on the stage (behind what is there), fl turns it around
const s2pic=(id,w,h,draw)=>{let L=S2Q.get(id);if(!L){const a=w>>1,b=h>>1,g=new G(w,h,a,b);draw(g);L=[];for(let n=0;n<g.c.length;n++)if(g.c[n])L.push(n%w-a,(n/w|0)-b,g.c[n]);S2Q.set(id,L)}return L};
const s2at=(s,L,x,y,fl)=>{x=round(x);y=round(y);for(let i=0;i<L.length;i+=3)s.back(x+(fl?-1-L[i]:L[i]),y+L[i+1],L[i+2])};
// shapes: polygon and ellipse with an outline, line, box with a light edge, and a solid in four tones [outline, shade, body, light] lit from the top left
const s2P=(g,P,e,k,r=1.1)=>{const m=g.poly(g.mask(),P);g.lay(m,e,k,r);return m},s2D=(g,x,y,a,b,e,k,r=1.1)=>{const m=g.disc(g.mask(),x,y,a,b);g.lay(m,e,k,r);return m};
const s2L=(g,x0,y0,x1,y1,k,w=1,h=w)=>{const n=max(1,Math.ceil(max(abs(x1-x0),abs(y1-y0))));for(let i=0;i<=n;i++)g.rect(lerp(x0,x1,i/n),lerp(y0,y1,i/n),w,h,k)};
const s2B=(g,x,y,w,h,[e,d,k,l],r=1)=>{g.rect(x+r,y,w-2*r,h,e);g.rect(x,y+r,w,h-2*r,e);if(r>1){g.rect(x+1,y+1,w-2,h-2,e)}g.rect(x+1,y+1,w-2,h-2,k);if(r>1)for(const [a,b] of [[1,1],[w-2,1],[1,h-2],[w-2,h-2]])g.set(x+a,y+b,e);if(l){g.rect(x+1+(r>1),y+1,w-2-2*(r>1),1,l);g.rect(x+1,y+1+(r>1),1,h-2-2*(r>1),l)}if(d){g.rect(x+1+(r>1),y+h-2,w-2-2*(r>1),1,d);g.rect(x+w-2,y+1+(r>1),1,h-2-2*(r>1),d)}};
const s2V=(g,m,[e,d,k,l],w=1,v=w)=>{const D=g.dist(m),b=m.b,Q=g.w,at=(x,y)=>x>=0&&y>=0&&x<g.w&&y<g.h&&m[y*Q+x];for(let y=b[1];y<=b[3];y++)for(let x=b[0];x<=b[2];x++){const n=y*Q+x;if(m[n])g.c[n]=D[n]<=1.1?e:!at(x-w-1,y-w-1)||!at(x,y-w-1)?l:!at(x+v+1,y+v+1)||!at(x,y+v+1)?d:k}};
// only the rim of a shape (neon, rings), a shape cut out of another
const s2R=(g,m,k,r=1.1)=>{const D=g.dist(m);for(let n=0;n<m.length;n++)if(m[n]&&D[n]<=r)g.c[n]=k},s2X=(m,q)=>{for(let n=0;n<m.length;n++)if(q[n])m[n]=0;return m},s2I=(m,q)=>{for(let n=0;n<m.length;n++)if(!q[n])m[n]=0;return m};
// clouds, bushes and tree tops from balls [x, y, r]: outline, shade, body, light
const s2C=(g,L,[e,d,k,l],q=.8)=>{const m=g.mask();for(const [x,y,r] of L)g.disc(m,x,y,r,r*q+.2);g.lay(m,e,d,1.1);for(const [x,y,r] of L)g.fill(s2I(g.disc(g.mask(),x-r*.08,y-r*.2,r*.86,r*q*.8),m),k);if(l)for(const [x,y,r] of L)g.fill(s2I(g.disc(g.mask(),x-r*.26,y-r*q*.44,r*.5,r*q*.3),m),l);const D=g.dist(m);for(let n=0;n<m.length;n++)if(m[n]&&D[n]<=1.1)g.c[n]=e;return m};
// a heart of any size
const s2H=(g,x,y,r,m=g.mask())=>{const P=[];for(let a=0;a<tau;a+=.16)P.push([x+r*Math.pow(sin(a),3),y-r*(.82*cos(a)-.32*cos(2*a)-.12*cos(3*a)-.05*cos(4*a))]);return g.poly(m,P)};
// sky in flat bands with a little dither where they meet
const S2B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],s2sky=(x,y,C,y0,y1,k=.62)=>{const v=cl((y-y0)/(y1-y0))*(C.length-1),i=min(C.length-2,floor(v)),f=(v-i-.5)/k+.5;return C[i+(f>(S2B[(y&3)*4+(x&3)]+.5)/16?1:0)]};
const s2all=(g,f)=>{for(let y=-8;y<64;y++)for(let x=-40;x<96;x++){const k=f(x,y);if(k)g.set(x,y,k)}},s2m=(a,b)=>((a%b)+b)%b,s2e=v=>{v=cl(v);return v*v*(3-2*v)};
// a cheap hash for ripples and stars, ripples that sway, a round boulder, falling water
const s2n=(a,b)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const s2rip=(x,y,t,w=5,p=.17)=>s2n(floor((x+round(sin(t*.07+y*1.3)*2.4)+(y&1?3:0))/w),y)<p;
const s2rk=(g,x,y,w,h,C=['#a877b8','#c795cf','#dcb3df','#f6e0f3'],z=2)=>s2V(g,g.poly(g.mask(),[[x,y+h],[x-.4,y+h*.4],[x+w*.14,y+h*.12],[x+w*.42,y],[x+w*.72,y+h*.04],[x+w*.94,y+h*.24],[x+w+.4,y+h*.6],[x+w,y+h]]),C,z,z);
const s2fall=(s,x,y0,y1,w,t,C=['#a9e6f2','#d6f7fb',W])=>{for(let i=0;i<w;i++)for(let y=y0;y<y1;y++){const v=s2m(y-floor(t*1.6)+((i*7)%5)*3,11);s.back(x+i,y,i===0||i===w-1?C[0]:v<2?C[2]:v<6?C[1]:C[0])}};
// a bank of clouds that repeats every P pixels: balls [x, y, r] with x from 0 to P; off is how far it has drifted
const s2bank=(s,id,P,y,off,L,C,fill)=>{let B=S2Q.get(id);if(!B){const g=new G(P*3,48,P,24),R=[];for(const k of [-1,0,1])for(const [a,b,c] of L)R.push([a+k*P,b,c]);s2C(g,R,C,.86);B=[];for(let n=0;n<g.c.length;n++){const X=n%(P*3)-P;if(g.c[n]&&X>=0&&X<P)B.push(X,(n/(P*3)|0)-24,g.c[n])}S2Q.set(id,B)}
 y=round(y);off=floor(off);for(let i=0;i<B.length;i+=3)for(let X=s2m(B[i]-off+40,P)-40;X<96;X+=P)s.back(X,y+B[i+1],B[i+2]);if(fill)s.rect(-40,y+4,136,64-y,fill,1)};
// a bubble (n 0 to 2) and a small fish that flicks its tail (it looks left, fl turns it)
const s2bub=(s,x,y,n)=>spr(s,x,y,['ww/ww','.ww./w..w/w..w/.ww.','..www../.w...w./wW....w/w.....w/w.....w/.w...w./..www..'][n],{w:'#dff8ff',W},1),s2fish=(s,x,y,k,e,f,fl)=>spr(s,x,y,f?'.kkk.e/kKkkee/.kkk.e':'.kkk../kKkkee/.kkk..',{k,e,K},1,fl);
// light that falls on what is drawn already
const s2glow=(g,m,k,a)=>{for(let n=0;n<m.length;n++)if(m[n]&&g.c[n])g.c[n]=mix(g.c[n],k,a)};
// steam and light you can see through: s2free remembers what is empty before a scene begins, s2veil tints those pixels at the end. V: list of [discs or functions, colour, strength]
const s2free=s=>s.b.map(r=>r.map(k=>!k||k==='shadow')),s2disc=(M,x,y,a,b=a)=>{for(let j=max(-8,floor(y-b));j<=y+b&&j<64;j++)for(let i=max(-40,floor(x-a));i<=x+a&&i<96;i++)if(((i+.5-x)/a)**2+((j+.5-y)/b)**2<=1)M[(j+8)*136+i+40]=1},s2veil=(s,F,M,c,a)=>{const T=new Map();for(let n=0;n<M.length;n++)if(M[n]){const y=n/136|0,x=n%136;if(F[y][x]){const k=s.b[y][x];if(k&&k!=='shadow'){let v=T.get(k);if(!v)T.set(k,v=mix(k,c,a));s.b[y][x]=v}}}};
// colours that come back: gold, leaves, rose, wood, lilac; a scallop, a starfish, balls for a cloud bank
const S2GO=['#c98a2b','#f2b93a','#ffd873','#fff3b8'],S2LF=['#3a9a68','#5fc588','#8fe0a0','#c9f7c4'],S2RP=['#c9487f','#f0649a','#ff8fb8','#ffc4d9'],S2WO=['#a8683c','#cf8f5c','#e8b98a','#ffe3c2'],S2LI=['#8a68d4','#b48cf5','#cdb0ff','#efe4ff'];
const s2scal=(g,x,y,C)=>{s2P(g,[[x-5,y-1],[x-3.4,y-4.6],[x,y-6],[x+3.4,y-4.6],[x+5,y-1],[x+1.6,y+2.6],[x-1.6,y+2.6]],C[0],C[1]);for(const a of [-3,0,3])s2L(g,x+a*.35-.5,y+1,x+a-.5,y-4+abs(a)*.4,C[2])};
const s2star=(g,x,y)=>spr(g,x,y,'....o..../...oao.../...olo.../oooalaooo/oaalllaao/.oaalaao./..oaaao../.oaaoaao./.oao.oao./..o...o..',{o:'#d9703f',a:'#ffa978',l:'#ffd9b0'});
const s2cl=(n,d,a,b)=>{const L=[];for(let j=0;j<n;j++){const z=[a,b,a*.78,b*.84,a*1.1,b*.7][j%6];L.push([j*d,9-z*.7+[0,1.4,-.6,1,.4,-1][j%6],z])}return L};
// two claw machines: the claw takes a plushie, lifts it, and loses it just before the door
const S2TOY={bear:['.oo...oo./olaoooaao/oaaaaaaao/.oaaaaao./oaKaaaKao/oabcccbao/oaacKcaao/.oaacaao./..ooooo..',{o:'#a8683c',a:'#e0a874',l:'#ffe3c2',c:'#ffe3c2',K,b:'#ff9cc4'}],
 bunny:['..oo.oo../.oao.oao./.opo.opo./.opo.opo./oaaaaaaao/oaKaaaKao/obaapaabo/oaaaaaaao/.ooooooo.',{o:'#e08fb0',a:'#fffafc',p:'#ff86b0',b:'#ffc4d9',K}],
 chick:['....oo.../..ooayo../.oayyyao./oayyyyyao/oyKyyyKyo/obyqqqybo/oyyyqyyyo/.oyyyyyo./..ooooo..',{o:'#d9922e',a:'#fff3b8',y:'#ffdb6b',q:'#ff9a4a',b:'#ffa9b8',K}],
 cat:['oo.....oo/olo...oao/oaaoooaao/oaaaaaaao/oaKaaaKao/obaapaabo/oaacacaao/.oaaaaao./..ooooo..',{o:'#9a78e0',a:'#d3bcff',l:'#efe4ff',c:'#8a68d4',p:'#ff6fa0',b:'#ffa9d0',K}],
 frog:['.oo...oo./oWKo.oKWo/oKKoooKKo/oaaaaaaao/obaaaaabo/oaoaaaoao/oaaoooaao/.oaaaaao./..ooooo..',{o:'#3f9a6f',a:'#a5e8b4',b:'#ffa9b8',W,K}]};
look('bg:claw',{fx(s,q,t){
 const toy=(g,k,x,y,b)=>spr(g,x-4,y-4,...S2TOY[k],b),P=S2RP,row=[-54,-14,43,83];
 s2lay(s,'claw1',g=>{for(const [n,x] of row.entries()){
   // in front: the first row of plushies, the case, the panel with the stick, the door
   [['bear','bunny','chick'],['chick','bear','bunny'],['bunny','cat','frog'],['cat','frog','bear']][n].forEach((k,i)=>toy(g,k,x+6+i*8+(i>1),25));
   for(const o of [0,26]){g.rect(x+o,9,3,21,P[0]);g.rect(x+o+1,9,1,21,o?P[1]:P[3])}
   for(let i=0;i<8;i++){g.rect(x+8-i*.5,10+i,2,1,W);if(i>1)g.set(x+11-i*.5,10+i,W)}
   s2B(g,x-1,-2,31,11,P,2);g.rect(x+3,1,23,6,P[0]);g.rect(x+4,2,21,4,'#fff6ea');for(const o of [8,20])hrt(g,x+o+.5,4.5,'#cdb0ff',0);g.rect(x+13,2,3,1,P[0]);hrt(g,x+14.5,3.5,'#ff5c93',1);
   g.rect(x-1,29,31,1,P[0]);g.rect(x-1,30,31,1,W);s2B(g,x-1,31,31,19,P,2);g.rect(x-1,31,31,1,P[0]);g.rect(x,32,29,4,'#ffd9e6');g.rect(x,36,29,1,P[0]);
   g.rect(x+6,31,1,4,'#9a78e0');s2D(g,x+6.5,31.4,2.4,2.4,'#c9285f','#ff5c93',.9);g.set(x+5,30,W);for(const [o,k,d] of [[12,'#ffd257','#d9922e'],[17,'#8fe0ac','#3fa57a'],[22,'#a5d8ff','#6fa8e8']]){g.rect(x+o,32,3,3,k);g.rect(x+o,34,3,1,d);g.set(x+o,32,W)}
   g.rect(x+3,38,11,9,P[0]);g.rect(x+4,39,9,7,'#8a3f7a');g.rect(x+4,39,9,4,'#c77fb8');g.rect(x+4,39,9,1,'#e3a9d6');g.rect(x+7,42,3,1,'#ffd257');hrt(g,x+21.5,42.5,'#ff5c93',2);g.rect(x,48,29,2,P[0])}});
 // the lights run around the sign
 for(const x of row)for(let i=0;i<9;i++)s.back(x+2+i*3,7,(i+(t>>2))%3?'#ffd257':W);
 [-14,43].forEach((x,n)=>{const p=(t+(n?16:56))%150,A=x+(n?17:22),B=x+(n?8:13),C=x+(n?15:21),gold=['#c98a2b','#ffd257','#fff3b8'],E=s2e;let cx=A,cy=12,sh=1,hold=0,drop=0;
  if(p<26)cx=lerp(A,B,E(p/26)),sh=0;else if(p<40)cx=B,cy=lerp(12,17,E((p-26)/14)),sh=0;else if(p<46)cx=B,cy=17;else if(p<62)cx=B,cy=lerp(17,12,E((p-46)/16)),hold=1;else if(p<96)cx=lerp(B,C,E((p-62)/34)),hold=1;else if(p<103)cx=C,sh=0,drop=p-95;else cx=lerp(C,A,E((p-103)/30)),sh=0;
  cx=round(cx);cy=round(cy);const k=n?'bear':'cat',wob=hold?round(sin(t*.7)*.6):0;
  s.rect(cx-2,10,5,1,gold[0],1);s.rect(cx-1,11,3,1,gold[1],1);for(let y=11;y<cy;y++)s.back(cx,y,'#9a78e0');
  spr(s,cx-4,cy,sh?'...oyo.../..oyhyo../.o.ooo.o./o.......o/o.......o/.o.....o.':'...oyo.../..oyhyo../oo.ooo.oo/o.......o/o.......o',{o:gold[0],y:gold[1],h:gold[2]},1);
  if(hold)toy(s,k,cx+wob,cy+7,1);else if(drop)toy(s,k,cx,min(23,cy+7+drop*drop*.35),1)});
 // a neon heart that breathes; the wall behind Berry stays calm
 const on=(t>>3)%4<3;s2lay(s,'claw2'+on,g=>{const N=(x,y,r,k,h)=>{g.fill(s2H(g,x,y,r+3.4),'#e6cbfb');g.fill(s2H(g,x,y,r+1.8),on?h:'#e6cbfb');s2R(g,s2H(g,x,y,r),k,r>6?2.2:1.1);if(r>6)s2R(g,s2H(g,x,y,r-1),on?W:'#ffe3f0',1)};
  s2all(g,(x,y)=>{if(y>=42){const z=y<45?[0,8]:y<50?[1,11]:y<57?[2,15]:[3,20],a=floor((x-28)/z[1]+40);return y===42?'#a98be8':(a+z[0])%2?'#f0e6ff':'#dccbfb'}if(y>=39)return y===39?'#f0e6ff':'#b79cf0';return s2m(x-24,16)<8?'#dac8ff':'#d5c0fd'});
  N(29,3.6,7.6,'#ff4f9a','#ffb3e2');for(const [x,y] of [[-24,8],[-31,22],[-20,30],[77,6],[79,25]])N(x,y,4.6,y%8?'#8f6cf0':'#ff4f9a',y%8?'#d3b3ff':'#ffb3e2');
  for(const x of row){g.rect(x+1,8,27,23,'#ffeef4');g.rect(x+3,9,23,2,'#ffb3d1');g.rect(x+3,11,23,2,'#fffafc');for(let y=15;y<29;y+=4)for(let i=0;i<6;i++)g.set(x+4+i*4+(y%8<4?2:0),y,'#ffcfe0');
   g.rect(x-1,50,31,2,'#b79cf0');g.rect(x+1,52,27,5,'#e6c4f3');g.rect(x+4,57,21,2,'#ead0f8')}
  row.forEach((x,n)=>[['chick','cat'],['bunny','frog'],['bear','bunny'],['bear','chick']][n].forEach((k,i)=>toy(g,k,x+10+i*9,20)))});
}});
// a train compartment: two plush seats, a hat box in the rack, and flower fields that go by
// the fields from far to near: [top row, height, speed, flower, light flower] and how each row is planted
const S2ROW=[[24,2,.5,'#ffd257','#fff3b8'],[26,3,.9,'#ff5c93','#ff9cc4'],[29,3,1.5,'#a987ee','#d9c6ff'],[32,8,2.2,'#ff7fab','#fffafc']],S2TIL=['aaaba/ggggg','abaaaba/aaaaaaa/ggggggg','aabaaabaa/aaaaaaaaa/ggggggggg','............./a.a....b.b.../aaa....bbb.../aaa....bbb.../.g.....G.g.../.gG.g...gG.g./.gg.g...gg.g./G.g..G..g..G.'].map(r=>r.split('/'));
look('bg:flowertrain',{fx(s,q,t){
 const P=['#b83d74','#e8679a','#ff94b8','#ffc9da'],WD=S2WO;
 s2lay(s,'train1',g=>{
  // curtains and window frames
  for(const k of [-1,1]){const m=g.poly(g.mask(),[[-5,11],[3.4,11],[3,16],[-.4,24],[1.4,31],[1.8,40],[-5,40]].map(([x,y])=>[k<0?x:56-x,y]));s2V(g,m,['#9a78e0','#b99bf2','#d3bcff','#efe4ff']);for(let y=12;y<23;y++)g.set(k<0?.4-(y-12)*.24:55+(y-12)*.24,y,'#b99bf2');g.rect(k<0?-4:56,23,4,2,'#ffd257');g.rect(k<0?-4:56,24,4,1,'#e0982a')}
  for(const [a,b] of [[-6,61],[-40,-25],[80,95]]){const m=g.poly(g.mask(),[[a-2,11],[a,9],[b,9],[b+2,11],[b+2,40],[b,42],[a,42],[a-2,40]]),q=g.poly(g.mask(),[[a+1,12.4],[a+2,11],[b-2,11],[b-1,12.4],[b-1,38.6],[b-2,40],[a+2,40],[a+1,38.6]]);g.lay(s2X(m,q),WD[0],WD[2],1);g.rect(a,10,b-a,1,WD[3])}
  // the rack with a hat box and suitcases
  g.rect(-40,6,136,1,'#ffd873');g.rect(-40,7,136,1,'#c98a2b');for(let x=-40;x<96;x+=3)g.set(x,8,'#e0b04a');
  s2B(g,18,-1,14,8,['#c9487f','#ffc4d9','#fff6fa',W]);for(let x=20;x<31;x+=4)g.rect(x,0,2,6,'#ff9cc4');s2B(g,17,-3,16,4,S2RP);for(const k of [-1,1])s2P(g,[[25,-2.6],[25+k*2,-6],[25+k*6,-6],[25+k*5.4,-2.6]],'#d9922e','#ffd257');g.rect(24,-4,2,2,'#fff3b8');
  s2B(g,35,-2,13,9,['#3f8f86','#63bfae','#8fe0cc','#cff5ea'],2);g.rect(37,-2,2,9,'#e0a874');g.rect(44,-2,2,9,'#e0a874');g.rect(39,-4,5,1,'#a8683c');
  s2B(g,-15,-2,14,9,S2LI,2);g.rect(-9,-2,2,9,'#ffd257');s2B(g,58,-3,15,10,S2GO,2);hrt(g,65.5,2,'#ff5c93',1);
  // seats, seen from the side, with a lace cloth on top
  for(const k of [-1,1]){const R=(x,y,w,h,c)=>g.rect(k<0?x:56-x-w,y,w,h,c),Q=(L,c)=>s2V(g,g.poly(g.mask(),L.map(([x,y])=>[k<0?x:56-x,y])),c,1,1);
   Q([[-22,12],[-20,7],[-13,7],[-10,12],[-7,42],[-22,42]],P);Q([[-22,7],[-20,5],[-12.6,5],[-9.8,8.4],[-9,17],[-22,17]],['#dba6c6','#f6dcea','#fffafc',W]);for(let i=0;i<5;i++)R(-20+i*3,17,1,1,'#dba6c6');for(const y of [22,28,34])R(-16+(y>25)+(y>31),y,2,2,P[0]),R(-16+(y>25)+(y>31),y,1,1,P[3]);
   Q([[-20,40],[6,40],[9,42],[9,46],[6,48],[-20,48]],P);R(-7,41,13,1,P[3]);R(-18,48,26,3,WD[0]);R(-18,48,25,2,WD[1]);R(-18,48,25,1,WD[3]);R(3,51,3,5,WD[0]);R(-14,51,3,5,WD[0])}
  // tulips for the way
  s2V(g,g.poly(g.mask(),[[-8,40.6],[-6,37],[1,33],[8,37],[3,40.6]]),['#9a78e0','#cdb0ff','#e6d9ff','#fbf6ff']);s2L(g,-3,36.6,0,39.4,'#ff5c93',2);for(const [x,y,o,k,l] of [[6,28,'#c98a2b','#ffd257','#fff3b8'],[0,26,'#c9386f','#ff6fa0','#ffc4d9'],[3,31.6,'#d98ab0','#fff6fa',W]])spr(g,x-3,y,'.o.o.o./olokoko/olkkkko/olkkkko/.okkko./..ooo../...g...',{o,k,l,g:'#3fa06a'})});
 // outside: rows of flowers near the track run faster than the hills
 const inW=(x,y,k)=>{if(y>10&&y<40&&((x>-6&&x<61)||x<-26||x>80))s.back(x,y,k)};
 for(const [o,y,r] of [[0,15,2.8],[58,14,3.6],[104,16,2.4]]){const x=94-s2m(o+t*.12,136);for(const [a,b,z] of [[-1.1,.2,.7],[0,-.3,1],[1.2,.2,.75]])for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++)if((i/(r*z))**2+(j/(r*z*.8))**2<=1)inW(floor(x+a*r+i),floor(y+b*r+j),W)}
 const HX=t*.3;for(const [o,k] of [[42,'#ff8fb8'],[93,'#b48cf5'],[150,'#ff9a6a']]){const x=95-s2m(o+HX,170);for(let j=0;j<4;j++)for(let i=-j-1;i<=j+1;i++)inW(floor(x+i),15+j,j===3||abs(i)===j+1?mix(k,'#b03a72',.35):k);for(let j=0;j<5;j++)for(let i=-3;i<=3;i++)inW(floor(x+i),19+j,abs(i)<2&&j>0&&j<3?'#ffd257':'#fff6ea')}
 for(const o of [5,20,31,54,67,80,84,120,130,164])for(let x=95-s2m(o+HX,170),j=-3;j<=4;j++)for(let i=-3;i<=3;i++)if(j>2){if(!i)inW(floor(x),18+j,'#a8683c')}else if(i*i+j*j*.8<9)inW(floor(x+i),18+j,i+j<-1?'#ffdce8':i+j>2?'#f58fb4':'#ffb0cd');
 for(let y=11;y<40;y++)for(let x=-40;x<96;x++){if(x>60&&x<81||x<-5&&x>-26)continue;let k;const r=S2ROW.findIndex(([a,h])=>y>=a&&y<a+h);
  if(r>=0){const [a,,v,c,l]=S2ROW[r],T=S2TIL[r][y-a],z=T[s2m(floor(x+t*v),T.length)];k=z==='a'?c:z==='b'?l:z==='g'?'#5fbf83':z==='G'?'#c2efbe':'#8fdca0'}
  else{const f=19+round(sin((x+t*.1)*.11)*1.6),m=21+round(sin((x+HX)*.16+1)*1);k=y>=m?'#a8e4aa':y>=f?'#c9d6f5':s2sky(x,y,['#a5d8ff','#c9e8ff','#e8f4ff','#fff6ea'],10,22)}s.back(x,y,k)}
 // the wall and the carpet
 s2lay(s,'train2',g=>{s2all(g,(x,y)=>{if(y>=47){const a=abs(s2m(x-28,14)-7),b=abs(y-54);return y===47?'#b86a86':a+b<3?'#ffd9e6':a+b<5?'#f2a9c4':'#e39ab6'}if(y>=42)return y===46?'#8a5030':s2m(x,10)===0?'#c98f66':y===43?'#ffe3c2':'#e0a874';return s2m(x,8)<1?'#ffe6d2':'#fff4e6'})});
}});
// the mermaid's lagoon: a waterfall between lilac rocks, and a tail that comes up and dives again
const s2tail=()=>s2pic('mtail',44,52,g=>{const P=['#c9386f','#f26aa5','#ff94c6','#ffcfe4'],F=['#8a68d4','#b48cf5','#d3bcff','#f6f0ff'];
  const m=g.mask();for(const [x,y,w] of curve([[-5,26,6],[-2.4,18,5.4],[1.4,10,4.4],[2.4,2,3.2],[1,-4,2.1],[-1,-7,1.6]],12))g.disc(m,x,y,w);s2V(g,m,P,1,2);
  // scales in rows, then a frill where the fins begin
  const O=g.c.slice();for(let j=0;j<9;j++)for(let i=-3;i<=4;i++){const x=i*5+(j%2?2.5:0),y=-3+j*3.4;for(const [a,b,k] of [[-1,0,P[1]],[0,1,P[1]],[1,0,P[1]]]){const n=(floor(y+b)+26)*44+floor(x+a)+22;if(O[n]===P[2]||O[n]===P[3])g.c[n]=k}}
  const R=(L,A=-.36)=>L.map(([x,y])=>[-1+x*cos(A)-y*sin(A),-6+x*sin(A)+y*cos(A)]);
  for(const k of [-1,1]){s2V(g,g.poly(g.mask(),R(blob([[0,2],[k*4,1.4],[k*9,2.4],[k*13,-1],[k*15.4,-7],[k*13.2,-10],[k*9.6,-7.2],[k*5.6,-6],[k*2,-4.4]],5))),F,1,2);for(const [a,b] of [[11.4,-4.4],[10.4,-.8]])for(let u=.22;u<1;u+=.08){const [[x,y]]=R([[k*(1+a*u),b*u*u]]);g.set(x,y,F[1])}}
  s2V(g,g.disc(g.mask(),-.8,-5.4,2.7,2),['#c98a2b','#ffc94d','#ffe08a',W])});
// one soft wave with a curl, foam and a few drops
const s2wave=()=>s2pic('wave',132,64,g=>{const m=g.poly(g.mask(),blob([[62,34],[60,27],[42,15],[26,2],[11,-11],[-3,-17],[-15,-14],[-22,-5],[-21,2],[-16.6,0],[-13,-6],[-5,-7.4],[1,-2],[2,7],[-4,18],[-20,28],[-22,34]],6)),D=g.dist(m),b=m.b;
  for(let y=b[1];y<=b[3];y++)for(let x=b[0];x<=b[2];x++){const n=y*132+x;if(!m[n])continue;const X=x-66,Y=y-32;let up=9;for(let k=1;k<7;k++)if(!m[n-k*132]){up=k;break}const c=Math.hypot(X+6,Y+2)+(X>4?(X-4)*.36:0);g.c[n]=D[n]<=1.1?'#3fb0bd':up<4&&Y<24?W:up<6&&Y<24?'#d9fbf3':floor(c/3.4)%2?'#6fd6d6':'#94e8df'}
  s2C(g,[[-20,-9,4],[-22,-3,3.6],[-21,3,3],[-15,-15,4],[-8,-18,3.6],[0,-18,3.2],[8,-14,2.8],[-16,-1,2]],['#8fdfe6','#d9fbf3',W],1);for(const [x,y] of [[-27,-8],[-26,4],[-20,-20],[-10,-24],[4,-22],[-29,-1]])g.rect(x,y,2,2,W);for(const [x,y] of [[-31,-14],[-3,-27],[14,-20]])hrt(g,x,y,'#ff8fbb',1)});
look('bg:lagoonbg',{fx(s,q,t,i){
 const hit=i>=9&&i<=21;
 // shells and a starfish on the rocks in front
 s2lay(s,'lag1',g=>{const S=['#c9a07a','#f0cfa0','#ffe6c4','#fff8ea'];s2V(g,g.poly(g.mask(),blob([[-44,72],[-44,50],[-26,46],[-12,46.4],[-1,49],[9,53],[17,60],[18,72]],5)),S,1,2);s2V(g,g.poly(g.mask(),blob([[34,72],[38,61],[48,53.4],[62,49],[78,46],[100,48],[100,72]],5)),S,1,2);
  s2scal(g,2,52,['#c9487f','#ff9cc4','#ffd9e8']);s2scal(g,52,54,['#8a68d4','#cdb0ff','#f0e6ff']);s2scal(g,-20,50,['#d98a3c','#ffcf8f','#fff0d0']);s2scal(g,72,51,['#c9487f','#ff9cc4','#ffd9e8']);
  s2star(g,-13,46);for(const [x,y] of [[60,54],[63,52],[66,54],[-16,57],[10,57],[45,59]]){g.rect(x,y,2,2,W);g.set(x,y+2,'#e0b88f')}});
 // the tail: up for a while, a wave, and down again
 const T=s2tail(),p=(t+12)%90,up=hit?1:p<64?s2e(p/9):1-s2e((p-64)/10),y0=45,wy=round((1-up)*46),sw=sin(t*.22);if(up>.02)for(let n=0;n<T.length;n+=3){const y=y0-23+T[n+1]+wy;if(y<y0)s.back(53+T[n]+round(sw*(T[n+1]-24)*-.04),y,T[n+2])}
 for(let k=0;k<2;k++){const r=4+((t*.5+k*5)%10);for(let a=0;a<tau;a+=.1){const y=y0+sin(a)*r*.28;if((k||up>.02)&&(y>=y0-1))s.back(49.5+cos(a)*r,y,k?'#d9fbf3':W)}}
 // a big soft wave rolls through on a cheer
 if(i>=11){const u=(i-10.6)/10.2,cx=round(98-(i-11)*14),cy=round(42-22*Math.sqrt(sin(PI*cl(u)))),V=s2wave();for(let n=0;n<V.length;n+=3)if(cy+V[n+1]<50)s.back(cx+V[n],cy+V[n+1],V[n+2])}
 // water runs down between the rocks
 for(let k=0;k<9;k++){const x=-5+k*1.6,r=1.5+.8*sin(t*.5+k*1.9);s.disc(x,37+(k%2),r,W,1);s.disc(60+k*1.1,35+(k%2),r*.8,W,1)}for(let k=0;k<9;k++){s.disc(-5+k*1.6,38.4+(k%2),1.7+.8*sin(t*.5+k*1.9),'#c4f3f3',1);s.disc(60+k*1.1,36.2+(k%2),1.6,'#c4f3f3',1)}s2fall(s,-3,2,38,9,t);s2fall(s,61,10,36,7,t);
 s2lay(s,'lag2',g=>{const G4=S2LF,RK=['#a066a0','#cb94c0','#e2b6d4','#fbe6f2'],R=(x,y,w,h,z)=>{s2rk(g,x,y,w,h,RK,z);if(w>10)for(const [a,b,l] of [[.3,.34,4],[.55,.56,5],[.24,.76,3]])g.rect(x+w*a,y+h*b,l,1,RK[1]),g.rect(x+w*a+1,y+h*b+1,l,1,RK[3])};
  for(const a of [[-44,-10,22,50],[-30,4,16,34],[-18,-9,16,48],[-24,22,13,17],[-9,18,8,22,1],[5,12,6,27,1]])R(...a);R(73,2,24,38);R(67,14,12,24);R(53,17,9,21,1);R(79,22,12,17);R(48,28,7,9,1);
  // green on top, vines and flowers
  s2C(g,[[-36,-7,6],[-26,1,5],[-20,-6,5],[-12,-7,6],[-5,-3,5],[1,0,4],[7,7,4.4],[10,11,2.6]],G4);s2C(g,[[50,19,3],[55,15,4],[60,9.6,4],[66,7.4,5],[73,3,5],[82,0,7],[92,1,6]],G4);
  for(const [x,y,l] of [[-13,-2,13],[-8,1,9],[-22,0,10],[9,14,9],[56,18,9],[70,9,12],[79,5,11]])for(let j=0;j<l;j++){g.set(x+sin(j*.6)*.8,y+j,j%3===2?'#c9f7c4':'#5fc588');if(j%4===3)g.set(x+1+sin(j*.6)*.8,y+j,'#8fe0a0')}
  for(const [x,y,k] of [[-12,-4,0],[-4,-1,1],[5,5,0],[9,10,2],[-22,-3,1],[56,13,0],[65,6,1],[73,2,0],[84,0,2],[-32,-3,2]])flo(g,x,y,['#ff7fab',W,'#ffd257'][k],k===2?'#ff8f5a':'#ffc94d')});
 for(const [x,y,r] of [[0,8,3.4],[70,4,4],[126,12,2.6]])puff(s,((x+t*.04+45)%150)-45,y,r);
 // sea to the horizon
 s.all((x,y)=>{if(y>=30){const w=y<35?3:y<44?5:7;return s2rip(x,y,t,w,.16)?y<38?'#d9fbf3':'#b5f2e8':y<33?'#a3e6ea':y<38?'#86dcdf':y<47?'#6fd2d6':'#5cc7cd'}
  const a=29-max(0,4-abs(x-38)*.32)-max(0,3-abs(x-28)*.4);if(y>=a&&y<30)return'#d9b8ea';return s2sky(x,y,['#ffbfd8','#ffcfdc','#ffe0dc','#fff0dc'],-4,30)});
},crest:'#8fe6e0'});
// the cat café: five cats, one of them asleep in the cake stand. A cheer wakes them all
const S2CAT={sit:'..k.........k../.klk.......klk./.kapk.....kpak./.kaaakkkkkaaak./kallaaaaaaaaaak/kalaaaaaaaaaaak/kaaaaaaaaaaaaak/kaaaaaaaaaaaaak/kbbaaacpcaaabbk/kaaaaacmcaaaaak/.kaaaaaaaaaaak./..kkaaaaaaakk../..kaaccccaaak../.kaacccccccaak./.kaacccccccaak./.kaaacccccaaak./.kaakacccakaak./..kkkkkkkkkkk..',
 loaf:'.k......k........../kak....kak........./kapkkkkpak..kkkkk../kaaaaaaaakkkaasaak./kallaaaaaakasaasaak/kaaaaaaaaakasaasaak/kbaacpcaabaaasaaaak/kaaaccmcaaaaaaaaaak/.kaaaaaaakaaccaaak./..kkkkkkkkkkkkkkk..',
 curl:'..k...k...kkkkk.../.kak.kak.kaaaaak../.kaakaakkaaasaaak./kaaaaaaakaassaaaak/kaeeaeeakaaaaaaaak/kbaappabkattttttak/.kaaaaakttttttttk./..kkkkkkkkkkkkkk..',
 peek:'.k.......k./kak.....kak/kapkkkkkpak/kaaaaaaaaak/kaaaaaaaaak/kaaaaaaaaak/kbaacpcaabk/.kkkkkkkkk.'},
 S2CP={lil:{k:'#8f78c4',a:'#cbbcec',l:'#e9e1fa',c:'#fffbff',p:'#ff7fab',b:'#ffb0cb',m:'#a86aa8',s:'#b09add'},gin:{k:'#b8672e',a:'#ffb871',l:'#ffd9a8',c:'#fff4e2',p:'#ff7f9f',b:'#ff9f8a',m:'#a8552a',s:'#ee9650'},whi:{k:'#cf8fae',a:'#fffafc',l:W,c:'#fff',p:'#ff8fb4',b:'#ffc4d9',m:'#cf6f98',s:'#ffd6a8'},cal:{k:'#a8683c',a:'#fff3e0',e:'#8a5030',p:'#ff8fb4',b:'#ffb9a8',t:'#ffc98a',s:'#e0a874',m:'#a8683c'},plu:{k:'#7350a8',a:'#a687d8',l:'#c9b2f0',c:'#e4d6fa',p:'#ff9cc4',b:'#e39ad2',m:'#7350a8',s:'#9172c6'}};
look('bg:catcafe',{fx(s,q,t,i){
 const up=i>=11,u=up?(i-11)/9:0,eye=(x,y,n,c,w=1)=>{const b=(t+n*17)%(46+n*5)<3;if(up){for(const [a,d] of [[-1,1],[0,0],[1,1]])s.back(x+a,y+d,K)}else if(b){s.back(x-1+(w<2),y+1,K);s.back(x+(w<2?1:0),y+1,K)}else{s.back(x,y,W);s.rect(x-(w>1?1:0),y,w,w>1?3:2,K,1)}},
  cat=(k,c,x,y,ey,n,fl)=>{const d=up?(i+n)%4<2?-2:-1:0,w=S2CAT[k].split('/')[0].length;for(const [a,b,z] of ey)eye(fl?x+w-1-a:x+a,y+b+d,n,c,z);spr(s,x,y+d,S2CAT[k],S2CP[c],1,fl)},
  tail=(P,c,w)=>{const C=S2CP[c],L=curve(P,7),E=[];for(const [x,y] of L){s.rect(x-w/2,y-w/2,w,w,C.a,1)}for(const [x,y] of L)s.rect(x-w/2-1,y-w/2-1,w+2,w+2,C.k,1)};
 if(up)for(const [x,y,n] of [[3,35,0],[25,2,1],[7,13,2],[54,31,3],[57,47,4]])for(let k=0;k<4;k++){const v=(i-11)/9*1.5-k*.24;if(v>0&&v<1)hrt(s,x+(k-1.5)*5+sin(v*6+n)*1.6,y-v*(15+k%2*4),['#ff5c93','#ff8fb8','#ffb3d1','#f0457f'][(k+n)%4],v<.75?1:0,1)}
 // the lilac one in front with its ball of wool
 cat('sit','lil',-5,36,[[4,6,2],[11,6,2]],0);{const f=sin(t*.16)*2.4+(t%50<8?sin(t*.9)*1.6:0);tail([[8,52],[12,52],[14.6,48+f*.3],[13.4+f*.5,44+f]],'lil',2)}
 s2lay(s,'cafe1',g=>{s2D(g,15,54,4.4,4.4,'#c9487f','#ff8fb8');for(const [a,b,c,d] of [[12,52,17,55],[12,55,16,57],[14,50,18,53]])s2L(g,a,b,c,d,'#ffc4d9');for(let x=0;x<14;x++)g.set(19+x*.9,57+sin(x*.7)*1,'#e0608f');
  // the table with the cake stand
  g.rect(62,50,3,13,'#a8683c');g.rect(63,50,1,13,'#e0a874');s2D(g,59.5,46.4,17.6,4.4,'#d98aae','#ffd9e6');for(let x=42;x<76;x+=4)s2D(g,x+1,49.6-abs(x-59)*.12,2.4,2,'#d98aae','#fff4f8');s2D(g,59.5,44.6,17.6,3.8,'#e8a9c4','#fffafc');
  g.rect(55,40,4,5,'#c98a2b');g.rect(56,40,1,5,'#fff3b8');s2D(g,57,45,5,1.4,'#c98a2b','#ffd873');s2D(g,57,40,11.4,2,'#c98a2b','#ffe08a');
  // the glass dome
  const D=k=>{const m=g.disc(g.mask(),57,31,k,k+1);g.poly(m,[[57-k,31],[57+k,31],[57+k,39],[57-k,39]]);return m};g.fill(s2X(D(10),D(9)),'#7fb8e6');for(let a=3.5;a<4.4;a+=.05)g.set(57+cos(a)*7.6,31+sin(a)*8.4,W);for(let y=32;y<37;y++)g.set(49,y,W);g.rect(63,29,1,6,'#d6efff');s2D(g,57,19.6,2.2,2,'#c98a2b','#ffe08a');
  // cocoa with a heart on it
  s2V(g,g.poly(g.mask(),[[43,39],[50,39],[49,44.8],[44,44.8]]),['#c9487f','#ff9cc4','#ffc4d9',W]);g.rect(44,39,5,1,'#a8683c')});
 // asleep between the cakes, and one that hides under the cloth
 if(up)for(const x of [51,55]){s.back(x,35,W);s.rect(x,35,1,2,K,1);s.rect(x-1,35,3,2,'#fff3e0',1)}cat('curl','cal',48,32,[],3);if(!up&&t%40<30)spr(s,48-(t%40)*.08,20-(t%40)*.16,'zzzz/..z./.z../zzzz',{z:'#8a68d4'},1);
 cat('peek','plu',50,47,[[3,4,1],[7,4,1]],4);
 // one on the long shelf, one on a cushion on the wall that lets its tail hang down
 cat('loaf','whi',18,-1,[[2,4,1],[6,4,1]],1);{const w=sin(t*.13)*2;tail([[-3.4,22],[-5.4,25],[-5.6+w*.4,29],[-4+w*.8,32],[-2+w,33]],'gin',2)}cat('loaf','gin',-6,13,[[2,4,1],[6,4,1]],2,1);
 s2lay(s,'cafe2',g=>{const M=['#dff6ea','#d2f1e1'];s2all(g,(x,y)=>{if(y>=43){const r=y<46?0:y<50?1:y<56?2:3;return y===43?'#c98f66':[46,50,56].includes(y)||s2m(x+r*13,26)===0?'#dda673':'#f2c796'}if(y>=33)return y===33?'#7cc4a4':y===34||y===41?W:y===42?'#a9dcc4':s2m(x-3,10)===0?'#a9dcc4':s2m(x-4,10)===0?W:'#e8faf1';return s2m(x,12)<6?M[0]:M[1]});
  s2D(g,34,49,30,6.6,'#e58fb0','#ffe3ee');s2D(g,34,49,27,5.2,'#ffb3cd','#ffc9da');
  // an arched window with blossom outside, a board with today's cake
  s2P(g,[[-30,40],[-30,20],[-27,15],[-22,13],[-17,15],[-14,20],[-14,40]],'#a8683c','#fff');const w=g.poly(g.mask(),[[-28,38],[-28,21],[-26,17],[-22,15],[-18,17],[-16,21],[-16,38]]);for(let n=0;n<w.length;n++)if(w[n])g.c[n]=(n/136|0)<28?'#c9e8ff':'#e9f6ff';for(const [x,y,r] of [[-27,21,3],[-24,18,2.4],[-18,33,3],[-17,29,2.4]]){const m=s2I(g.disc(g.mask(),x,y,r,r),w);g.fill(m,'#ffb3cd')}g.rect(-23,15,1,24,'#fff');g.rect(-28,27,13,1,'#fff');g.rect(-31,39,18,2,'#c98f66');
  s2B(g,74,14,17,17,['#a8683c','#5f9a86','#6fae98',''],1);hrt(g,82.5,20,'#ffc4d9',1);g.rect(78,25,9,1,W);g.rect(79,27,7,1,'#ffe9a6');
  // the cushion shelf and the long one
  g.rect(-8,24,20,2,'#a8683c');g.rect(-8,24,20,1,'#ffd9ae');s2V(g,g.disc(g.mask(),2,23,10.4,2),['#c9487f','#ff8fb8','#ffb3cd','#ffd9e6']);
  g.rect(-40,9,136,1,'#ffd9ae');g.rect(-40,10,136,1,'#e0a874');g.rect(-40,11,136,1,'#a8683c');for(const x of [-30,18,38,66,88]){g.rect(x,12,2,3,'#a8683c');g.rect(x,12,1,2,'#e0a874')}
  const pot=(x,k)=>{s2C(g,[[x-2.6,2.6,2.8],[x+2.6,2.8,2.8],[x,.6,3]],S2LF);s2V(g,g.poly(g.mask(),[[x-3,5],[x+3.4,5],[x+2.4,9],[x-2,9]]),k)},cup=(x,y,k)=>{s2B(g,x,y,6,4,k);g.rect(x+6,y+1,1,2,k[0])};
  pot(8,S2RP);pot(52,S2LI);pot(80,S2GO);for(const [x,l] of [[48,9],[55,13],[5,8],[83,10]])for(let j=0;j<l;j++){g.set(x+sin(j*.8)*.8,6+j,'#5fc588');if(j%3===1)g.rect(x+(j%2?1:-1),6+j,1,1,'#8fe0a0')}
  cup(39,5,['#c9487f','#ff9cc4','#ffd9e8',W]);cup(39,1,['#8a68d4','#cdb0ff','#efe4ff',W]);cup(-25,5,['#c98a2b','#ffd873','#fff3b8',W]);cup(-34,5,['#c9487f','#ff9cc4','#ffd9e8',W]);cup(68,5,['#c9487f','#ff9cc4','#ffd9e8',W]);cup(68,1,['#3a9a68','#8fe0ac','#c9f7e0',W]);cup(88,5,['#8a68d4','#cdb0ff','#efe4ff',W]);
  // light inside the dome
  g.fill(g.poly(g.disc(g.mask(),57,31,9,10),[[48,31],[66,31],[66,39],[48,39]]),'#f0fbff')});
},crest:'#ffb871'});
// the pearl grotto: light falls through a hole in the roof onto the water; the shells open one by one, and all at once on a cheer
const s2shell=(k,o)=>s2pic('shell'+k+o,36,32,g=>{const C=[['#c9487f','#ff7fae','#ffb0cd','#ffe3ee'],['#8a68d4','#a987ee','#cdb6ff','#f3ecff'],['#cf7a36','#ffa95e','#ffd09a','#fff3dc']][k],n=7,
  // half a shell, its hinge at (0, y): ribs in two tones and a wavy rim
  fan=(y,w,h,A,B,z=.09)=>{const at=(u,b)=>{const a=PI+.24+u*(PI-.48);return[cos(a)*w*b,y+sin(a)*h*b]},P=[[-2.4,y+1]];for(let i=0;i<=42;i++)P.push(at(i/42,1.02-z+z*abs(sin(i/42*PI*n))));P.push([2.4,y+1]);const m=g.poly(g.mask(),P);g.lay(m,C[0],A);const D=g.dist(m);for(let i=1;i<n;i+=2){const q=g.poly(g.mask(),[[0,y],at(i/n,1.1),at((i+1)/n,1.1)]);for(let z=0;z<q.length;z++)if(q[z]&&D[z]>1.1)g.c[z]=B}};
  if(o>1){fan(5,12.6,13.4,C[2],C[1],.16);g.fill(g.disc(g.mask(),0,0,5.4,5),C[3]);s2D(g,0,-.4,4.2,4.2,'#b98ad0','#fffafd');g.fill(s2X(g.disc(g.mask(),0,-.4,3.1,3.1),g.disc(g.mask(),-.9,-1.3,3,3)),'#ffcfe2');g.rect(-2,-3,2,2,W)}
  else if(o){fan(5,9.4,12.6,C[2],C[1]);g.fill(g.disc(g.mask(),0,-1.4,5,4),C[3]);s2D(g,0,-1.6,3.6,3.4,'#b98ad0','#fffafd');g.rect(-2,-4,1,2,W);fan(6.6,9,5.6,C[3],C[2])}
  else{fan(6,9.4,14,C[2],C[1]);g.set(-4,-4,W);g.set(-5,-3,W)}
  if(o>1){const m=g.mask();for(let x=-11;x<11;x++)for(let y=2+(floor((x+12)/2)%2);y<3+5.6*Math.sqrt(max(0,1-((x+.5)/11.4)**2));y++)m[(y+16)*36+x+18]=1;m.b=[0,0,35,31];s2V(g,m,C);for(const x of [-7,-3,1,5])g.rect(x,5,2,2,C[1])}else{g.rect(-3,6,6,2,C[0]);g.rect(-2,6,4,1,C[3])}});
look('bg:grotto',{fx(s,q,t,i){
 const hit=i>=12,SH=[[4,45,0,0],[53,47,1,1],[-1,26,2,2],[56,26,0,3],[-16,44,1,4],[71,45,2,5],[-19,22,0,6],[75,23,1,7]],pk=floor(t/22)%8;
 for(const [x,y,k,n] of SH){const o=hit?(i>12?2:1):n===(pk+2)%8||n===(pk+5)%8?1+(t%22>5&&t%22<17):0;
  if(o>1){const f=hit?i-12:(t%22)-5;for(let j=0;j<(hit?8:4);j++){const a=j/(hit?8:4)*tau+.4,d=6+f*(hit?1.5:.5);if(f<7)star4(s,x+cos(a)*d,y-3+sin(a)*d*.8,j%2?'#ffd257':'#ff9cc8',hit&&f<4?1:0,1)}}
  s2at(s,s2shell(k,o),x,y)}
 // on a cheer small pearls rise from every shell
 if(hit)for(const [x,y,k,n] of SH)for(let j=0;j<4;j++){const v=(i-12)*.11-j*.17+.06;if(v>0&&v<1){const X=x+(j-1.5)*4+sin(v*8+n)*2,Y=y-7-v*26;s.rect(X,Y,2,2,j%2?'#ffd9ea':W,1);s.back(X+2,Y+1,'#c99ada');s.back(X+1,Y+2,'#c99ada')}}
 const F=s2free(s);
 // glints that wander over the walls
 for(let k=0;k<26;k++){const [x,y]=[[-14,33],[-8,17],[-22,36],[3,38],[-5,11],[6,20],[52,37],[61,34],[63,18],[50,14],[70,36],[76,32],[58,9],[-12,6],[13,3],[45,4],[66,8],[-26,20],[80,18],[1,4],[-30,30],[88,30],[22,0],[37,-1],[-20,12],[74,14]][k],v=sin(t*.11+k*2.1);if(v>.1)s.rect(x+round(v*2),y,v>.7?4:2,1,k%3?'#d8fff6':'#f6efff',1)}
 // crystals: a light side and a deep side
 const cry=(g,x,y,L,C)=>{for(const [a,l,w] of L){const p=-sin(a)*w,r=cos(a)*w,E=[x+cos(a)*l,y+sin(a)*l],M=[x+cos(a)*l*.68,y+sin(a)*l*.68],n=p>0?-1:1,m=g.poly(g.mask(),[[x+p,y+r],[M[0]+p,M[1]+r],E,[M[0]-p,M[1]-r],[x-p,y-r]]),D=g.dist(m),h=g.poly(g.mask(),[[x,y],M,E,[M[0]+p*n,M[1]+r*n],[x+p*n,y+r*n]]);for(let z=0;z<m.length;z++)if(m[z])g.c[z]=D[z]<=1.1?C[0]:h[z]?C[2]:C[1];g.rect(M[0]+p*n*.4-.5,M[1]+r*n*.4-(E[1]>y?2:-1),1,2,W)}};
 s2lay(s,'grot1',g=>{const N=['#7058bd','#8f76d8','#ae98ec','#d6c7fb'],PC=['#c0397a','#ff6aa4','#ffa9cb'],AC=['#3f8fd0','#7cc3f4','#c4e8ff'];
  // vines around the hole, then roof, walls and boulders near by
  s2V(g,g.poly(g.mask(),blob([[-60,-20],[-60,40],[-26,38],[-22,28],[-25,18],[-14,13],[-9,7],[-2,8],[3,3],[10,5],[14,1],[13,-9],[20,-14],[48,-14],[53,-9],[51,0],[55,4],[60,3],[65,10],[72,13],[81,18],[78,30],[84,38],[110,40],[110,-20]],5)),N,1,2);
  for(const [x,y,l,w] of [[-17,12,9,2.6],[7,3,9,2.6],[72,12,9,2.6],[84,17,8,2.4],[-29,17,8,2.4]])s2V(g,g.poly(g.mask(),[[x-w,y-2],[x+w,y-2],[x+w*.5,y+l*.6],[x+.5,y+l],[x-.5,y+l],[x-w*.6,y+l*.5]]),N);
  for(const [x,y,l] of [[14,-3,11],[17,-6,8],[49,-4,13],[46,-7,9],[52,2,7]])for(let j=0;j<l;j++){g.set(x+sin(j*.7)*.8,y+j,'#3fa873');if(j%3===1)g.rect(x+(j%2?1:-1)+sin(j*.7)*.8,y+j,1,1,'#8fe0a0');if(j===l-1)flo(g,x,y+j,l%2?'#ff7fab':W)}
  cry(g,-6,7,[[2.3,9,2.6],[1.25,14,3.2]],PC);cry(g,60,4,[[.9,9,2.6],[1.85,13,3.2]],AC);for(const [x,y,l] of [[-20,4,5],[-14,8,4],[68,3,5],[74,8,4],[-1,1,4],[56,-1,4],[-30,12,6],[88,10,6]]){g.rect(x,y,l,1,N[3]);g.rect(x+2,y+2,l-1,1,N[1])}
  for(const a of [[-50,30,30,40],[-28,42,20,26],[-11,50,24,20],[9,57,12,14]])s2rk(g,...a,N,1);for(const a of [[79,32,30,40],[64,45,22,26],[44,52,22,20],[36,59,11,14]])s2rk(g,...a,N,1);
  cry(g,-22,46,[[-.9,10,2.6],[-1.8,15,3.2]],AC);cry(g,84,47,[[-2.2,10,2.6],[-1.3,15,3.2]],PC)});
 // ledges with shells, then the inner cave
 s2lay(s,'grot2',g=>{const M=['#9883da','#b4a3ec','#cfc2f8','#eee8ff'];for(const a of [[-30,28,20,18],[-10,31,19,9],[66,29,24,17],[47,31,19,9]])s2rk(g,...a,M,1)});
 const ph=[0,1,2,1][(t>>3)%4];s2lay(s,'grot3'+ph,g=>{const p=ph;s2all(g,(x,y)=>{if(y>=38)return;const f=(y+8)/44,b=(c,w)=>abs(x-(c-f*18))<w*(.6+f*.9);if(((x-32)/20)**2+((y+6)/12)**2<1)return y<1?'#a5d8ff':'#c9ecff';
   const w1=b(37,7+p*.6),w2=b(46+p,3),d=((x-28)/27)**2+((y-29)/21)**2,e=((x-28)/37)**2+((y-29)/30)**2;return d<1?w1?'#fdfff2':w2?'#effff4':'#d6faf2':e<1?w1?'#e9f4ff':w2?'#dce6ff':'#cbd8fb':w1?'#dbdffc':'#beb9f2'});
  for(const [x,y,r] of [[24,-2,3],[29,-3,3.6],[40,1,2.6]])s2D(g,x,y,r,r*.7,W,W)});
 // water with the light in it
 s.all((x,y)=>{const f=(y-38)/25,l=abs(x-(21-f*5)+(s2n(3,y)*4-2))<8+f*11,w=y<44?4:y<52?6:8;return s2rip(x,y,t,w,.2)?l?W:'#b9fbee':l?'#a9f5e6':y<41?'#8fe9e2':y<48?'#6fdcdc':'#56cdd4'});
 // pearls that show give light
 for(const z of [0,1]){const M=new Uint8Array(9792);for(const [x,y,k,n] of SH){const o=hit?1:(n===(pk+2)%8||n===(pk+5)%8)&&t%22>5&&t%22<17?.7:0;if(o)s2disc(M,x,y-1,(z?12:17)*o+(hit?(i&1):0))}s2veil(s,F,M,'#fffbea',z?.42:.3)}
},crest:'#8fe6e0'});
// tea on the roof at dusk: a round table above the city, fairy lights, and fireworks on a cheer
// one firework: k 0 a flower of light, 1 a heart
const s2fire=(s,x,y,n,C,k,R=14)=>{if(n<0||n>8)return;const r=4+R*(1-(1-n/8)**2.6),g=n*n*.05,ln=(a,l,k2)=>{const z=n<3?.2:n<6?.42:.66;for(let d=r*l*z;d<r*l;d+=.8)s.back(round(x+cos(a)*d),round(y+sin(a)*d+g*(d/r)),d>r*l-1.8?n<6?W:C[1]:k2)};
 if(n<2)s.disc(x,y,3-n,W,1);
 if(k){for(let j=0;j<40;j++){const a=j/40*tau,X=Math.pow(sin(a),3),Y=-(.82*cos(a)-.32*cos(2*a)-.12*cos(3*a)-.05*cos(4*a));for(const [q,c] of n<6?[[1,n<2?W:C[0]],[.84,C[0]],[.5,C[1]]]:[[1,C[j%2]]])if(n<6||j%2)s.back(round(x+r*q*X),round(y+r*q*Y+g),c)}return}
 for(let j=0;j<16;j++)ln(j/16*tau+.13,j%2?.66:1,C[0])};
look('bg:teaparty',{fx(s,q,t,i){
 // steam, then the table with pot, cups and the cake stand
 for(let j=0;j<7;j++){const u=fr(t*.03+j/7);if(u<.85)s.rect(-4+sin(u*7+j)*1.6-u*2,33-u*13,u<.4?2:1,1,'#fff4fa',1)}
 s2lay(s,'tea1',g=>{const P=['#c9487f','#ff8fb8','#ffc4d9','#fff0f6'],GO=S2GO;
  // chairs with a heart in their back, only seen when there is room
  for(const x of [-21,78]){const m=s2X(s2H(g,x,35,10),s2H(g,x,34.6,6.6));s2V(g,m,['#c9a0c9','#ecd6ec','#fffafc',W]);g.rect(x-7,43,15,3,'#c9a0c9');g.rect(x-7,43,14,2,'#ff9cc4');for(const o of [-6,6])g.rect(x+o,46,2,17,'#c9a0c9'),g.rect(x+o,46,1,17,'#fffafc')}
  // cloth: a round top and folds with a lace edge
  const c=s2D(g,29,54,37,11,'#d98ab4','#ffd3e4');g.rect(-8,54,74,12,'#ffd3e4');for(let x=-8;x<66;x+=6){g.rect(x,56,1,9,'#f2a9c8');g.rect(x+3,55,1,9,'#ffe6f0')}s2D(g,29,51.4,37,8.6,'#d98ab4','#ffe3ee');s2D(g,29,50.6,35.6,7.6,'#ffd3e4','#fffafc');for(let a=0;a<tau;a+=tau/44)g.set(29+cos(a)*32.6,50.6+sin(a)*6.3,'#ff9cc4');
  // the pot
  g.fill(s2X(g.disc(g.mask(),16.4,40,4.4,4.8),g.disc(g.mask(),16,40,2,2.6)),P[0]);g.fill(s2X(g.disc(g.mask(),16.4,40,3.5,3.9),g.disc(g.mask(),16,40,2.6,3.2)),P[2]);s2V(g,g.poly(g.mask(),blob([[3,37],[-1.4,38],[-3.4,34],[-6.6,32.6],[-5,39.6],[2,46]],4)),P);s2V(g,g.disc(g.mask(),7,41,8.6,7),P,1,2);s2D(g,7,48,5,1.6,P[0],P[1]);s2V(g,g.disc(g.mask(),7,34.8,5.6,2.8),P);s2D(g,7,31.4,2,2,GO[0],GO[2]);g.rect(0,37,14,1,GO[2]);g.rect(1,38,12,1,P[1]);blm(g,7.5,42.4,3.6,W,'#f27fa5');lf(g,3.6,45,2.7,3.4,1.3);lf(g,11.4,45,.4,3.4,1.3);
  // cups
  for(const [x,y,C] of [[21,50,['#8a68d4','#b99cf5','#dccbff',W]],[43,52,['#2f9a86','#7fd3bd','#b9f0de',W]]]){s2D(g,x,y+4.4,7.6,2,C[0],C[3]);s2D(g,x+5,y+.6,2.6,2.4,C[0],C[2]);g.rect(x+4,y,2,1,W);s2V(g,g.poly(g.mask(),[[x-5,y-2],[x+5,y-2],[x+3.4,y+4],[x-3.4,y+4]]),C);g.rect(x-4,y-2,8,1,'#c98a4b');g.rect(x-5,y-3,10,1,C[0])}
  // three plates of sweets on a golden stand
  const X=54;g.rect(X-.5,15,2,31,GO[0]);g.rect(X-.5,15,1,31,GO[2]);spr(g,X-3,9,'.yo.yo./y..o..o/y.....o/.y...o./..y.o../...o...',{y:GO[2],o:GO[0]});
  const pl=(y,r)=>{s2V(g,g.disc(g.mask(),X+.5,y,r,2),['#d98ab4','#f6cfe2','#fff6fa',W])},cc=(x,y,f,F,e,p)=>spr(g,x,y,'...rr.../..erre../.effffe./efFffffe/effffffe/.oPpPpo./.oPpPpo./..oooo..',{r:'#ff4d6d',f,F,e,p,P:mix(p,W,.55),o:mix(p,'#8a3a7a',.45)}),mc=(x,y,k,e)=>spr(g,x,y,'.eeee./eaAaae/ecccce/eaaaae/.eeee.',{e,a:k,A:W,c:'#fff6ea'});
  s2D(g,X+.5,48,5.6,1.6,GO[0],GO[2]);pl(45,12);cc(X-11,36,'#ff9cc4',W,'#d9608f','#c3a0f5');cc(X-3,36,'#ffe08a',W,'#d99a3c','#ff8fb8');cc(X+5,36,'#a5ecc9',W,'#4fb08a','#ffb35c');pl(34,9.6);for(const [o,k,e] of [[-8,'#ff8fb8','#c9487f'],[-2,'#8fe0ac','#3fa57a'],[4,'#c3a6ff','#8a68d4']])mc(X+o,28,k,e);pl(26,6.6);spr(g,X-3,18,'...gg.../..rrrr../.rwrrwr./.rrrwrr./..rwrr../...rr...',{g:'#3fa57a',r:'#ff4d6d',w:'#fff0b0'})});
 // fairy lights
 const B=[];for(const [a,b,y0] of [[-40,-12,-3],[-12,28,-3],[28,68,-3],[68,96,-3]])for(let x=a;x<b;x++){const u=(x-a)/(b-a),y=y0+sin(u*PI)*8;s.back(x,y,'#8a5fb8');if(s2m(x-a,6)===3)B.push([x,y])}
 B.forEach(([x,y],n)=>{const on=(n*5+(t>>2))%7>1,k=['#ffd257','#ff8fc0','#8fe6c4'][n%3];s.rect(x,y+1,2,2,on?'#fffbe0':k,1);if(on){s.rect(x-1,y+1,1,2,k,1);s.rect(x+2,y+1,1,2,k,1);s.rect(x,y+3,2,1,k,1)}});
 if(i>=12){const F=[[3,12,12,0],[53,9,13,1],[-15,14,13,1],[71,13,14,0],[28,1,14,0],[7,8,16,1],[47,6,17,0],[-30,6,15,0],[86,8,13,1],[-14,9,17,0]],C=[['#ff5c93','#ffd3e2'],['#ffc94d','#fff3b8'],['#7ae0b8','#e0fff2'],['#b48cff','#f0e6ff']];F.forEach(([x,y,o,k],n)=>s2fire(s,x,y,i-o,C[n%4],k,k?11:14))}
 // windows that go on and off, then the railing with roses and the city
 s2lay(s,'tea2',g=>{const E=['#9a72c8','#b58fdc','#cdaeee','#eadbfb'];g.rect(-40,44,136,2,E[0]);g.rect(-40,43,136,1,E[3]);for(let x=-39;x<96;x+=6){g.rect(x,37,4,6,E[0]);g.rect(x+1,37,1,6,E[3]);g.rect(x+2,37,1,6,E[2]);g.rect(x,39,4,2,E[2]);g.rect(x-1,39,1,2,E[0]);g.rect(x+4,39,1,2,E[0])}g.rect(-40,33,136,4,E[0]);g.rect(-40,34,136,2,E[2]);g.rect(-40,34,136,1,E[3]);
  for(const x of [-16,29,74]){s2B(g,x-4,31,9,15,E,1);s2B(g,x-5,30,11,3,E,1);s2C(g,[[x-3,28.4,3.4],[x+3.6,28.4,3.4],[x,26,3.6]],S2LF);for(const [a,b,k] of [[-3,28,0],[3,29,1],[0,25,0]])ros(g,x+a,b,2.5,k?'#fff0f6':'#ff7fab',k?'#e58fb0':'#c9386f')}});
 const fire=i>=12?'x':'';s2lay(s,'tea3'+fire+(t>>4)%3,g=>{const p=(t>>4)%3,SK=fire?['#7a5cd0','#9271dd','#b388e6','#d99ce0','#f7b3d3','#ffd0c4']:['#a88ae6','#c7a0ee','#e9b4e6','#ffc6d8','#ffdccb','#ffeccc'];s2all(g,(x,y)=>{if(y>=45)return(floor((x-28+(y-45)*(x-28)*-.012)/8)+floor((y-45)/5))&1?'#f0dcfb':'#e2c9f5';return s2n(x,y*3)<.012&&y<20?W:s2sky(x,y,SK,-6,34)});
  const T=(L,k,w)=>{for(const [x,wd,h,r] of L){g.rect(x,36-h,wd,h+2,k);if(r===1)for(let j=0;j<wd/2;j++)g.rect(x+j,36-h-1-j,wd-2*j,1,k);if(r===2)s2D(g,x+wd/2,36-h,wd/2,wd/2.4,k,k);if(r===3)g.rect(x+wd/2-.5,36-h-5,1,5,k);if(w)for(let b=2;b<h-1;b+=3)for(let a=1;a<wd-1;a+=3)if(s2n(x+a,b*7)<.72)g.rect(x+a,36-h+b,1,2,(s2n(x+a*3,b)*4|0)===p?'#c39be6':s2n(a,b+x)<.25?'#ffb3cd':'#ffe9a6')}};
  T([[-40,9,14,3],[-30,7,20,1],[-22,9,13,0],[-12,6,18,3],[-4,9,12,1],[6,6,21,2],[13,8,14,0],[22,7,17,3],[31,8,12,0],[40,6,19,1],[47,8,14,3],[56,7,22,2],[64,9,13,0],[74,7,18,1],[82,8,14,3],[90,8,20,0]],'#d2a6e8');
  T([[-36,10,8,0],[-25,8,12,1],[-16,9,7,0],[-6,8,10,3],[3,9,6,0],[13,8,9,1],[22,10,6,0],[34,8,9,0],[43,8,7,1],[52,9,11,3],[62,8,8,0],[71,10,11,2],[82,8,7,0],[91,8,10,1]],'#a97fd6',1)});
},crest:'#ffd257'});
// it rains hearts: an upturned umbrella catches them, the rest splash on the ground
look('bg:heartrain',{fx(s,q,t,i){
 const hit=i>=11,C=['#ff5c93','#ff86b0','#f0457f','#c98af0'],T=hit?t+(i-10)*3.2:t,land=x=>abs(x-3)<12?38:47+s2m(floor(x*7),13),
  drop=(n,v,z,k,j)=>{const x=floor(-38+132*fr(j*.618+n*.21)),g=land(x),L=g+14,u=s2m(T*v+fr(j*.7549+n*.37)*(L+7),L+7),y=u-12;if(y<g-z){const X=x+(z>1?round(sin(T*.12+j)*1.2):0);hrt(s,X,y,k,z,1);if(hit)for(const [d,l] of z>1?[[-2,3],[1,5]]:z?[[-1,3],[1,4]]:[[0,3]])s.rect(X+d,y-z*2-1-l,1,l,z>1?'#ffc4d9':'#ffe3ee',1)}else if(z){const f=(y-g+z)/v*.5;if(f<6&&g>40)for(const d of [-1,1]){s.rect(x+d*(2+f*1.4),g-3+f*f*.3-f,2,1,k,1);if(z>1)s.back(x+d*(1+f*.7),g-5+f*f*.4-f,'#ffd3e2')}else if(f<5)s.rect(x-2,g-1-f,1,1,k,1)}};
 // on a cheer hearts jump up where they land
 if(hit)for(let j=0;j<17;j++){const n=(i-11+j*3)%8,x=-38+j*8.3,g=49+(j*5)%9;for(const d of [-1.2,-.6,0,.6,1.2]){const X=x+d*n*1.5,Y=g-(5.4-abs(d)*1.6)*n*.62+n*n*.34;if(Y<g)d===0?hrt(s,X,Y,C[j%4],n<5?1:0,1):abs(d)<1&&n>1?hrt(s,X,Y,'#ff9cbf',0,1):s.rect(X,Y,2,1,j%2?'#ff86b0':'#ffb3cd',1)}}
 for(let j=0;j<(hit?44:16);j++)drop(1,hit?2.2:1.1,2,C[j%4],j);
 s2lay(s,'rain1',g=>{const U=['#c9386f','#ff6fa0','#ff9cc0','#ffd3e2'],LV=S2LI;
  // clouds the rain comes from
  const L=[];for(let x=-44,n=0;x<100;x+=7,n++)L.push([x,-5+[0,2,4,1,3,5,2][n%7],[7,8,7.4,9,7,8.4,7.6][n%7]]);s2C(g,L,['#f29dc0','#ffcfe1','#fff1f6',W]);
  // the umbrella: handle, a heap of hearts, the bowl with its ribs
  spr(g,2,13,'..oooo../.occcco./occddcco/ocdoodco/oco..oco/oco..ooo'+'/oco'.repeat(25),{o:'#b97a4c',c:'#ffe3c2',d:'#f0b98a'});for(const k of [-1,1])s2P(g,[[3.5,29],[3.5+k*5,26],[3.5+k*5,32]],'#c9386f','#ff8fb8');g.rect(3,28,1,2,'#ffd3e2');
  s2D(g,3,41,15.6,4,U[0],'#d9568a');for(const [x,y,k,n] of [[-7,38,1,1],[12,38,0,1],[-2,37,2,1],[7,36,1,2],[-4,40,0,2],[3,39,3,2],[10,41,2,2],[-9,41,1,1],[1,42,1,1]])hrt(g,x+.5,y,C[k],n);
  const m=g.poly(g.mask(),[[-13,41],[-10,43.4],[-7,42.4],[-3,45],[3,43.4],[9,45],[13,42.4],[16,43.4],[19,41],[17,48],[11,54],[3,56.4],[-5,54],[-11,48]]);s2V(g,m,U,1,2);for(const d of [-1,1])for(let y=45;y<54;y++)g.set(3+d*(6.4-(y-45)**2*.07),y,U[1]);for(const [x,y] of [[-7,47],[-1,49],[4,47],[9,50],[13,46],[3,53]])g.rect(x,y,2,2,W);g.rect(2,56,2,2,U[0]);
  // boots
  for(const [x,y] of [[54,38],[46,41]])spr(g,x,y,'.kkkkkkk../kWWWWWWWk./kwwwwwwwk./.kkkkkkk../.klaaaak../.klahahk../.klahhhk../.klaahak../.klaaaakk./.klaaaaaak/.klaaaaaak/.kaaaaaddk/.kkkkkkkkk/.kcccccck./..kkkkkk..',{k:LV[0],l:LV[3],a:LV[2],d:LV[1],W,w:'#e9defc',h:'#ff5c93',c:'#c9b0f5'});
  // heaps of hearts to both sides
  for(const [x,y,n,k] of [[-24,52,2,0],[-31,50,2,1],[-36,53,2,2],[-19,55,2,1],[-28,56,2,3],[-14,57,1,2],[-22,48,1,3],[70,50,2,1],[76,47,2,0],[83,50,2,3],[90,48,2,1],[73,54,2,2],[80,55,2,0],[87,55,2,1],[66,55,1,3],[95,53,2,0]])hrt(g,x+.5,y+.5,C[k],n)});
 for(let j=0;j<(hit?66:32);j++)drop(3,hit?1.6:.8,1,'#ff9cbf',j);for(let j=0;j<(hit?80:56);j++)drop(5,hit?1:.5,0,'#ffb3cb',j);
 // rings where a heart fell
 for(let j=0;j<7;j++){const n=s2m(T+j*9,40),x=-30+j*20+(j%2)*6,y=50+(j*4)%9;if(n<12)for(let a=0;a<tau;a+=.16)s.back(x+cos(a)*(2+n*.7),y+sin(a)*(1+n*.2),n<6?'#fff6fa':'#ffe0eb')}
 s2lay(s,'rain2',g=>{s2all(g,(x,y)=>{const a=40+round(sin(x*.07+1)*1.6),b=45+round(sin(x*.09+3)*1.2);if(y>=b)return y===b?'#ffeaf1':y>56?'#ffb9d0':'#ffc6d9';if(y>=a)return y===a?'#fff4f8':'#ffd9e6';return s2sky(x,y,['#dcc3fa','#ecc9f5','#fbd1ea','#ffdde8','#ffebee','#fff6f0'],-2,40)});
  s2C(g,[[-20,19,4],[-14,17,5.4],[-7,19,4.4]],['#f7c3dc','#fbdcea','#fff4f8'],.7);s2C(g,[[62,26,4],[68,24,5.4],[75,26,4.2]],['#f7c3dc','#fbdcea','#fff4f8'],.7);s2C(g,[[4,28,3],[9,27,3.8],[14,28.4,3]],['#fbd0e3','#fde6ef','#fff6f9'],.7);s2C(g,[[49,14,3],[54,13,4],[59,14.4,3]],['#fbd0e3','#fde6ef','#fff6f9'],.7)});
},crest:'#ff5c93'});
// the midnight ball: the clock in the gable shows the real time, a glass slipper waits on the stairs. A cheer makes it strike twelve
look('bg:midnight',{fx(s,q,t,i){
 const hit=i>=11,X=51,Y=20,D=new Date(),mi=D.getMinutes()+D.getSeconds()/60,ho=D.getHours()%12+mi/60,n=i-11,
  // on a cheer the hands run on to twelve
  k=hit?s2e(cl(n/4)):0,am=lerp(mi/60*tau,mi/60>.5?tau:0,k)-PI/2,ah=lerp(ho/12*tau,ho>6?tau:0,k)-PI/2,hand=(a,l,w,c,o)=>{for(let d=0;d<l;d+=.5)for(let e=-w;e<=w;e+=.5){s.back(X+.5+cos(a)*d-sin(a)*e*.6,Y+.5+sin(a)*d+cos(a)*e*.6,c)}for(let d=0;d<l+.8;d+=.5)for(const e of [-1.4,1.4])s.back(X+.5+cos(a)*d-sin(a)*e*(w+.6),Y+.5+sin(a)*d+cos(a)*e*(w+.6),o)};
 // sparkles run down the stairs, light rings around the clock
 if(hit){for(let j=0;j<26;j++){const u=n*.13-j*.03+.1;if(u<0||u>1)continue;const x=56-u*62+sin(j*2.4)*(5+u*16),y=36+u*24+cos(j*3.1)*3;j%3?star4(s,x,y,j%2?'#ffd257':'#fff3b8',u<.6?1:0,1):hrt(s,x,y,'#ff9cc8',u<.7?1:0,1)}}
 // the slipper on its step, with a gleam that wanders
 {const g0=(t%60);if(g0<9)star4(s,18-g0*.9,44+g0*.5,'#a5d8ff',g0>2&&g0<7?2:1,1);const tw=(t+30)%60;if(tw<7)star4(s,5,40,W,tw>1&&tw<5?1:0,1)}
 s2lay(s,'mid1',g=>{const G=['#5f96dc','#a5d0fa','#d3ecff','#f2fbff'];
  const z=5,m=g.poly(g.mask(),curve([[-7,43],[-3.4,37.4],[1,37],[4,41],[9,46.4],[14,48.4],[16.6,51]].map(([x,y])=>[x+z,y]),6).concat([[15,53],[8,52.6],[2,49.6],[-1.4,47],[-2.4,53],[-5,53],[-5,47]].map(([x,y])=>[x+z,y])));s2V(g,m,G,1,1);g.fill(g.poly(g.mask(),[[-4,41],[-1.4,38.6],[1,39],[4,43],[2,44],[-2,43.4]].map(([x,y])=>[x+z,y])),'#8fbff0');g.rect(z-3,40,3,1,'#6fa8e8');hrt(g,z+10.5,46,'#ff7fb0',1);g.set(z+5,46,W);g.set(z+6,47,W)});
 {const a=D.getSeconds()/60*tau-PI/2;if(!hit)for(let d=0;d<8;d+=.5)s.back(X+.5+cos(a)*d,Y+.5+sin(a)*d,'#ff8fb8')}hand(ah,5.4,.8,'#c9285f','#fffaf0');hand(am,8.2,.5,hit?'#ffb52e':'#8a68d4','#fffaf0');
 // clock, gable, towers; then the stairs
 const gl=hit?(n<2?2:n<8?1:0):0;s2lay(s,'mid2'+gl,g=>{const GO=S2GO,ST=['#a58ad8','#cbb8ef','#e9defb',W],RF=['#5f6fd0','#7f8fe8','#a3b2fa','#d3dcff'];
  s2D(g,X+.5,Y+.5,13,13,GO[0],GO[2]);s2R(g,g.disc(g.mask(),X+.5,Y+.5,12,12),GO[3],1);s2D(g,X+.5,Y+.5,10.8,10.8,GO[0],gl>1?W:gl?'#fff3bf':'#fffaf0');for(let h=0;h<12;h++){const a=h/12*tau-PI/2,x=X+.5+cos(a)*8.6,y=Y+.5+sin(a)*8.6;h%3?g.set(x-.5,y-.5,'#d9a85c'):g.rect(x-1,y-1,2,2,'#ff5c93')}s2D(g,X+.5,Y+.5,1.8,1.8,GO[0],GO[2])});
 // stars that blink, lights in the windows, bell waves
 for(let j=0;j<16;j++){const v=(t+j*7)%44;if(v<10)star4(s,-36+s2m(j*41,128),-4+s2m(j*23,24),'#fff3b8',v>2&&v<7&&j%2?1:0,1)}
 if(hit)for(let j=0;j<2;j++){const R=14+(n-j*3)*4.4;if(n>=j*3)for(let a=0;a<tau;a+=.05)s.back(X+.5+cos(a)*R,Y+.5+sin(a)*R,n<5?'#fff3b8':'#ffe3c4')}
 for(let j=0;j<9;j++)if((t>>4)%9===j)s.rect(-34+j*15.4,33,3,4,'#ffc46b',1);
 s2lay(s,'mid3'+(hit?1:0),g=>{const WL=['#a184d6','#d9c4f4','#f1e4ff','#fffbff'],RF=['#c0467f','#ef6a9f','#ff94bd','#ffc9dc'],GO=S2GO,SK=hit?['#8f8cf0','#b3a3f6','#d3b6f8','#f3c9ee','#ffdce0']:['#7d83e2','#9f95ee','#c3a8f3','#e8bdee','#ffd0de'];
  s2all(g,(x,y)=>s2n(x*3,y)<.014&&y<26?W:s2sky(x,y,SK,-6,32));
  s2V(g,s2X(g.disc(g.mask(),22,7,7,7),g.disc(g.mask(),25.2,4.8,6,6)),['#f0c46b','#ffe39a','#fff3c4',W]);
  s2C(g,[[-22,24,5],[-13,22,6],[-3,24,5],[6,26,4]],['#e0bdf3','#ecd0f6','#f8e4fb'],.6);s2C(g,[[80,12,5],[89,9,7],[97,12,5]],['#cdb0f0','#dcc3f5','#ecd9fa'],.6);
  // towers with pink roofs and little flags, long wings with lit windows
  const win=(x,y,w,h)=>{g.rect(x,y,w,h,GO[0]);g.rect(x,y+1,w,h-1,'#ffe08a');g.rect(x,y+1,1,h-1,'#fff6cf')},tw=(x,w,y,r)=>{s2B(g,x,y,w,44-y,WL,1);s2V(g,g.poly(g.mask(),[[x-2.4,y+1],[x+w/2,y-r],[x+w+2.4,y+1]]),RF);const c=x+w/2;g.rect(c-.5,y-r-5,1,6,GO[0]);s2P(g,[[c+.5,y-r-5],[c+6,y-r-3.4],[c+.5,y-r-1.6]],RF[1],RF[1]);win(c-1.5,y+5,3,5)};
  tw(-12,9,12,14);tw(72,9,10,14);tw(-31,8,17,12);tw(88,8,16,12);
  s2B(g,-42,29,140,16,WL,1);for(let x=-42;x<98;x++)if(s2m(x,4)<2)g.rect(x,27,1,2,WL[2]);g.rect(-42,28,140,1,WL[0]);for(let j=0;j<9;j++)win(-34+j*15.4,32,3,5);
  // the clock tower with its roof, scrolls beside it, the open door
  s2V(g,g.poly(g.mask(),[[38,8],[45,-6],[51.5,-17],[58,-6],[65,8]]),RF,1,2);for(let y=-4;y<7;y+=4)for(let x=40;x<64;x+=5)if(abs(x-50)<(y+17)*.5)g.rect(x+(y&4?2:0),y,3,1,RF[1]);s2B(g,37,24,29,20,WL,1);s2V(g,g.disc(g.mask(),X+.5,Y+.5,15.6,15.6),WL,1,2);for(const k of [-1,1]){s2V(g,g.disc(g.mask(),X+.5+k*15,33,3,3),WL);g.set(X+.5+k*15,33,WL[0]);s2D(g,X+.5+k*13.4,7,2,2,GO[0],GO[2])}
  const dr=k=>{const m=g.disc(g.mask(),X+.5,40,k,k-1);g.poly(m,[[X+.5-k,40],[X+.5+k,40],[X+.5+k,47],[X+.5-k,47]]);return m};g.fill(dr(6.4),GO[0]);g.fill(dr(5.4),GO[2]);g.fill(dr(4),'#fff6cf');for(const x of [40,60])win(x,37,3,5);
  // a garden to both sides, the stairs with their carpet, roses in pots
  g.rect(-40,42,136,22,'#8fd0c4');g.rect(-40,42,136,1,'#c9f0e2');for(const [x,y,r] of [[-38,42,5],[-29,41,4.4],[-20,43,4],[74,42,4],[82,41,5],[91,43,4.6]])s2C(g,[[x,y,r],[x+4,y+2,r*.8],[x-4,y+2,r*.8]],['#4fa89c','#72c4b4','#95dcc8','#c4f3e2']);
  for(let y=41,r=0;y<64;r++){const h=2+(r>>1);for(let j=0;j<h;j++){const L=lerp(37,-46,(y+j-41)/14),R=lerp(66,104,(y+j-41)/14);for(let x=max(-40,floor(L));x<min(96,R);x++){const c0=lerp(47,-2,(y+j-41)/22),c1=lerp(56.5,38,(y+j-41)/22),cp=x>=c0&&x<=c1,ed=x-c0<2||c1-x<2;g.set(x,y+j,cp?ed?j?'#ffd873':'#fff3b8':j===0?'#ffb3cd':j===h-1?'#d9558c':'#ff86b0':j===0?'#fffbff':j===h-1?'#b79ce6':'#dccbf6')}}y+=h}
  for(const x of [-24,76]){s2V(g,g.poly(g.mask(),[[x-5,47],[x+6,47],[x+3.6,56],[x-2.6,56]]),GO);s2C(g,[[x-4,43,4.4],[x+4.6,43,4.4],[x+.5,39,5]],S2LF);for(const [a,b,c] of [[-4,42,0],[4,43,1],[0,38,0],[1,45,1]])ros(g,x+a,b,2.6,c?'#fff0f6':'#ff7fab',c?'#e58fb0':'#c9386f')}});
},crest:'#ffd257'});
// islands in the sky: a cottage, a blossom tree, a windmill and a balloon drift past over a sea of clouds. Every move lifts Berry up and lets them rush by
const S2GR=['#3f9a6f','#63c983','#9be8a0','#d6fac8'],S2RO=['#96699c','#b98ab8','#d6aed0','#f0d6ea'],S2PB=['#d9608f','#ff94b8','#ffbcd2','#ffe6ee'];
// the floating rock with its grass; the top is at y
const s2isl=(g,x,y,w,h)=>{const m=g.poly(g.mask(),[[-.5,0],[-.47,.18],[-.36,.3],[-.32,.5],[-.18,.6],[-.1,.94],[-.02,1],[.05,.8],[.15,.66],[.2,.46],[.33,.38],[.4,.2],[.5,.08],[.5,0]].map(([a,b])=>[x+a*w,y+b*h]));s2V(g,m,S2RO,1,2);for(const [a,b,l] of [[-.26,.3,.14],[.04,.36,.16],[-.1,.56,.12],[.2,.22,.12]]){g.rect(x+a*w,y+b*h,l*w,1,S2RO[1]);g.rect(x+a*w+1,y+b*h+1,l*w,1,S2RO[3])}
 const q=g.disc(g.mask(),x,y,w/2+1.6,3.2);for(let i=-3;i<=3;i++)g.disc(q,x+i*w*.15,y+2+((i*7)%3+3)%3*.9,w*.085,2.4);s2V(g,q,S2GR,1,1)};
const S2IS={
 house:g=>{s2isl(g,0,6,38,24);g.rect(10,-3,2,9,'#a8683c');g.rect(10,-3,1,9,'#d99a66');s2C(g,[[7,-7,4.6],[14,-7,4.8],[11,-11,5.2],[11,-5,4.4]],S2PB);
  g.rect(-1,-12,3,6,'#c9487f');g.rect(-1,-12,2,6,'#ff94b8');s2B(g,-10,-3,13,10,['#c98f66','#f2d3b3','#fff3e0',W],1);s2V(g,g.poly(g.mask(),[[-13,-2],[-8,-11],[1,-11],[6,-2]]),['#c0467f','#ef6a9f','#ff94bd','#ffc9dc']);for(let y=-9;y<-3;y+=2)for(let x=-10;x<4;x+=3)if(abs(x+3.5)<(y+12)*.6+3)g.rect(x+(y&2?1:0),y+1,2,1,'#ef6a9f');g.rect(-4,1,4,6,'#a8683c');g.rect(-3,2,2,5,'#8fd0ff');g.rect(-9,1,3,3,'#c98a2b');g.rect(-9,1,2,2,'#ffe08a');for(let x=-18;x<-10;x+=2)g.rect(x,2,1,4,W);g.rect(-18,3,8,1,W);for(const [x,k] of [[3,'#ff5c93'],[5,'#ffd257'],[-15,'#ff7fab'],[16,W]])flo(g,x,6,k)},
 tree:g=>{s2isl(g,0,8,34,22);g.rect(-3,-4,4,12,'#a8683c');g.rect(-3,-4,1,12,'#d99a66');s2L(g,-1,-2,-8,-7,'#a8683c',2);s2L(g,0,-1,7,-8,'#a8683c',2);s2C(g,[[-10,-9,6],[-3,-8,5.6],[6,-9,6.4],[11,-12,5],[0,-16,7.4],[-8,-14,5.6],[7,-16,5.6]],S2PB);
  for(const [x,y] of [[-12,-6],[-2,-12],[8,-8],[3,-18],[12,-12],[-7,-17]])g.rect(x,y,2,1,W);g.rect(7,-4,1,7,'#ffe3c2');g.rect(11,-6,1,9,'#ffe3c2');g.rect(6,3,7,1,'#c98f66');flo(g,-12,7,'#ff5c93');flo(g,-7,9,'#ffd257');flo(g,13,8,'#cdb0ff');s2D(g,3,8,4.4,1.2,'#8fd0f5','#d6f3ff');spr(g,-11,1,'.o.o../.wow../owwwo./owkwo./owpwwo/.owwwo/.ooooo',{o:'#d98aae',w:'#fffafc',k:K,p:'#ff8fb8'})},
 mill:g=>{s2isl(g,0,8,36,24);s2V(g,g.poly(g.mask(),[[-6,8],[-4,-9],[4,-9],[6,8]]),['#b88fc4','#e3cdf0','#fdf6ff',W],1,1);s2V(g,g.poly(g.mask(),[[-6,-8],[-3,-15],[0,-17],[3,-15],[6,-8]]),['#5f74cf','#7f93e8','#a7b7fb','#dbe2ff']);g.rect(-2,2,4,6,'#c0467f');g.rect(-1,3,2,5,'#ff94bd');g.rect(-1,-4,3,3,'#c98a2b');g.rect(-1,-4,2,2,'#ffe08a');for(let i=0;i<4;i++){tul(St.prototype?{rect:(x,y,w,h,k)=>g.rect(x,y,w,h,k),back:(x,y,k)=>g.set(x,y,k)}:g,-15+i*3,8,['#ff5c93','#ffd257','#ff94b8','#cdb0ff'][i]);if(i<3)tul({rect:(x,y,w,h,k)=>g.rect(x,y,w,h,k),back:(x,y,k)=>g.set(x,y,k)},9+i*3,8,['#ff94b8','#ff5c93','#ffd257'][i])}},
 balloon:g=>{const m=g.poly(g.disc(g.mask(),0,-6,9.4,9.4),[[-8,-1],[8,-1],[2.6,8],[-2.6,8]]);s2V(g,m,S2RP,1,2);for(const k of [-1,1])for(let y=-14;y<8;y++){const w=y<-1?Math.sqrt(max(0,1-((y+6)/9.4)**2))*9.4:9.4-(y+1)*.72;g.rect(k*w*.46-1,y,2,1,'#fff6fa')}hrt(g,.5,-6,'#ff4d84',2);g.rect(-2,8,5,1,'#c98a2b');g.rect(-3,9,1,4,'#c98f66');g.rect(3,9,1,4,'#c98f66');s2B(g,-4,13,9,6,S2WO,1);g.rect(-4,15,9,1,'#a8683c')},
 far:g=>{const m=g.poly(g.mask(),[[-9,0],[-6,3],[-4,6],[-1,9],[2,6],[6,3],[9,0]]);g.lay(m,'#c3b4ec','#d3c6f3');s2D(g,0,0,10,1.8,'#a9dccf','#c3efdf');s2C(g,[[-3,-4,3],[2,-5,3.6]],['#eeb0d3','#f7c9e0','#fde0ee']);g.rect(0,-2,1,2,'#c3b4ec')}};
look('bg:skyisland',{fx(s,q,t,i,g0,r){
 const pic=(k,x,y,w=52,h=60)=>s2at(s,s2pic('isl-'+k,w,h,S2IS[k]),x,y),dn=r*10,TR=212,at=(o,v,z,p)=>130-s2m(o+t*v+r*z,p);
 // wind: a breath of it at rest, long bright lines, petals and stars that fly by when Berry moves
 for(let j=0;j<(r>.08?30:3);j++){const y=-7+s2m(j*23,55),l=5+r*(24+j%3*10),x=120-s2m(t*(5+r*7+j%3)+j*47,190);s.rect(x,y,l,j%5===0&&r>.4?2:1,j%3?W:'#ffd9ea',1);if(j%4===1&&r>.3)star4(s,x-3,y,'#ffd257',1,1)}
 // the sea of clouds under Berry, in three rows
 s2bank(s,'skyc1',108,55+dn*1.4,t*1.2+r*60,s2cl(12,9,9,6),['#f4bfd8','#ffe0ec','#fffafd',W],'#ffe0ec');s2bank(s,'skyc2',126,49+dn,t*.7+r*40,s2cl(18,7,7,5),['#e6bfe0','#fbe0ee','#fff3f9',W],'#fbe0ee');s2bank(s,'skyc3',90,44+dn*.6,t*.4+r*22,s2cl(15,6,5.4,4),['#cfbcec','#e8d7f5','#f8ecfb','#fffaff'],'#e8d7f5');
 // petals and small birds
 for(let j=0;j<(r>.08?20:7);j++){const x=100-s2m(t*(1.1+j%3*.3)+r*70+j*29,150),y=2+s2m(j*17,40)+sin(t*.1+j)*3+dn*.5;petal(s,x,y,j+(t>>3),1)}
 for(let j=0;j<3;j++){const x=at(60+j*9,.62,34,TR)-30,y=6+j*3+(j%2)*2+dn*.4,f=(t+j*2>>2)%2;s.rect(x,y,2,1,W,1);for(const d of [-1,1])for(let e=1;e<4;e++)s.back(x+.5+d*(e+.5),y-(f?e*.8:-e*.3),e>2?'#cfd8f8':W)}
 // the islands themselves: house, balloon, windmill, tree
 const Y=y=>y+dn*.8+sin(t*.06+y)*1.2,A=at(124,.35,40,TR),B=at(178,.35,40,TR),C=at(18,.35,40,TR),D=at(68,.35,40,TR);
 {const y=round(Y(17)),x=round(A);for(let j=0;j<4;j++){const u=fr(t*.03+j/4);s.disc(x+u*6,y-14-u*10,1+u*1.8,u<.6?W:'#f3f7ff',1)}s2fall(s,x-21,y+6,y+25,4,t);for(let j=0;j<4;j++)s.disc(x-21+j*1.5,y+25+(j&1),1.8+sin(t*.4+j)*.5,'#f3fbff',1);pic('house',x,y)}
 {const y=round(Y(13)),x=round(D);pic('balloon',x,y-2)}
 {const y=round(Y(18)),x=round(B);const a0=t*.07+r*3;for(let k=0;k<4;k++){const a=a0+k*PI/2;for(let d=2;d<13;d+=.5)for(let e=0;e<(d>4?3.4:1);e+=.5)s.back(x+.5+cos(a)*d-sin(a)*e,y-9+sin(a)*d+cos(a)*e,e<1||d>12?'#a987d8':(floor(d)%3===0)?'#d9c6ff':W)}s.disc(x+.5,y-9,1.6,'#c9487f',1);pic('mill',x,y)}
 {const y=round(Y(17)),x=round(C);s2fall(s,x+13,y+9,y+25,4,t+5);for(let j=0;j<4;j++)s.disc(x+13+j*1.5,y+25+(j&1),1.8+sin(t*.4+j)*.5,'#f3fbff',1);pic('tree',x,y)}
 for(const [o,y,k] of [[30,38,0],[100,8,1],[150,36,1],[214,4,0]]){const x=at(o,.45,46,236)-6,P=s2pic('islr'+k,18,16,g=>{s2V(g,g.poly(g.mask(),[[-5,0],[-3,4],[0,6],[3,3],[5,0]]),S2RO);s2D(g,0,0,6,1.8,S2GR[0],S2GR[2]);k?s2C(g,[[-1.6,-3,2.4],[1.8,-3.4,2.8]],S2PB):flo(g,1,-3,'#ff5c93')});s2at(s,P,x,y+dn+sin(t*.09+o)*1.4)}
 // far away: small islands, clouds, a rainbow
 for(const [o,y] of [[20,13],[78,8],[128,17],[170,6]])pic('far',at(o,.12,14,196)-20,y+dn*.4,28,28);
 for(const [o,y,z] of [[10,30,5],[64,6,6],[118,26,4.4],[160,12,5]]){const x=at(o,.2,22,210)-10,Q=s2pic('islc'+z,40,24,g=>s2C(g,[[-z*1.3,1,z*.8],[0,-1,z],[z*1.3,1,z*.74]],['#cfe4fb','#e6f2ff',W],.7));s2at(s,Q,x,y+dn*.5)}
 s2lay(s,'isle',g=>{const RB=['#ffb3cd','#ffd3b0','#fff0b8','#c4f2d3','#c4e2ff','#dccbff'];s2all(g,(x,y)=>{const d=Math.hypot(x-28,(y-46)*1.04),j=floor((52-d)/1.7);return j>=0&&j<6&&y<46?RB[j]:s2sky(x,y,['#8fd0ff','#aeddff','#cdebff','#e8f3ff','#ffeaf4','#ffd9ea'],-8,46)})});
},crest:'#a5d8ff'});
// the palace of shells on the sea floor, and the whale who lives there: it hovers near the towers and comes close with every move
const s2whale=(z,tl)=>s2pic('whale'+z+'_'+tl,120,80,g=>{const k=z/12,w=(tl-3)*.8,R=L=>L.map(([x,y])=>[x*k,y*k]),B=['#6f78d2','#8f9ce8','#afbdf8','#d9e2ff'],m=g.poly(g.mask(),R(blob([[17,1],[16,-5],[10,-9],[1,-9.6],[-8,-6.4],[-14,-4+w*.4],[-18,-6+w],[-19,-3.6+w],[-14,1+w*.3],[-8,6],[2,9],[12,7.6]],6)));
  for(const L of [[[-17,-5+w],[-20,-6+w],[-25,-4.6+w*1.6],[-27,-1+w*1.8],[-22,-1.6+w*1.4],[-17,-3+w]],[[-17,-5+w],[-18,-9+w],[-22,-13+w*1.4],[-26,-13.6+w*1.6],[-23,-8+w*1.2],[-19,-4+w]]])g.poly(m,R(blob(L,4)));s2V(g,m,B,1,z>18?2:1);
  // belly with folds, eye, blush, smile, fin
  const D=g.dist(m),q=g.poly(g.mask(),R(blob([[17,2.4],[10,3.6],[2,4],[-6,3.6],[-9,5],[2,11],[14,9]],5)));for(let n=0;n<q.length;n++)if(q[n]&&m[n]&&D[n]>1.1)g.c[n]='#fff4fb';for(let j=0;j<4;j++)for(let u=0;u<1;u+=.03){const X=(12.6-j*4-u*3)*k,Y=(5.4+u*3.6)*k,n=(floor(Y)+40)*120+floor(X)+60;if(q[n]&&D[n]>1.1)g.c[n]='#e6cdf0'}
  const ex=10*k,ey=-.4*k;const eb=z>24;g.rect(ex,ey,z>18?eb?3:2:1,z>18?eb?4:3:2,K);if(z>18)g.rect(ex+1,ey,eb?2:1,eb?2:1,W);if(eb){g.set(ex-1,ey-1,K);g.set(ex-2,ey,K)}g.rect(ex+2*k,ey+2.4*k,z>18?3:2,z>18?2:1,'#ff9cc8');for(let u=0;u<1;u+=.05)g.set((17-u*4.6)*k-1,(2.6+sin(u*PI*.8)*.9)*k,'#6f78d2');
  s2V(g,g.poly(g.mask(),R(blob([[4,5],[7,6],[3,10.6+w*.5],[-3,13+w],[-3.6,10+w],[0,6]],4))),B);g.rect(-2*k,-7.6*k,max(1,3*k),1,W);g.rect(6*k,-7*k,max(1,2*k),1,W)});
look('bg:seapalace',{fx(s,q,t,i,g0,r){
 // coral, weed and shells in front
 for(const [x,h,c] of [[-13,15,0],[-10,11,1],[66,13,0],[69,17,1],[72,10,0],[-34,14,1],[-31,18,0],[90,15,1]])for(let j=0;j<h;j++){const X=x+sin(t*.09+j*.34+x)*(1+j*.13);s.rect(X,59-j,2,1,c?'#6fcfb4':'#8fe3c4',1);if(j%4===2)s.back(X+(j%8===2?2:-1),59-j,'#3fae95')}
 s2lay(s,'pal1',g=>{const S=['#d9a37a','#f7cba6','#ffe0c4','#fff3e2'],br=(x,y,L,C)=>{const m=g.mask();for(const [a,b,c,d] of L)for(let u=0;u<=1;u+=.05)g.disc(m,x+lerp(a,c,u),y+lerp(b,d,u),2.3);s2V(g,m,C)};
  s2V(g,g.poly(g.mask(),blob([[-44,72],[-44,56],[-28,52],[-12,53],[0,57],[12,62],[14,72]],5)),S,1,2);s2V(g,g.poly(g.mask(),blob([[42,72],[46,60],[56,56],[70,52],[84,53],[100,54],[100,72]],5)),S,1,2);
  br(-8,57,[[0,0,0,-13],[0,-5,-6,-10],[0,-4,6,-9],[-6,-10,-6,-15],[6,-9,7,-14]],['#d9608f','#ff86b0','#ffafcb','#ffe3ee']);br(64,58,[[0,0,0,-13],[0,-4,-6,-9],[0,-5,6,-11],[-6,-9,-7,-14]],['#e07f4a','#ffa470','#ffc69c','#ffecd9']);br(82,56,[[0,0,0,-13],[0,-5,-6,-10],[0,-4,6,-9]],['#9a78e0','#b99cf5','#d6c3ff','#f6f0ff']);br(-27,56,[[0,0,0,-12],[0,-5,6,-12],[0,-4,-6,-9]],['#9a78e0','#b99cf5','#d6c3ff','#f6f0ff']);
  s2scal(g,3,57,['#8a68d4','#b99cf5','#e6d9ff']);s2scal(g,52,59,['#c9487f','#ff94bd','#ffd9e8']);for(const [x,y] of [[8,59],[46,60],[-16,56],[67,57]]){g.rect(x,y,2,2,W);g.set(x+1,y+2,'#d9b08a')}});
 // the whale
 const z=round(12+r*21),bx=lerp(23+sin(t*.03)*5,26,r),by=lerp(6+sin(t*.07)*1.4,14,r);
 for(let j=0;j<6;j++){const u=fr(t*.035+j/6);s.rect(bx+(z/12)*5+sin(u*8+j)*2,by-z*.7-u*12,u<.5?2:1,u<.5?2:1,j%2?W:'#e3fbff',1)}
 if(r>.35)for(let j=0;j<5;j++){const u=fr(t*.05+j*.2);hrt(s,bx-14+j*10,by-12-u*10,j%2?'#ff8fbb':'#ffb9d3',r>.7?1:0,1)}
 s2at(s,s2whale(z,3+round(sin(t*.14)*3)),bx,by);
 // shoals of little fish, bubbles
 for(const [n,x0,y0,v,k,e] of [[8,2,31,.45,'#ffd257','#ff9a4a'],[7,72,16,.36,'#8fe6c4','#3fae8c'],[6,34,3,.3,'#fff3b8','#ffb35c']])for(let j=0;j<n;j++)s2fish(s,100-s2m(t*v+r*46+x0+(j*19)%47,150),y0+(j*5)%15+sin(t*.12+j*.8)*1.4-r*4,k,e,(t+j*2>>2)&1);
 for(let j=0;j<13;j++){const u=fr(t*.011+j*.077);s2bub(s,-34+j*11.4+sin(u*9+j)*2,56-u*64,j%4===1?2:j%2)}
 // windows glow in turn
 for(const [x,y,n] of [[-2,28,0],[53,24,1],[58,31,2],[-16,35,3],[69,34,4]])if((t>>3)%5===n||r>.3)s.rect(x+1,y+1,2,3,'#fffbe6',1);
 s2lay(s,'pal2',g=>{const WL=['#c0689c','#f3bcd6','#ffe0ec','#fff8fb'],GO=S2GO,
   win=(x,y,w=4,h=6)=>{const m=g.disc(g.mask(),x+w/2,y+w/2,w/2+1,w/2+1);g.poly(m,[[x-1,y+2],[x+w+1,y+2],[x+w+1,y+h],[x-1,y+h]]);g.fill(m,WL[0]);g.rect(x,y+1,w,h-1,'#ffd873');g.rect(x+1,y,w-2,1,'#ffd873');g.rect(x,y+1,1,h-1,'#fff3b8')},
   fan=(x,y,w,h,C=['#c9487f','#ff94bd','#ffc9dc'])=>{const n=5,at=(u,b)=>{const a=PI+u*PI;return[x+cos(a)*w*b,y+sin(a)*h*b]},P=[];for(let j=0;j<=30;j++)P.push(at(j/30,.92+.1*abs(sin(j/30*PI*n))));const m=g.poly(g.mask(),P);g.lay(m,C[0],C[1]);const D=g.dist(m);for(let j=0;j<n;j+=2){const q=g.poly(g.mask(),[[x,y+1],at(j/n,1.1),at((j+1)/n,1.1)]);for(let e=0;e<q.length;e++)if(q[e]&&D[e]>1.1)g.c[e]=C[2]}},
   // a tower with a roof like a turned shell
   tow=(c,w,y,rh)=>{s2V(g,g.poly(g.mask(),[[c-w/2,y],[c+w/2,y],[c+w/2+1.4,46],[c-w/2-1.4,46]]),WL,1,2);const m=g.poly(g.mask(),[[c-w/2-2.6,y+1],[c-w*.42,y-rh*.34],[c-w*.2,y-rh*.72],[c,y-rh],[c+w*.2,y-rh*.72],[c+w*.42,y-rh*.34],[c+w/2+2.6,y+1]]),D=g.dist(m),b=m.b;for(let yy=b[1];yy<=b[3];yy++)for(let xx=b[0];xx<=b[2];xx++){const n=yy*136+xx;if(m[n]){const v=floor((yy-8-y+rh+(xx-40-c)*.42)/3.2)&1;g.c[n]=D[n]<=1.1?'#c9487f':xx-40<c-w*.1?v?'#ffc4d9':W:v?'#ff8fb8':'#ffeccf'}}s2D(g,c,y-rh-1.4,2,2,'#b98ad0','#fffafd');for(let x=c-w/2-1;x<c+w/2+1;x+=3)s2D(g,x+1,y+2,1.6,1.6,'#d99ac0',W)};
  // the wall between the towers with a row of pearls
  s2B(g,-2,34,58,12,WL,1);for(let x=0;x<56;x+=4)s2D(g,x+1,33,2.2,2,'#c0689c',x%8?'#ffc9dc':'#fff8fb');for(let x=9;x<46;x+=9)win(x,38,3,6);
  tow(-14,9,31,15);tow(71,10,30,16);tow(0,13,25,22);tow(57,16,20,25);win(-2,28);fan(0,41,5,5);win(-16,35,3,5);win(69,34,3,5);win(53,24);win(58,31);fan(57,38.4,7,5);g.rect(53,40,8,6,'#c0689c');g.rect(54,40,6,6,'#ffd873');g.rect(54,40,1,6,'#fff3b8')});
 // light from above, water, far reefs
 const ph=[0,1,2,1][(t>>3)%4];s2lay(s,'pal3'+ph,g=>{const p=ph,C=['#b5f1f2','#9be3f3','#8fd0f4','#94bdf4','#a3aef3','#b7a8f0'],L=['#dcfbf6','#c6f3f7','#b3e4f8','#b0d3f9','#b9c6f9','#c9c0f7'];
  s2all(g,(x,y)=>{const gy=44+round(sin(x*.11)*.8);if(y>=gy)return y===gy?'#fff6ea':y>56?'#f7cba6':y>50?'#ffdcc0':'#ffe9d6';const f=x+(y+8)*.55,l=[[-22,7],[2,5],[24,9],[52,6],[78,8],[104,6]].some(([c,w],j)=>abs(f-c-((j+p)%3)*1.2)<w*(.5+(y+8)*.012));const a=33-round(4*sin(x*.13+1)+3*sin(x*.31)),b=38-round(3*sin(x*.17+3)+2*sin(x*.4));if(y>=b)return'#a893e6';if(y>=a)return l?'#bdb3f6':'#aea5f1';return s2sky(x,y,l?L:C,-6,44,.5)})});
},crest:'#a5d8ff'});
// the pink gym: a mirror wall, a rack of dumbbells, two big balls and a poster with a heart
look('bg:pinkgym',{fx(s,q,t){
 const db=(g,x,y,C,w=10)=>{for(const o of [0,w-4]){g.rect(x+o,y+1,4,5,C[0]);g.rect(x+o+1,y,2,7,C[0]);g.rect(x+o+1,y+1,2,5,C[2]);g.rect(x+o+1,y+1,1,3,C[3])}g.rect(x+4,y+2,w-8,3,'#9a8ab8');g.rect(x+4,y+3,w-8,1,W)},DB=[['#c9487f','#f0649a','#ff8fb8','#ffd9e6'],['#8a68d4','#b48cf5','#cdb0ff','#f3ecff'],['#3f9a86','#63c9b0','#9be9d2','#e2fbf3'],['#d9863c','#ffb35c','#ffd08f','#fff3dc']],
  ball=(x,y,R,sq,C)=>{const L=s2pic('ball'+R+sq,30,30,g=>{const rx=R+sq*.6,ry=R-sq,m=g.disc(g.mask(),0,0,rx,ry);g.lay(m,C[0],C[1]);g.fill(s2I(g.disc(g.mask(),-1,-1.2,rx*.86,ry*.84),g.disc(g.mask(),0,0,rx-1,ry-1)),C[2]);for(const k of [-.62,0,.62]){for(let a=-1.45;a<1.45;a+=.06)g.set(sin(k)*rx*cos(a),sin(a)*(ry-1),C[1])}g.fill(g.disc(g.mask(),-rx*.4,-ry*.45,rx*.22,ry*.18),W)});s2at(s,L,x,y+sq)};
 // the big ball gives a little hop now and then
 const p=t%46,hop=p<12?round(sin(p/12*PI)*4):0,sq=p>11&&p<14||p>43?1:0;ball(58,40-hop,10,sq,['#c9487f','#ff7fae','#ffa9c8']);ball(75,43,7,0,['#3f9a86','#7fd9c0','#aef0dc']);
 s2lay(s,'gym1',g=>{const FR=['#c98fb8','#e6c3de','#fff6fb',W];
  // the rack
  for(const x of [-17,10])s2B(g,x,17,4,34,FR,1);for(const [y,a] of [[27,[0,1]],[36,[2,0]],[45,[1,3]]]){s2B(g,-16,y,30,4,FR,1);db(g,-13,y-7,DB[a[0]],12);db(g,0,y-7,DB[a[1]],12)}
  // a rolled mat, a bottle and a pair of weights in front
  s2B(g,42,49,7,5,DB[1],1);g.rect(42,49,3,5,'#8a68d4');s2D(g,43.5,51.5,2.4,2.8,'#8a68d4','#efe4ff');g.set(43,51,'#8a68d4');s2B(g,48,49,8,5,DB[1],1);
  db(g,-3,53,DB[0],13);s2V(g,g.poly(g.mask(),[[16,46],[20,46],[20.6,48],[20.6,56],[15.4,56],[15.4,48]]),['#5f96dc','#8fc4f4','#c4e6ff',W]);g.rect(16,43,4,3,'#c9487f');g.rect(16,43,3,2,'#ff8fb8');hrt(g,18.5,51.5,'#ff5c93',0)});
 // light that slides over the mirror
 {const x0=((t*1.1)%170)-60;for(let y=5;y<36;y++)for(const [o,w] of [[0,3],[5,1]])for(let j=0;j<w;j++){const x=floor(x0+o+j-(y-5)*.5);if(x>-12&&x<43&&x!==15)s.back(x,y,W)}}
 s2lay(s,'gym2',g=>{s2all(g,(x,y)=>{if(y>=43){const v=y<46?0:y<50?1:y<56?2:3,z=11+v*4;return y===43?'#e58fb0':(floor((x-28)/z+40)+v)%2?'#ffe3ee':'#ffd0e0'}if(y>=39)return y===39?'#e58fb0':y===42?'#ffd3e2':'#fff6fa';return s2m(x,12)<6?'#ffc4d9':'#ffcee0'});
  // hearts on a string
  for(let x=-40;x<96;x++){const u=s2m(x+12,40)/40,y=-3+sin(u*PI)*5;g.set(x,y,'#d9709a');if(s2m(x+12,8)===4)hrt(g,x+.5,y+3.5,['#ff5c93','#fff6fa','#cdb0ff','#ffd257','#ff8fb8'][s2m(x>>3,5)],1)}
  // the mirror with a pale room inside
  s2B(g,-14,3,58,35,['#c98fb8','#e6c3de','#fff6fb',W],1);g.rect(-12,5,54,31,'#dceefb');g.rect(-12,28,54,8,'#f7dce9');g.rect(-12,27,54,1,'#eecde0');for(const [x,w] of [[-7,14],[23,14]]){g.rect(x,8,w,16,'#eef8ff');g.rect(x+w/2-1,8,1,16,'#dceefb');g.rect(x,15,w,1,'#dceefb')}for(let y=5;y<36;y++)for(let x=-12;x<42;x++)if(s2m(x+(y>>1),27)<5&&y<27)g.set(x,y,'#f4fbff');g.rect(15,4,1,33,'#c9a9d6');s2D(g,-4,31,4,4,'#f2b9d2','#f9cde0');
  // the poster
  s2B(g,46,7,15,19,['#c9487f','#ffd9e6','#fff6fa',W],1);s2V(g,s2H(g,53.5,15,5),['#d9437c','#f0457f','#ff6fa0','#ffc4d9']);for(const [x,w] of [[49,9],[51,5]])g.rect(x,w>6?21:23,w,1,'#cdb0ff');
  // a shelf with towels and a plant on the far right, wall bars on the far left
  g.rect(68,20,24,2,'#c98f66');g.rect(68,20,24,1,'#ffd9ae');for(const [x,k] of [[70,0],[70,1],[70,2]]){g.rect(x,17-k*3,11,3,['#e58fb0','#8a68d4','#3f9a86'][k]);g.rect(x,17-k*3,10,2,['#ffc4d9','#dccbff','#b9f0de'][k])}s2C(g,[[85,11,3],[89,12,2.8],[87,8.6,3]],S2LF);s2V(g,g.poly(g.mask(),[[84,14],[90.4,14],[89.4,20],[85,20]]),DB[0]);
  for(const x of [-34,-22])s2B(g,x,2,3,40,['#c98f66','#e8b98a','#ffd9ae','#fff0dc'],1);for(let y=6;y<40;y+=5)g.rect(-31,y,9,2,'#c98f66'),g.rect(-31,y,9,1,'#ffe3c2')});
},crest:'#ff8fbb'});
// the river path: a willow, a bench, and a family of ducks
look('bg:riverpath',{fx(s,q,t){
 // willow branches hang over the water and sway
 const fr0=(x,y,l,n,c)=>{for(let j=0;j<l;j++){const X=x+sin(t*.07+n*1.3+j*.06)*j*.09+sin(j*.5+n)*.5;s.back(X,y+j,c?'#4fae74':'#6cc48a');if(j%3===n%3){s.back(X+1,y+j,c?'#a9e6a0':'#c4f2b4');s.back(X+1,y+j+1,c?'#8fd99a':'#a9e6a0')}if((j+1)%3===n%3){s.back(X-1,y+j,c?'#8fd99a':'#a9e6a0');s.back(X-1,y+j+1,c?'#6cc48a':'#8fd99a')}}};
 [[84,2,30],[78,4,26],[73,5,34],[69,6,20],[61,6,12],[54,5,17],[50,4,28],[46,3,13],[41,1,9],[36,-1,7]].forEach(([x,y,l],n)=>fr0(x,y,l,n,1));[[87,1,24],[81,3,34],[75,5,28],[71,6,26],[56,5,24],[52,4,20],[48,3,30],[43,1,12],[38,0,8]].forEach(([x,y,l],n)=>fr0(x,y,l,n+5,0));
 s2lay(s,'riv1',g=>{const G4=['#4fae74','#7ccf8f','#a9e6a0','#dcf8c4'],X=L=>L.map(([x,y])=>[56-x,y]);
  s2V(g,g.poly(g.mask(),curve([[-15,62],[-12,50],[-10,36],[-11,22],[-14,9],[-20,-6],[0,-6],[-4,9],[-5,22],[-3,36],[-1,50],[3,62]],6).map(([x,y])=>[53-x,y])),['#96653f','#bd8656','#dba878','#f6d3a8'],1,2);s2C(g,[[88,-3,8],[78,-5,9],[68,-6,9],[58,-6,8.4],[49,-7,7],[41,-9,6.4],[35,-11,5]],G4);
  // the bench with a book and a pillow
  const B=S2RP;for(const x of [-11,5]){s2B(g,x,33,3,20,['#9a72c8','#b99cf5','#e6d9ff',W],1)}for(const y of [34,38])s2B(g,-14,y,24,4,B,1);s2B(g,-16,43,28,4,B,1);g.rect(-14,46,2,7,'#9a72c8');g.rect(8,46,2,7,'#9a72c8');s2V(g,g.poly(g.mask(),[[-11,36],[-4,35.4],[-3,43],[-10.4,43.4]]),['#c98a2b','#ffd257','#ffe9a6',W]);s2B(g,1,40,7,4,['#8a68d4','#cdb0ff','#efe4ff',W],1);g.rect(2,39,5,1,'#fff6ea');
  // grass and flowers near by
  s2V(g,g.poly(g.mask(),blob([[-44,72],[-44,57],[-24,56],[-8,58],[6,62],[18,65],[18,72]],5)),G4,1,1);s2V(g,g.poly(g.mask(),blob([[38,72],[44,62.6],[56,57.6],[74,55],[100,54],[100,72]],5)),G4,1,1);for(const [x,y,k] of [[-22,60,0],[-15,59,1],[-4,61,2],[-30,59,2],[50,61,0],[70,58,2],[78,57,1],[88,57,0]])flo(g,x,y,['#ff7fab',W,'#cdb0ff'][k])});
 // ducks: the mother and three little ones
 {const X=round(112-s2m(t*.22+92,176)),duck=(x,y,z)=>z?spr(s,x,y,'...kkk......./..kwKwk....../ooowwwk..kk../..kwwwkkkwwk./...kwwwwwswk./...kwwsswwwk./....kwwwwwk..',{k:'#d9a34a',w:'#fffaf0',s:'#f3dfc0',o:'#ff9a4a',K},1):spr(s,x,y,'..kk.../.kyKk../ooyyk.k/.kyyyyk/..kyyk.',{k:'#e0a32e',y:'#ffdc66',o:'#ff8f4a',K},1);
  [[0,37,1],[16,41,0],[25,40,0],[34,41,0]].forEach(([o,y,z],n)=>{const Y=y+round(sin(t*.16+n*1.4)*.7);duck(X+o,Y,z);const yy=Y+(z?7:5);s.rect(X+o+1,yy,z?12:7,1,'#e9faff',1);s.rect(X+o+4+(t>>2)%3,yy+1,z?8:4,1,'#c9eeff',1)})}
 s2lay(s,'riv2',g=>{const G4=['#6cc48a','#95dc9c','#bff0ae','#e6fbd0'];
  // a lamp with a basket of flowers, the path
  g.rect(-23,14,2,42,'#9a72c8');g.rect(-23,14,1,42,'#dccbff');s2V(g,g.poly(g.mask(),[[-26,6],[-18,6],[-19.4,14],[-24.6,14]]),['#9a72c8','#ffd257','#fff3b8',W]);s2P(g,[[-27.4,6.6],[-22,2],[-16.6,6.6]],'#9a72c8','#b99cf5');s2C(g,[[-26,22,2.8],[-22,23,2.8],[-18,22,2.8]],['#4fae74','#7ccf8f','#a9e6a0','#dcf8c4']);for(const [x,y] of [[-27,21],[-22,22],[-18,21]])flo(g,x,y,'#ff7fab');
  s2all(g,(x,y)=>{if(y<46)return;const e=47+round(sin(x*.12)*.9),f=59+round(sin(x*.07+1)*2);if(y===e)return'#8fd99a';if(y>e&&y<e+2)return'#bff0ae';if(y>=f)return y===f?'#8fd99a':s2m(x*5+y*3,13)<2?'#8fd99a':'#a9e6a0';return y<e?0:y===e+2?'#e0bd8f':y===f-1?'#fff6e2':s2n(x>>1,y)<.05?'#e6c69c':'#f7e2bf'});
  // far bank: bushes, poplars, hills
  s2C(g,[[-34,28,6],[-25,29,5],[-14,28,5],[-5,29,4],[18,29,4],[26,28,5],[35,29,4],[62,29,5],[71,27,6],[80,29,5],[90,27,6]],G4);for(const [x,h] of [[1,16],[7,22],[13,15]])s2V(g,g.poly(g.mask(),blob([[x,32],[x-3.4,29],[x-3,31-h*.55],[x,30-h],[x+3,31-h*.55],[x+3.4,29]],5)),G4)});
 for(const [x,y,r] of [[-8,7,4],[24,4,4.6],[70,12,3.4],[112,5,4]])puff(s,((x+t*.04+45)%150)-45,y,r);
 s.all((x,y)=>{if(y>=33){return s2rip(x,y,t,y<37?4:7,.18)?'#e3f7ff':y===33?'#d9f3ff':y<38?'#a5dcf7':'#8fd0f2'}if(y>=30)return y===30?'#d6f7c4':'#a9e6a0';const a=24+round(sin(x*.06+1)*3),b=28+round(sin(x*.09+4)*1.6);if(y>=b)return y===b?'#e6fbd0':'#c9f2bc';if(y>=a)return'#d3e6f7';return s2sky(x,y,['#9fd8ff','#bfe6ff','#ddf2ff','#fff8e2'],-4,28)});
},crest:'#8fe0a0'});
// the dance studio: a barre in front of the mirror, pointe shoes on a ribbon, a tutu, light from a tall window and a white piano
look('bg:dancestudio',{fx(s,q,t){
 // notes from the piano, dust in the light
 for(let j=0;j<4;j++){const u=fr(t*.014+j/4),x=70+sin(u*6+j*2)*4-u*8,y=16-u*22;if(u<.9)spr(s,x,y,j%2?'..nnn/..n.n/..n.n/nnnnn/nn.nn':'..n./..nn/..n./nnn./nn..',{n:['#ff5c93','#9a78e0'][j%2]},1)}
 for(let j=0;j<12;j++){const u=fr(t*.006+j*.083),x=-20+j*3.4+u*10,y=8+s2m(j*13,30)+u*8;if(sin(t*.1+j*2)>-.2)s.back(x,y,'#fffdf0')}
 const sw=round(sin(t*.08)*1.2);s2lay(s,'dan1'+sw,g=>{const WO=['#a8683c','#d99a66','#f2c79a','#ffe9cf'],PS=['#d0608f','#f78fb3','#ffb8d0','#ffe6ee'];
  // the barre runs through the room
  for(const x of [-28,14,40,82]){g.rect(x,33,2,6,WO[0]);g.rect(x,33,1,6,WO[2])}g.rect(-40,30,136,4,WO[0]);g.rect(-40,31,136,2,WO[2]);g.rect(-40,31,136,1,WO[3]);
  // ribbons and shoes hang from a hook
  const rb=(P,k,l)=>{for(const [x,y] of curve(P,9)){g.rect(x,y,2,1,k);g.set(x,y,l)}};rb([[52,5],[48+sw*.3,9],[46.4+sw*.6,14],[45+sw,20]],'#ff94bd','#ffd3e2');rb([[52,5],[51+sw*.3,10],[50+sw*.6,15],[49.6+sw,20]],'#f78fb3','#ffc4d9');rb([[52,5],[54.6+sw*.3,9],[55.6+sw*.6,14],[55.6+sw,19]],'#f78fb3','#ffc4d9');rb([[52,5],[57+sw*.3,9],[60+sw*.6,14],[60.4+sw,19]],'#ff94bd','#ffd3e2');for(const k of [-1,1])s2P(g,[[52.5,4.6],[52.5+k*6,1],[52.5+k*7,7.6]],'#d0608f','#ff94bd');
  const shoe=(x,y,k)=>{const R=L=>L.map(([a,b])=>[x+a+b*k*.1,y+b]);s2V(g,g.poly(g.mask(),R(blob([[-3.6,-1],[0,-2.4],[3.6,-1],[4.6,4],[4.2,10],[3,16],[2.6,19],[-2.6,19],[-3,16],[-4.2,10],[-4.6,4]],5))),['#d0608f','#f58fb3','#ffb3cd','#ffe3ec'],1,1);g.fill(g.poly(g.mask(),R(blob([[-2.4,.6],[0,-.4],[2.4,.6],[2.6,4],[0,7.4],[-2.6,4]],5))),'#d9709a');g.fill(g.poly(g.mask(),R(blob([[-1.4,1.6],[0,1],[1.4,1.6],[1.4,3.6],[0,5],[-1.4,3.6]],4))),'#f7a9c4');const [[u,v]]=R([[-2,18]]);g.rect(u,v-.6,4,1,'#fff0f6')};shoe(47.6+sw,21,-1);shoe(58+sw,20,1);
  // a tutu on its hanger over the barre
  const T=['#d9709a','#ffa9c8','#ffcfe0','#fff0f6'];g.rect(3,10,1,4,'#c98a2b');s2L(g,3.4,13,-2,17,'#c98a2b');s2L(g,3.6,13,9,17,'#c98a2b');s2V(g,g.poly(g.mask(),[[-1.4,16],[1,16],[3.6,18.6],[6.4,16],[8.8,16],[8,22],[7.4,27],[0,27],[-.6,22]]),PS);
  for(const [w,h,y,C] of [[15,5,30,T],[13,4.4,28.4,['#d9709a','#ffc4d9','#ffe0eb',W]]]){const P=[];for(let a=0;a<=20;a++){const u=a/20,b=PI*(1+u);P.push([3.7+cos(b)*w*(1+(a%2)*.05),y+sin(b)*h])}for(let a=20;a>=0;a--){const u=a/20;P.push([3.7+(u*2-1)*w,y+1.6+(a%2)*1.8+(1-abs(u*2-1))*1.4])}s2V(g,g.poly(g.mask(),P),C)}for(let a=-6;a<=6;a++)s2L(g,3.7+a*.7,27,3.7+a*2,30.4,'#ffb3cd');spr(g,1,24,'.p.p./ppppp/.ppp./p...p',{p:'#ff5c93'});
  // the piano in the corner
  const PI_=['#b58fc9','#dcc8ec','#fbf6ff',W];s2V(g,g.poly(g.mask(),[[68,20],[92,20],[92,52],[68,52]]),PI_,1,2);s2B(g,62,33,12,5,PI_,1);for(let x=63;x<72;x+=1)g.rect(x,34,1,2,x%3?W:'#8f6cb0');g.rect(63,38,2,14,PI_[0]);g.rect(63,38,1,14,PI_[2]);s2B(g,66,18,30,3,PI_,1);s2B(g,71,25,9,7,['#c9a9d6','#fff6fa',W,''],1);g.rect(73,27,5,1,'#c9a9d6');g.rect(73,29,4,1,'#c9a9d6');s2V(g,g.poly(g.mask(),[[84,12],[89,12],[88,18],[85,18]]),PS);for(const [x,y] of [[83,9],[87,8],[90,10]])ros(g,x,y,2.6)});
 s2lay(s,'dan2',g=>{const WO=['#c98f66','#e6b283','#f2c79a'];s2all(g,(x,y)=>{if(y>=43){const u=(x-28)/(y-24),k=floor(u*5+100);return y===43?'#a8683c':fr(u*5+100)<.1+.02*(y-43)*0?'#d9a070':[WO[2],'#efc090','#f6d0a6'][k%3]}if(y>=39)return y===39?'#e0a9c0':y===42?'#f0c4d6':'#fff6fa';return s2m(x,14)<7?'#ffeef0':'#ffe7ea'});
  // light on the floor
  for(let y=44;y<64;y++)for(const [a,w] of [[-26,9],[-14,9]]){const x0=a+(y-44)*1.15;for(let j=0;j<w+(y-44)*.2;j++)g.set(x0+j,y,'#fff0cf')}
  // the tall window
  const m=k=>{const w=g.disc(g.mask(),-15,8,11-k,13-k);g.poly(w,[[-26+k,8],[-4-k,8],[-4-k,38-k],[-26+k,38-k]]);return w};s2V(g,m(0),['#c98fb8','#e6c3de','#fff6fb',W]);g.fill(m(2),'#cdeaff');const w=m(2);for(const [x,y,r] of [[-24,30,5],[-17,33,5],[-8,31,5]])g.fill(s2I(g.disc(g.mask(),x,y,r,r),w),'#bfeccb');for(const [x,y,r] of [[-22,26,3],[-9,27,2.6]])g.fill(s2I(g.disc(g.mask(),x,y,r,r),w),'#ffc4d9');for(let y=-4;y<37;y++)g.rect(-16,y,2,1,'#fff6fb');for(const y of [6,18,29])g.rect(-24,y,18,1,'#fff6fb');
  // the mirror in a golden frame, with the room in it, paler
  s2B(g,14,-1,30,38,S2GO,2);g.rect(17,2,24,32,'#e3f1fb');for(let y=2;y<34;y++)for(let x=17;x<41;x++){const u=x+(y>>1);if(y>26)g.set(x,y,'#f6dfcf');else if(u>24&&u<29||u===31)g.set(x,y,'#f6fcff')}s2D(g,29,-2,4,2.6,'#c98a2b','#ffd873')});
},crest:'#ff94bd'});
// the book nook: colourful shelves, a soft armchair with a blanket, a warm lamp and a cat that sleeps on the books
look('bg:booknook',{fx(s,q,t){
 const br=sin(t*.1)>0?1:0;
 // the cat breathes on its pile of books
 spr(s,45,37-br,'..k...k......../.kak.kak.kkkk../.kaakaakkaaaak./kaaaaaaaaaaaaak/kaeeaeeaaaasaak/kbaappabaaasaak'+(br?'/kbaappabaaaaaak':'')+'/.kaaaaakttttttk/..kkkkkkkkkkkk.',{k:'#b8672e',a:'#ffc07f',e:'#8a4a20',p:'#ff7f9f',b:'#ff9f8a',s:'#ee9650',t:'#ffdcb0'},1);if(t%50<34)spr(s,51-(t%50)*.06,30-(t%50)*.24,(t%50)>14?'zzzz/..z./.z../zzzz':'zzz/.z./zzz',{z:'#9a78e0'},1);
 const fl=(t>>2)%9===0;
 s2lay(s,'boo1',g=>{const bk=(x,y,w,k,l)=>{const e=mix(k,'#5a2a6a',.42);g.rect(x,y,w,4,e);g.rect(x+1,y+1,w-2,2,k);g.rect(x+1,y+1,w-2,1,l);g.rect(x+w-3,y+1,2,2,'#fff6ea')};
  bk(44,45,16,'#ff8fb8','#ffc4d9');bk(46,49,15,'#8fdcc4','#c9f4e6');bk(43,53,18,'#b99cf5','#e0d0ff');bk(17,52,13,'#ffd257','#fff3b8');bk(18,48,11,'#ff8fb8','#ffc4d9');
  // a cup of tea on the small pile
  s2V(g,g.poly(g.mask(),[[19,43],[26,43],[25,48],[20,48]]),['#c9487f','#ffb3cd','#ffe0ea',W]);g.rect(26,44,2,3,'#c9487f');g.rect(26,45,1,1,'#fff6ea');
  // the armchair
  const V=['#3f9a86','#6fcab2','#9be3cd','#cff6ea'];s2V(g,g.poly(g.mask(),blob([[-19,46],[-20,24],[-15,17],[-5,15],[5,17],[10,24],[10,46]],5)),V,1,2);for(const k of [-1,1])for(let y=0;y<15;y++)g.set(-5+k*(3+y*.34),19+y,V[1]);g.rect(-6,18,3,1,V[1]);s2V(g,g.poly(g.mask(),blob([[-13,38],[-5,36.4],[7,38],[8,45],[-13,46]],4)),V);
  s2V(g,g.poly(g.mask(),blob([[-24,34],[-19,31],[-13,34],[-12,52],[-23,53]],4)),V,1,1);s2V(g,g.poly(g.mask(),blob([[4,34],[9,31],[15,34],[15,53],[4,52]],4)),V,1,1);g.rect(-13,46,18,7,V[0]);g.rect(-13,46,18,5,V[1]);for(const x of [-21,10])g.rect(x,53,3,4,'#a8683c');
  // a knitted blanket over the arm and a heart pillow
  s2V(g,s2H(g,-7,33,6.4),['#c9386f','#ff6fa0','#ff94bd','#ffd3e2'],1,1);const bl=g.poly(g.mask(),[[1.6,32],[9,30],[16.4,33],[16.8,48],[2,47]]);g.lay(bl,'#d9863c','#fff0d8');const D=g.dist(bl);for(let y=30;y<50;y++)for(let x=0;x<18;x++){const n=(y+8)*136+x+40;if(D[n]>1.1){const r=(y-30)%9,z=x%4;g.c[n]=r<3?'#ff9cc0':r<6?(r===4?z===1:z!==1&&z<3)?'#ffd9a0':'#fff6ea':'#c9b0f7'}}for(let x=3;x<17;x+=2)g.rect(x,48,1,2,'#d9863c')});
 // the lamp
 s2lay(s,'boo2'+(fl?1:0),g=>{const GO=S2GO;g.rect(62,16,2,36,GO[0]);g.rect(62,16,1,36,GO[2]);s2D(g,63,52,6,2,GO[0],GO[2]);s2V(g,g.poly(g.mask(),[[58,4],[68,4],[73,17],[53,17]]),['#d9709a','#ffa9c8','#ffd3e2','#fff0f6']);for(let x=54;x<73;x+=2)g.set(x,17,'#ffd873');g.rect(56,15,14,1,'#fffbe0')});
 s2lay(s,'boo3',g=>{const WO=['#b58fc9','#d9c2ec','#f3e8fc','#fffbff'],CO=['#ff8fb8','#ffd257','#8fdcc4','#b99cf5','#ffa98a','#8fc4f4','#ff6fa0','#fff0f6','#c9ecb0','#e0a8f0'],R=rng(5);
  s2all(g,(x,y)=>y>=44?(y===44?'#a8683c':s2m(x+floor((y-45)/5)*9,18)===0||(y-45)%5===4?'#d9a070':'#f0c394'):y>=41?y===41?WO[0]:WO[2]:'#ffe9e0');
  s2D(g,30,53,40,8,'#d9709a','#ffc4d9');s2D(g,30,53,37,6.6,'#fff0f6','#ffa9c8');s2D(g,30,53,35,5.6,'#ffa9c8','#ffb9d2');
  // shelves left and right
  for(const [x0,x1] of [[-40,13],[46,95]]){g.rect(x0,-8,x1-x0+1,50,WO[0]);for(let y=-6;y<40;y+=12){g.rect(x0,y,x1-x0+1,10,'#cfa9d9');g.rect(x0,y+10,x1-x0+1,2,WO[2]);g.rect(x0,y+11,x1-x0+1,1,WO[0]);let x=x0+1;while(x<x1){const w=2+(R()*2.4|0),h=6+(R()*4|0),k=CO[R()*CO.length|0];if(R()<.1){x+=3;continue}if(x+w>x1)break;const e=mix(k,'#5a2a6a',.32);g.rect(x,y+10-h,w,h,k);g.rect(x+w-1,y+10-h,1,h,e);g.rect(x,y+10-h+2,w,1,mix(k,W,.6));x+=w}}for(const x of [x0,x1-1,x0+27])g.rect(x,-8,2,50,WO[2]),g.rect(x+1,-8,1,50,WO[0])}
  for(const [x,y] of [[2,14],[52,26]]){g.rect(x,y,8,2,'#cfa9d9')}
  // a round-topped window with evening light and a curtain
  const m=k=>{const w=g.disc(g.mask(),29.5,12,14.6-k,14.6-k);g.poly(w,[[15+k,12],[44-k,12],[44-k,38-k],[15+k,38-k]]);return w};s2V(g,m(0),WO);const w=m(2);for(let n=0;n<w.length;n++)if(w[n]){const x=n%136-40,y=(n/136|0)-8;g.c[n]=s2n(x*3,y)<.03&&y<14?W:s2sky(x,y,['#a99bf0','#c9aff4','#eec3ee','#ffd9e0','#ffeede'],-2,36)}for(let y=-1;y<37;y++)if(m(2)[(y+8)*136+29+40])g.set(29,y,WO[2]);g.rect(17,20,25,1,WO[2]);g.rect(12,37,35,3,WO[0]);g.rect(12,37,35,2,WO[3]);
  s2glow(g,g.poly(g.mask(),[[53,17],[73,17],[88,54],[38,54]]),'#ffe9a6',.3);s2glow(g,g.poly(g.mask(),[[55,17],[71,17],[80,54],[46,54]]),'#fff3c4',.28);s2glow(g,g.disc(g.mask(),63,11,16,12),'#fff3c4',.26)});
},crest:'#ffc46b'});
// the hot spring: steam over milky water, snow on the stones, and somebody who came to bathe with a yuzu on the head
look('bg:hotspring',{fx(s,q,t){
 const F=s2free(s);
 for(let j=0;j<22;j++){const u=fr(t*.007*(1+j%3*.4)+j*.137),x=-38+s2m(j*31,132)+sin(u*8+j)*3;s.rect(x,-8+u*50,j%4?1:2,j%4?1:2,W,1)}
 s2lay(s,'hot1',g=>{const ST=['#8a7fb8','#a99fd2','#c6bfe6','#e4dff6'],SN=['#a9c0ec','#dbe6fb','#f6faff',W],WO=S2WO,
   st=(x,y,w,h,n=1)=>{s2V(g,g.disc(g.mask(),x+w/2,y+h/2,w/2,h/2),ST,1,2);if(n){const m=s2I(g.disc(g.mask(),x+w/2,y+h/2,w/2+.6,h/2+.8),g.poly(g.mask(),[[x-2,y-2],[x+w+2,y-2],[x+w+2,y+h*.34],[x+w*.72,y+h*.5],[x+w*.5,y+h*.38],[x+w*.26,y+h*.52],[x-2,y+h*.36]]));s2V(g,m,SN,1,1)}};
  // stones to both sides, the bucket with its towel
  st(-42,52,20,16);st(-27,50,17,15);st(-13,52,16,14);st(1,56,14,12);st(82,50,20,18);st(68,51,17,15);st(41,57,13,10);st(52,52,19,14);
  {const z=-4;s2V(g,g.poly(g.mask(),[[51+z,40],[66+z,40],[64.4+z,54],[52.6+z,54]]),WO,1,2);for(const x of [55,59,62])g.rect(x+z,42,1,11,WO[1]);g.rect(51+z,44,15,2,'#c98a2b');g.rect(51+z,44,15,1,'#ffd873');g.rect(52+z,50,13,1,'#c98a2b');s2D(g,58.5+z,40.4,7.4,2,WO[0],WO[1]);for(let a=0;a<=PI;a+=.06)g.rect(58.5+z+cos(a)*7,39-sin(a)*7,1,2,WO[0]);s2V(g,g.poly(g.mask(),[[60+z,38],[67+z,38],[69+z,47],[68+z,49],[63+z,48],[62+z,41]]),['#c9487f','#ff94bd','#ffd3e2',W]);g.rect(63+z,45,5,1,'#ff5c93')}
  // the bather
  const CP=['#96653f','#bd8656','#d9a878','#f3d0a6'];s2V(g,g.poly(g.mask(),blob([[-8,47],[-8,38],[-4,34],[3,34],[8,35],[11,38],[11.4,43],[8,45],[7,47]],5)),CP,1,2);s2D(g,-4.6,34,2,1.8,CP[0],CP[2]);s2D(g,1,33.4,1.8,1.6,CP[0],CP[2]);s2D(g,5,34,2,1.8,CP[0],CP[2]);g.rect(9,38,2,2,'#7a4a2a');g.rect(3,38,3,1,'#5a3424');g.set(2,39,'#5a3424');g.set(6,39,'#5a3424');g.rect(3,41,3,1,'#ff9f9a');g.rect(8,43,3,1,'#7a4a2a');
  s2V(g,g.disc(g.mask(),-1.6,31,3.4,3),['#d9922e','#ffbe3b','#ffd95c','#fff3b8']);g.rect(-2,27,2,1,'#3fa06a');g.set(0,27,'#8fe0a0');for(const [a,b] of [[-11,46],[-6,47],[0,47],[6,47],[11,46]])g.rect(a,b,3,1,W)});
 // paper lanterns on a rope
 for(const [n,x] of [-22,3,28,53,78].entries()){const w=round(sin(t*.09+n)*1.2),L=s2pic('hotlamp',20,22,g=>{g.rect(-1,-9,2,2,'#a8683c');s2V(g,g.disc(g.mask(),0,0,5.6,6.6),['#e0703f','#ffa24e','#ffcb7a','#fff3c4'],1,1);for(const j of [-4,-1,2,5])for(let i=-5;i<5;i++)if(g.get(i,j)&&g.get(i,j)!=='#e0703f')g.set(i,j,'#ffb45e');g.rect(-3,-7,6,1,'#a8683c');g.rect(-3,6,6,1,'#a8683c');g.rect(-1,7,2,3,'#ff5c93');hrt(g,.5,.5,'#ff5c93',0)});s2at(s,L,x+w,11)}
 for(let x=-40;x<96;x++)s.back(x,-1+sin(s2m(x+22,25)/25*PI)*3,'#a8683c');
 // yuzu that bob on the water
 for(const [x,y,n] of [[17,50,0],[40,48,1],[31,55,2],[72,47,3]]){const Y=y+round(sin(t*.12+n*2)*.7);spr(s,x,Y,'.ggo./oyyyo/yWyyo/oyyyo/wwwww'.replace('.ggo.','.oGo.'),{o:'#d9922e',y:'#ffd257',W,G:'#3fa06a',w:'#f2fffd'},1)}
 s2lay(s,'hot2',g=>{const ST=['#9a90c6','#b8afdd','#d2ccee','#ece8fa'],SN=['#a9c0ec','#dbe6fb','#f6faff',W];
  for(const [x,y,w,h] of [[-36,36,13,9],[-25,34,14,10],[-13,36,12,9],[8,37,11,8],[18,36,13,8],[30,37,12,8],[41,36,13,8],[53,37,12,8],[64,35,14,10],[77,36,14,9],[90,35,12,9]]){s2V(g,g.disc(g.mask(),x+w/2,y+h/2,w/2,h/2),ST,1,2);const m=s2I(g.disc(g.mask(),x+w/2,y+h/2,w/2+.6,h/2+.8),g.poly(g.mask(),[[x-2,y-2],[x+w+2,y-2],[x+w+2,y+h*.34],[x+w*.7,y+h*.52],[x+w*.46,y+h*.4],[x+w*.24,y+h*.54],[x-2,y+h*.36]]));s2V(g,m,SN)}
 });
 // the pool
 for(let y=41;y<64;y++)for(let x=-40;x<96;x++)s.back(x,y,s2rip(x,y,t*.7,y<48?5:8,.17)?W:y<44?'#c9f3f0':y<50?'#aee9ea':'#93dde6');
 s2lay(s,'hot3',g=>{const SN=['#a9c0ec','#dbe6fb','#f6faff',W];s2all(g,(x,y)=>s2sky(x,y,['#b9a6f2','#d6b8f4','#f3c9ea','#ffd9e2','#ffeadc'],-6,34));
  // mountains with snow, pines
  for(const [x,h,w,C,e] of [[14,27,30,['#b09ae6','#c3b0ef'],0],[70,33,34,['#b09ae6','#c3b0ef'],0],[-22,29,30,['#a088dc','#b6a1ea'],1],[42,20,24,['#a088dc','#b6a1ea'],1]]){for(let y=0;y<h;y++){const k=y/h*w;for(let i=-k;i<=k;i++){const X=round(x+i),Y=38-h+y,cap=y<h*.34+((X*5)%7+7)%7*.5-1;g.set(X,Y,cap?i<k*.1?W:'#dfe4fb':i<k*.15?C[1]:C[0])}}}
  const pine=(x,y,h)=>{for(let j=0;j<3;j++){const b=y-j*h*.26,w=h*(.36-j*.08);s2V(g,g.poly(g.mask(),[[x-w,b],[x,b-h*.44],[x+w,b]]),['#3f9a86','#62bfa4','#86d9bd','#c4f3e0']);s2P(g,[[x-w*.62,b-h*.16],[x,b-h*.44],[x+w*.62,b-h*.16],[x+w*.3,b-h*.1],[x,b-h*.18],[x-w*.3,b-h*.1]],SN[2],W)}g.rect(x-1,y,2,3,'#a8683c')};pine(-32,38,24);pine(-18,38,19);pine(66,38,22);pine(80,38,27);pine(92,38,20);g.rect(-40,38,136,6,'#eef4ff')});
 // steam
 for(const z of [0,1]){const M=new Uint8Array(9792);for(const [x,o,h] of [[-15,0,30],[13,.4,24],[25,.8,22],[46,.2,30],[64,.6,28],[80,.1,28],[-31,.5,26]])for(let j=0;j<8;j++){const u=fr(t*.01+o+j/8),R=(u<.25?u*4:1.2-u)*3.6+.4-z*1.2;if(R>0)s2disc(M,x+sin(u*6+x+t*.02)*3.6,43-u*h,R,R*1.1)}s2veil(s,F,M,W,z?.5:.38)}
},crest:'#ffb45e'});
// the coral garden: a pink fan, an anemone that waves, two fish that visit each other
look('bg:coralgarden',{fx(s,q,t){
 // the anemone: soft arms with round tips
 const AN=(x,y,n,l,C)=>{const L=[];for(let j=0;j<n;j++){const u=j/(n-1)*2-1,P=[],h=l*(1-abs(u)*.24+(j%2?.12:0));for(let d=0;d<=h;d+=.7)P.push([x+u*4+u*d*.62+sin(t*.12+j*1.1-d*.24)*d*.1,y-d]);L.push(P)}for(const P of L){const [a,b]=P[P.length-1];s.disc(a+1,b,1.7,C[3],1);s.back(a,b-1,W)}for(const P of L)for(const [X,Y] of P){s.back(X,Y,C[2]);s.back(X+1,Y,C[1])}for(const P of L){const [a,b]=P[P.length-1];s.disc(a+1,b,2.7,C[0],1);for(const [X,Y] of P){s.back(X-1,Y,C[0]);s.back(X+2,Y,C[0])}}s.disc(x+1,y+2,7,C[1],1,3);s.disc(x+1,y+2,8,C[0],1,4)};
 // two fish swim to and fro
 const fish=(x,y,f,k)=>{const C=[['#d9702e','#ffc94d','#fff0a8','#ff6fa0'],['#8a5fd0','#ff9cc4','#ffd9e8','#b48cf5']][k],L=s2pic('cfish'+k+((t>>2)%2),24,20,g=>{const w=(t>>2)%2,m=g.disc(g.mask(),-1,0,7,5.6);s2V(g,g.poly(g.mask(),[[4,0],[10,-5+w],[9,0],[10,5-w]]),[C[0],C[3],C[3],C[2]]);s2V(g,g.poly(g.mask(),[[-4,-4],[1,-9],[5,-3]]),[C[0],C[3],C[3],C[2]]);s2V(g,g.poly(g.mask(),[[-2,4],[2,8],[4,3]]),[C[0],C[3],C[3],C[2]]);s2V(g,m,[C[0],C[1],C[1],C[2]]);const D=g.dist(m);for(let y=-6;y<7;y++)for(const [a,b] of [[-3,2],[1,2],[4,1]])for(let i=0;i<b;i++){const n=(y+10)*24+a+i+12;if(D[n]>1.1)g.c[n]=k?W:C[3]}g.rect(-6,-2,2,2,K);g.set(-6,-2,W);g.rect(-5,1,2,1,'#ff8fa8');g.rect(-1,1,2,1,C[0])});s2at(s,L,x,y,f)};
 {const a=t*.018,x=55+sin(a)*6,b=t*.015+2,X=4+sin(b)*6;fish(x,16+sin(t*.09)*1.5,cos(a)>0,0);fish(X,15+sin(t*.08+1)*1.5,cos(b)>0,1)}
 for(let j=0;j<12;j++){const u=fr(t*.012+j*.083),x=[-10,2,50,64,-26,74,18,40,56,-16,84,30][j]+sin(u*9+j)*2;s2bub(s,x,50-u*60,j%4===1?2:j%2)}
 AN(52,51,6,15,['#cf5a8c','#ff8fb0','#ffb9cb','#fff0b0']);AN(-15,54,6,12,['#d97a3a','#ffab6b','#ffcf9c','#fff3c4']);
 s2lay(s,'cor1',g=>{const SA=['#e0b58a','#fbd9ae','#ffeccb','#fffaf0'],cor=(x,y,L,C,w=2.4)=>{const m=g.mask();for(const [a,b,c,d] of L)for(let u=0;u<=1;u+=.05)g.disc(m,x+lerp(a,c,u),y+lerp(b,d,u),w);s2V(g,m,C,1,1)};
  // sand with shells and a starfish
  s2V(g,g.poly(g.mask(),blob([[-46,74],[-46,54],[-28,51],[-10,52],[8,55],[26,58],[44,54],[62,51],[82,52],[102,54],[102,74]],5)),SA,1,1);for(const [x,y,w] of [[-20,57,8],[4,60,9],[34,61,8],[66,56,9],[84,59,7]])g.rect(x,y,w,1,SA[1]);
  s2star(g,18,53);s2scal(g,41,60,['#8a68d4','#cdb0ff','#efe4ff']);
  // the fan
  const F=['#8a68d4','#a987ee','#cbb3ff','#e3d6ff'],m=g.poly(g.disc(g.mask(),0,37,12.6,11.6),[[-8,42],[8,42],[3.4,54],[-2.4,54]]);for(let a=PI*.9;a<PI*2.12;a+=.34)g.disc(m,cos(a)*12,37+sin(a)*11.4,3.2,3.2);g.lay(m,F[0],F[2]);const D=g.dist(m),V=(x,y,a,l,w,d)=>{const X=x+cos(a)*l,Y=y+sin(a)*l*1.1;for(let u=0;u<=1;u+=.06){const n=(floor(lerp(y,Y,u))+8)*136+floor(lerp(x,X,u))+40;for(let e=0;e<w;e++)if(D[n+e]>1.1)g.c[n+e]=F[1]}if(d>0){V(X,Y,a-.4,l*.84,max(1,w-1),d-1);V(X,Y,a+.4,l*.84,max(1,w-1),d-1)}};g.fill(s2I(g.disc(g.mask(),-3.6,32,6.4,6.4),m),F[3]);{const D2=g.dist(m);for(let n=0;n<m.length;n++)if(m[n]&&D2[n]<=1.1)g.c[n]=F[0]}V(0,53,-PI/2,6.6,2,4);
  // stag coral, tubes, a round brain coral
  cor(68,54,[[0,0,0,-14],[0,-6,-8,-15],[0,-9,8,-19],[-8,-15,-8,-23],[8,-19,7,-28],[0,-14,-1,-26],[3,-12,14,-14]],['#e07432','#ff9c54','#ffc282','#fff0d0']);
  for(const [x,y,h] of [[-24,52,22],[-30,53,15],[-18,54,16]]){s2V(g,g.poly(g.mask(),[[x-3,y],[x-3.6,y-h],[x+3.6,y-h],[x+3,y]]),S2LI,1,2);s2D(g,x,y-h,3.8,1.6,'#8a68d4','#7a58c4')}
  const bc=(x,y,r,C)=>{s2V(g,g.disc(g.mask(),x,y,r,r*.8),C,1,2);for(let j=-1;j<=1;j++)for(let a=-r*.7;a<r*.7;a++)g.set(x+a,y+j*r*.42+(floor(a)&2?1:0),C[1])};bc(60,53,6,['#3f9a86','#63c9b0','#a5ecd6','#e2fbf3']);bc(86,52,8,['#c98a2b','#ffc04d','#ffe08a','#fff6cf']);bc(8,55,5,['#c9487f','#ff7fae','#ffb8d0','#ffe9f1'])});
 const ph=[0,1,2,1][(t>>3)%4];s2lay(s,'cor2'+ph,g=>s2all(g,(x,y)=>{const f=x+(y+8)*.5,l=[[-18,6],[6,8],[30,5],[56,9],[80,6],[108,8]].some(([c,w],j)=>abs(f-c-((j+ph)%3)*1.3)<w*(.55+(y+8)*.012));const a=40-round(4*sin(x*.15+2)+2.4*sin(x*.37)),b=45-round(3*sin(x*.19+4)+2*sin(x*.43+1));if(y>=54)return'#ffeccb';if(y>=b)return'#7cc0ea';if(y>=a)return l?'#a5e0f3':'#8fd2ef';return s2sky(x,y,l?['#e6fff4','#d3fbf2','#bff4f2','#b0ecf4']:['#c9f9ec','#aef2ea','#96e6ec','#8adcf0'],-6,46,.5)}));
},crest:'#8fe6e0'});
// a bed of clouds at sunrise: a sleeping moon for a pillow, stars on strings
look('bg:cloudbed',{fx(s,q,t){
 // stars on strings
 const ST='...k.../...k.../..kyk../kkyyykk/kyWyyyk/.kyyyk./.kyyyk./kyykyyk/kkk.kkk';
 [[-24,12],[-13,3],[0,14],[8,4],[18,-1],[27,-3],[37,1],[72,12],[82,3],[-34,5]].forEach(([x,l],n)=>{const w=sin(t*.05+n*1.7)*1.4,y=l+3;spr(s,x-3+w,y,ST,{k:'#d99a3c',y:(t>>3)%10===n?'#fff3b8':'#ffd257',W},1);for(let Y=-8;Y<y;Y++)s.back(x+w*(Y+8)/(y+8),Y,'#e6b8d9')});
 const zz=t%46;spr(s,52-zz*.1,8-zz*.2,zz>18?'zzzz/..z./.z../zzzz':'zzz/.z./zzz',{z:'#9a78e0'},1);
 const br=round(sin(t*.09)*.8);
 s2lay(s,'bed1',g=>{const PI2=['#e58fb0','#ffd9e6','#fff6fa',W];
  // a lace pillow, and a quilt over the edge of the bed
  s2V(g,g.poly(g.mask(),blob([[-9,40],[1,42],[11,38.4],[13,45],[12,52],[1,51],[-9,53],[-11,46]],5)),PI2,1,2);for(const [x,y] of [[-9,40],[11,38.6],[12,52],[-9,53]])s2D(g,x,y,2,2,'#e58fb0','#ff9cc4');hrt(g,1.5,46.5,'#ff8fb8',1);
  const Q=['#c9487f','#ffb3cd','#fff0f6','#cdb0ff','#ffe3a0'],m=g.poly(g.mask(),blob([[46,48],[58,46.4],[74,47.6],[90,46],[104,52],[104,74],[44,74],[42,62],[44,54]],5));g.lay(m,Q[0],Q[1]);const D=g.dist(m);for(let y=40;y<64;y++)for(let x=40;x<96;x++){const n=(y+8)*136+x+40;if(D[n]>1.1){const a=floor((x-40)/7),b=floor((y-40)/6),u=s2m(x-40,7),v=s2m(y-40,6);g.c[n]=u===0||v===0?'#fffafc':[Q[1],Q[3],Q[2],Q[4]][s2m(a+b*2,4)]}}for(const [x,y] of [[50,49],[64,55],[57,61],[78,49],[92,55],[85,61]])hrt(g,x+.5,y+.5,'#ff6fa0',0)});
 s2bank(s,'bedc1',132,55+br*.4,t*.1,s2cl(12,11,11,7.4),['#f3b6cf','#ffdfe6','#fff9f6',W],'#ffdfe6');s2bank(s,'bedc2',117,47,t*.16+20,s2cl(13,9,8.4,6),['#eab4d8','#fddbe8','#fff2f2','#fffdf8'],'#fddbe8');
 // the moon with its night cap
 s2lay(s,'bedm',g=>{const M=['#dba23f','#ffd873','#ffedaa','#fffbe2'],m=s2X(g.disc(g.mask(),57,28,15,16),g.disc(g.mask(),46.6,25.6,13.4,13.6));s2V(g,m,M,1,2);g.fill(g.disc(g.mask(),66.4,27,1.4,1.8),M[1]);g.fill(g.disc(g.mask(),63,36.6,1.8,1.4),M[1]);
  g.rect(59.4,25,4,1,'#8a5030');g.set(59,24,'#8a5030');g.set(63,24,'#8a5030');g.rect(60,26,1,1,'#8a5030');g.rect(62,26,1,1,'#8a5030');g.rect(59.6,29,3,2,'#ffb0a0');g.rect(57.8,32,2,1,'#c96f4a');g.set(59.4,31,'#c96f4a');
  s2V(g,g.poly(g.mask(),blob([[50,14],[55,9.6],[62,10],[69,14],[75,20],[78,28],[75,29],[71,24],[65,19],[57,17]],5)),S2LI);for(const [x,y] of [[62,13],[68,17],[73,23],[57,12]])g.rect(x,y,2,2,W);s2V(g,g.poly(g.mask(),blob([[47,16],[54,13],[62,14.6],[68,18.6],[66.6,21],[58,18],[49,19]],5)),['#c9a9d6','#f0e2f8','#fffafd',W]);s2D(g,77,30.6,3.2,3.2,'#c9a9d6','#fffafd')},-7);
 s2bank(s,'bedc3',108,40,t*.08+50,s2cl(18,6,6,4.2),['#e3b0dd','#f8d6ea','#ffecee','#fff6ee'],'#f8d6ea');
 s2lay(s,'bed2'+(t>>4)%2,g=>{const p=(t>>4)%2;s2all(g,(x,y)=>{const d=Math.hypot(x-3,y-37),a=Math.atan2(y-37,x-3),ray=s2m(floor((a+p*.13)*7.64),2)===0;return d<11?d<10?'#fff6cf':'#ffe39a':d<15?'#ffe6ae':ray&&d<44+p*3&&y<37?s2sky(x,y,['#c3aef7','#e7c2f4','#ffd0de','#ffe3ca','#fff0c4'],-8,38):s2sky(x,y,['#b7a0f4','#dcb2f1','#ffc0d8','#ffd5c4','#ffe7b8'],-8,38)});
  s2C(g,[[20,22,3],[25,21,4],[31,22.4,3]],['#ffd9cf','#ffe8d8','#fff6e6'],.6);s2C(g,[[-28,20,3.6],[-22,18.6,4.6],[-15,20,3.4]],['#f3bfdc','#fbd6e6','#ffeaf0'],.6);s2C(g,[[82,20,4],[89,18,5]],['#e6bdee','#f2d3f2','#fbe6f8'],.6)});
},crest:'#ffd873'});
// Planet Rose: one rose under a dome of glass, a watering can, a ring across the sky
look('bg:planetrose',{fx(s,q,t){
 // a petal sinks inside the dome, a star falls now and then
 {const u=fr(t*.012),x=56+sin(u*9)*3.4,y=24+u*16;if(u<.95)petal(s,x-1,y,floor(u*9),1)}
 {const u=(t%130)/12;if(u<1)for(let d=0;d<9;d++)s.rect(78-u*66+d*1.6,-6+u*24-d*.6,d<2?2:1,1,d<3?W:'#fff3b8',1)}
 for(let j=0;j<9;j++){const v=(t+j*13)%54;if(v<11)star4(s,-34+s2m(j*37,126),-3+s2m(j*19,27),j%2?'#fff3b8':'#ffd3ea',v>2&&v<8&&j%3===0?2:1,1)}
 const gl=(t%70)/14;if(gl<1)for(let d=0;d<3;d++)s.back(49+gl*13,22+gl*8+d*3,W);
 s2lay(s,'pro1',g=>{const GO=S2GO,RS=['#b82e62','#f0457f','#ff7fab','#ffc4d9'];
  // the dome with its shine
  const dm=k=>g.poly(g.disc(g.mask(),56,24,10.6-k,11.6-k),[[45.4+k,24],[66.6-k,24],[66.6-k,43],[45.4+k,43]]);g.fill(s2X(dm(0),dm(1)),'#8f9cf0');g.fill(s2X(dm(1),dm(2)),'#d6e2ff');for(let y=20;y<38;y++)g.set(48,y,W);for(let y=22;y<30;y++)g.set(50,y,W);g.rect(63,18,1,3,W);g.rect(64,21,1,8,W);s2D(g,56,11.6,2.2,2,GO[0],GO[2]);
  s2D(g,56,43.6,13,3,GO[0],GO[2]);s2D(g,56,42.6,11,2,GO[1],GO[3]);s2D(g,56,46.4,15,3,GO[0],GO[1]);g.rect(44,45,24,1,GO[2]);
  // the rose: stem, leaves, petals around a heart
  for(let y=26;y<42;y++)g.rect(55.6+sin(y*.24)*.8,y,2,1,y%2?'#3fa06a':'#63c983');lf(g,56,36,-.45,7,2.2);lf(g,56,33,-2.6,7,2.2);
  for(const [x,y,r] of [[51.4,22.4,3],[60.6,22.4,3],[56,25,3.4]])s2V(g,g.disc(g.mask(),x,y,r,r),RS,1,1);s2V(g,g.disc(g.mask(),56,20.8,5.4,5.2),RS,1,1);for(let a=.2;a<7.4;a+=.16){const d=4.2*(1-a/8.6);g.set(55.6+cos(a)*d,20.6+sin(a)*d*.94,a<3.4?RS[0]:RS[1])}g.rect(54,18,2,1,RS[3]);g.set(53,19,RS[3]);s2P(g,[[51.6,26.6],[56,29.4],[60.4,26.6],[57,31],[55,31]],'#2f8f5b','#63c983');
  // the watering can
  const C=['#5f86dc','#8fb8f7','#bcd9ff','#eef7ff'];s2V(g,g.poly(g.mask(),[[-3,34],[9,34],[10,46],[-4,46]]),C,1,2);s2L(g,10,42,17,34,C[0],3,2);s2L(g,10,41.6,16.4,34,C[2],2,1);s2P(g,[[14,31.6],[20,34],[18,36.6],[13.6,34.4]],C[0],C[1]);for(let a=PI*.62;a<PI*1.5;a+=.07)g.rect(-3+cos(a)*6,39+sin(a)*6,2,2,C[0]);for(let a=PI*.62;a<PI*1.5;a+=.07)g.set(-3+cos(a)*6,39+sin(a)*6,C[2]);g.rect(-2,32,10,2,C[0]);g.rect(-1,32,8,1,C[2]);hrt(g,3.5,40.5,'#ff5c93',1)});
 s2lay(s,'pro2',g=>{const hz=x=>42+((x-28)/62)**2*13;
  s2all(g,(x,y)=>{const h=hz(x);if(y>=h){const d=y-h;return d<1?'#fff0f6':d<3?'#ffc4db':d>13+sin(x*.13)*1.4?'#f284b0':(sin(x*.09+y*.4)+sin(x*.05-y*.7))>1.35?'#ffb3d0':'#ff9cc2'}
   // the ring: three bands with gaps, tilted
   const r=(y-(20-x*.34+((x-28)/70)**2*9)),R=r>=0&&r<1?'#fff0d6':r>=1&&r<4?'#ffd3b8':r>=5&&r<7?'#ffc0d8':r>=8&&r<9?'#e6ccff':null;if(R)return R;return s2n(x*7,y*3)<.018?W:s2sky(x,y,['#8f86e8','#ab98f0','#cbaef5','#ecc3f0','#ffd3e4'],-8,44)});
  // neighbours
  {const X=3,Y=21;s2V(g,g.disc(g.mask(),X,Y,8,8),['#3f8fb8','#6fc4d9','#a5e6e8','#e0fbf4'],1,3);for(let x=-8;x<9;x++){if(abs(x)<7.4)g.set(X+x,Y-2,'#7fd0dc');if(abs(x)<7)g.set(X+x,Y+3,'#7fd0dc')}for(let a=0;a<tau;a+=.03){const p=cos(a)*13.6,r=sin(a)*3.4;if(sin(a)>-.05||abs(p)>8)for(const d of [0,1])g.set(X+p-r*.5,Y+.4+r+p*.26+d,d?'#e08fb4':'#ffe3b0')}}
  s2V(g,g.disc(g.mask(),69,4.6,5.4,5.4),['#d9863c','#ffb46a','#ffd39a','#fff0d6'],1,2);for(let x=65;x<74;x++)g.set(x,5+(x&1),'#ffa050');s2V(g,g.disc(g.mask(),84,22,3.6,3.6),['#9a78e0','#c3a6ff','#e0d0ff',W]);s2V(g,g.disc(g.mask(),-25,25,4.2,4.2),['#c9487f','#ff94bd','#ffc4d9',W]);
  // craters, some of them hearts
  for(const [x,y,w] of [[-28,58,5],[-8,53,5],[24,56,6],[40,52,4],[72,53,5],[86,58,5]]){s2D(g,x,y,w,1.9,'#e8709f','#f58fb6');g.rect(x-w*.6,y+1.4,w*1.2,1,'#ffd3e4')}for(const [x,y] of [[10,51],[52,56],[-18,50]])hrt(g,x+.5,y+.5,'#f27fac',1,0)});
},crest:'#ff7fab'});
// the throne room: Berry sits on a throne whose back is a heart; coloured glass, banners and a long carpet
look('bg:throneroom',{fx(s,q,t){
 // light wanders over the gold
 for(const [x,y,n] of [[5,9,0],[53,10,1],[29,-2,2],[1,30,3],[56,30,4],[-13,2,5],[70,2,6],[20,60,7],[17,-3,8],[41,-3,9]]){const v=(t+n*17)%60;if(v<9)star4(s,x,y,'#fff8d0',v>2&&v<7?2:1,1)}
 s2lay(s,'thr1',g=>{const GO=S2GO,V=['#c9487f','#f27fab','#ffa9c8','#ffd3e2'];
  // arms and seat
  for(const k of [-1,1]){const R=L=>L.map(([x,y])=>[29+k*x,y]);s2V(g,g.poly(g.mask(),R([[20,34],[27,34],[28,54],[20,54]])),GO,1,2);s2V(g,g.disc(g.mask(),29+k*25.4,33,4.4,4.4),GO,1,1);s2D(g,29+k*25.4,33,2,2,GO[0],V[2]);s2V(g,g.poly(g.mask(),R(blob([[15,31],[22,29.6],[24,32],[22,35],[15,35]],4))),V);for(const y of [40,45])g.rect(29+k*24-1,y,2,3,V[1]),g.set(29+k*24-1,y,V[3])}
  s2V(g,g.poly(g.mask(),blob([[9,40],[29,37.6],[49,40],[50,45],[29,46.4],[8,45]],5)),V,1,1);g.rect(8,46,42,6,GO[0]);g.rect(9,47,40,4,GO[2]);g.rect(9,47,40,1,GO[3]);for(let x=13;x<48;x+=8)s2D(g,x+1,49.4,2,1.6,GO[0],V[1])});
 s2lay(s,'thr2',g=>{const GO=S2GO,V=['#c9487f','#f27fab','#ffa9c8','#ffd3e2'];
  // the heart: a golden frame, velvet with buttons; a crown in its notch
  const H=(r,y=18)=>s2H(g,29,y,r);s2V(g,H(29),GO,1,2);g.lay(H(25),GO[0],V[1],1.1);g.fill(H(23.4),V[2]);g.fill(s2I(g.disc(g.mask(),16,6,8,6),H(22.6)),'#ffbcd3');for(let j=0;j<6;j++)for(let i=-4;i<5;i++){const x=29+i*8+(j%2?4:0),y=4+j*6,m=H(21);if(m[(floor(y)+8)*136+floor(x)+40]){g.rect(x-1,y,2,1,V[1]);g.set(x-1,y-1,V[3])}}
  spr(g,20,-2,'..y.....y.....y../.yhy...yhy...yhy./..y.y.yyyyy.y.y../..yyyyyyryyyyyy.../...yyrrrrrryyyy../...yyyyryyyyyy.../...ooooooooooo...',{y:GO[2],h:GO[3],r:'#ff5c93',o:GO[0]})});
 s2lay(s,'thr3',g=>{const GO=S2GO,PL=['#b58fc9','#d9c2ec','#f3e8fc','#fffbff'];
  s2all(g,(x,y)=>{if(y>=44){const v=y<47?0:y<51?1:y<57?2:3,z=9+v*3.4;return y===44?'#c9a3d9':(floor((x-29)/z+40)+v)%2?'#f3e6ff':'#e3d0f8'}return y>=40?y===40?'#c9a3d9':'#f6eafc':s2m(x-29,16)===0&&y%2?'#e8cdf0':'#f6dff0'});
  // tall windows of coloured glass, their light on the floor
  const C=['#ff8fb8','#ffd98a','#a5d8ff','#cdb0ff','#b4ecc8'],win=x0=>{const m=k=>g.poly(g.disc(g.mask(),x0,6,8-k,10-k),[[x0-8+k,6],[x0+8-k,6],[x0+8-k,36-k],[x0-8+k,36-k]]);s2V(g,m(0),PL);const w=m(2);for(let n=0;n<w.length;n++)if(w[n]){const x=n%136-40-x0,y=(n/136|0)-8;g.c[n]=s2m(x+floor(y/2),6)===0||s2m(x-floor(y/2),6)===0?'#fffafd':C[s2m(floor((x+floor(y/2))/6)*2+floor((x-floor(y/2))/6)*3,5)]}g.lay(s2H(g,x0,13,4.6),'#fffafd','#ff5c93',1.1)};
  for(const x of [-15,73,-39,97])win(x);for(const [x,w] of [[-24,-14],[64,14]])for(let j=0;j<18;j++)for(let i=0;i<13;i++)g.set(x+i+j*(w>0?-.4:.4),45+j,mix(g.get(x+i+j*(w>0?-.4:.4),45+j)||W,C[(floor(i/4)+floor(j/5)*2)%5],.42));
  // banners between them
  for(const x of [-4,62,-27,85]){s2V(g,g.poly(g.mask(),[[x-5,-6],[x+5,-6],[x+5,24],[x,19.6],[x-5,24]]),['#8a68d4','#ab8bf0','#c3a6ff','#e3d6ff'],1,1);g.rect(x-4,-1,8,1,GO[2]);g.rect(x-4,14,8,1,GO[2]);hrt(g,x+.5,7,'#ffd873',1);g.rect(x-6,-7,12,2,GO[0])}
  // steps and the carpet
  for(let y=50;y<64;y++){const j=y<54?0:1,w=[33,38][j];g.rect(29-w,y,w*2,1,(y===50||y===55)?'#fffbff':(y===54||y===60)?'#c9a3d9':'#ecdcfa')}
  for(let y=46;y<64;y++){const w=12+(y-46)*.55;for(let x=floor(29-w);x<29+w;x++){const e=min(x-(29-w),29+w-x);g.set(x,y,e<1?GO[0]:e<3?GO[2]:(y===50||y===55)?'#ffb3cd':(y===54||y===60)?'#d9558c':'#ff7fab')}}});
},crest:'#ffd257'});
// the pink handheld: a small world in four pinks that scrolls by, a cross and two buttons beside the screen. pass() turns the whole frame into those four
const S2HH=['#fff0f6','#ffb3d1','#ee5f97','#94295f'],S2HM=new Map(),S2DG='uuu/u.u/u.u/u.u/uuu|.u./uu./.u./.u./uuu|uuu/..u/uuu/u../uuu|uuu/..u/.uu/..u/uuu|u.u/u.u/uuu/..u/..u|uuu/u../uuu/..u/uuu|uuu/u../uuu/u.u/uuu|uuu/..u/..u/.u./.u.|uuu/u.u/uuu/u.u/uuu|uuu/u.u/uuu/..u/uuu'.split('|');
look('bg:handheld',{fx(s,q,t){const [A,B,C,D]=S2HH,sc=(x,y,rows,z=0)=>{const X=round(x);rows.split('/').forEach((r,j)=>[...r].forEach((c,i)=>{const k={u:D,m:C,l:B,w:A}[c];if(k&&X+i>1&&X+i<55)s.back(X+i,y+j,k)}))};
 // the case in front: screen frame, cross, buttons, slots
 s2lay(s,'hh1',g=>{const m=g.poly(g.mask(),blob([[-22,-6],[28,-7],[78,-6],[84,28],[78,61],[28,62],[-22,61],[-28,28]],1)),cr=g.mask();for(const [x,y] of [[-15,1],[71,1],[-15,54],[71,54]])g.disc(cr,x,y,9,9);g.poly(cr,[[-15,-8],[71,-8],[71,63],[-15,63]]);g.poly(cr,[[-24,1],[80,1],[80,54],[-24,54]]);const sq=g.poly(g.mask(),[[2,0],[54.9,0],[54.9,50],[2,50]]),bz=g.poly(g.mask(),[[-1,-1],[0,-3],[57,-3],[58,-1],[58,51],[56,53],[1,53],[-1,51]]);
   s2V(g,cr,[D,C,B,A],2,2);g.lay(bz,D,C);g.fill(s2I(g.poly(g.mask(),[[1,51],[56,51],[56,52],[1,52]]),bz),B);for(let n=0;n<sq.length;n++)if(sq[n])g.c[n]=null;
   // the cross
   for(const [x,y,w,h] of [[-17,24,14,6],[-13,20,6,14]])g.rect(x,y,w,h,D);for(const [x,y,w,h] of [[-16,25,12,1],[-12,21,4,1]])g.rect(x,y,w,h,C);g.rect(-11,26,2,2,C);
   // two buttons, one with a heart
   for(const [x,y] of [[63,31],[71,22]]){s2D(g,x+1,y+1,5,5,C,C);s2D(g,x,y,4.6,4.6,D,C);g.rect(x-2,y-3,2,1,A)}hrt(g,71,22.4,A,0);g.rect(62.4,30.4,1,2,A);
   for(let j=0;j<4;j++)s2L(g,62+j*3,46,59.6+j*3,51,D);g.rect(-15,46,4,2,D);g.rect(-8,46,4,2,D);g.rect(-16,8,2,2,A);g.rect(-12,8,8,1,D);g.rect(-12,10,5,1,D)});
 if((t>>3)%2)s.rect(-16,8,2,2,D,1);
 // hearts left, a counter
 for(let j=0;j<3;j++)sc(17+j*6,2,j<2||(t>>3)%2?'.u.u./uuuuu/uuuuu/.uuu./..u..':'.u.u./u.u.u/u...u/.u.u./..u..');String(floor(t/12)%1000).padStart(3,'0').split('').forEach((c,j)=>sc(42+j*4,2,S2DG[c]));sc(36,3,'.u./uuu/.u.');
 // the little world: floating ground with hearts, clouds, a palace far away, tiles that run by
 const X=floor(t*.8),at=(o,v,p)=>60-s2m(o+floor(t*v),p);
 for(const [o,y,n] of [[10,30,2],[74,18,3],[118,33,2]]){const x=at(o,.8,150);for(let j=0;j<n;j++){sc(x+j*7,y,'uuuuuuu/ulllllu/ulmmmmu/ulmmmmu/uuuuuuu')}const h=round(sin(t*.2+o)*1);for(let j=0;j<n;j++)sc(x+1+j*7,y-7+h,'.u.u./umumu/ummmu/.umu./..u..')}
 for(let y=44;y<50;y++)for(let x=2;x<55;x++){const u=s2m(x+X,8),v=y-44;s.back(x,y,v===0?D:v===1?(u%4===1?C:A):v===2?(s2m(x+X,4)<2?C:B):v===3?D:(u===(v&1?0:4))?D:B)}
 for(const [o,z] of [[5,0],[38,1],[66,0],[97,1]]){const x=at(o,.8,120);sc(x,z?36:35,z?'..u../.ulu./uluu./.uuu./..u../u.u.u/.uuu./..u..':'u.u.u.../ululu.../uuuuu.uu/.uuu.uluu/..u..uuu/u.u.u.u./.uuu.uuu/..u...u.')}
 for(const [o,k] of [[30,0],[92,1],[128,0]]){const x=at(o,.8,170);k?sc(x,33,'.u.u......../ululu......./ululu......./uwwwuuuuu.../uwuwwwwwwu../uwwwwwwwwwu./.uuwwwwwwwuw/..uwuuuwuu../..uu...uu...'):sc(x,24+round(sin(t*.15+o)*2),'.uuu.uuu./ullluwllu/ullllwllu/ullllllu./.ulllllu./..ulllu../...ulu.../....u....')}
 for(const [o,y] of [[0,10],[62,14],[110,8]])sc(at(o,.3,140),y,'....llll....../..llwwwwll..../.lwwwwwwwwlll./lwwwwwwwwwwwwl/.llllllllllll.');
 for(let y=1;y<44;y++)for(let x=2;x<55;x++){const u=x+floor(t*.15),h=38-floor(5*sin(u*.09+1)+2.4*sin(u*.21)),c=s2m(u,96)-60,pal=y>24&&((abs(c)<7&&y>30)||(abs(c-5)<2&&y>26)||(abs(c+5)<2&&y>26)||(abs(c)<2.5&&y>24));s.back(x,y,y>=h?(y===h?C:(u+y)%4===0&&y%2===0?A:B):pal?(y>32&&abs(c)<1.6?A:B):y<13&&s2sky(x,y,[1,0],-3,16,1)?((x+y)%2?B:A):A)}
 s2lay(s,'hh2',g=>s2all(g,(x,y)=>(floor((x+40)/6)+floor((y+8)/6))%2?B:A));
},pass(b,t){for(const r of b)for(let x=0;x<r.length;x++){const k=r[x];if(!k)continue;let c=S2HM.get(k);if(!c){if(k==='shadow')c=S2HH[2];else{const l=parseInt(k.slice(1,3),16)*.299+parseInt(k.slice(3,5),16)*.587+parseInt(k.slice(5,7),16)*.114;c=S2HH[l<116?3:l<170?2:l<218?1:0]}if(S2HM.size>4000)S2HM.clear();S2HM.set(k,c)}r[x]=c}}});
// movie night: a soft sofa, a blanket, popcorn, photos on fairy lights, and the glow of the film from the front
look('bg:movienight',{fx(s,q,t){const F=s2free(s);
 // one popcorn hops out of the bucket now and then
 {const n=t%40;if(n<11){const x=51+n*.7,y=27-n*2.3+n*n*.21;spr(s,x,y,'.ww/wwy/.w.',{w:'#fffaf0',y:'#ffe08a'},1)}}
 s2lay(s,'mov1',g=>{const V=['#b8447c','#e9689f','#ff94bd','#ffc6db'],B=['#8a68d4','#cdb0ff','#fff3f9','#ffd98a'];
  // the seat, a blanket over it, the arms
  s2V(g,g.poly(g.mask(),blob([[-8,41],[28,40],[28,51],[-8,51]],3)),V,1,2);s2V(g,g.poly(g.mask(),blob([[29,40],[65,41],[65,51],[29,51]],3)),V,1,2);
  // the blanket over arm and seat
  const bl=g.poly(g.mask(),blob([[-12,25],[-2,23],[10,25],[14,36],[17,46],[13,52],[2,51],[-8,54],[-14,50],[-13,36]],5));g.lay(bl,B[0],B[1]);const D=g.dist(bl);for(let y=20;y<58;y++)for(let x=-16;x<20;x++){const n=(y+8)*136+x+40;if(D[n]>1.1){const w=y+round(sin(x*.35)*1.2),r=s2m(w,10);g.c[n]=r<4?B[1]:r===4||r===9?B[2]:s2m(x+(w%2),4)<2?B[2]:B[3]}}for(let x=-13;x<15;x+=3)g.rect(x,52-(x>2?0:-1),1,3,B[0]);
  for(const k of [0,1]){const f=L=>L.map(([x,y])=>[k?57-x:x,y]);s2V(g,g.poly(g.mask(),f(blob([[-20,34],[-17,28],[-10,28],[-7,34],[-7,55],[-20,55]],5))),V,1,2)}
  g.rect(-19,50,96,6,V[0]);g.rect(-18,51,94,4,V[1]);for(const x of [-17,70])g.rect(x,56,4,4,'#8a5030')
  // popcorn
  const z=-3,m=g.poly(g.mask(),[[47+z,31],[62+z,31],[60+z,45],[49+z,45]]);g.lay(m,'#c9285f','#fffafc');for(let y=31;y<45;y++)for(let x=47+z;x<62+z;x++){const n=(y+8)*136+x+40;if(m[n]&&g.c[n]!=='#c9285f'&&(x-46-z)%6<3)g.c[n]='#ff5c86'}g.rect(46+z,30,17,2,'#c9285f');g.rect(47+z,30,15,1,'#ffb3cd');
  s2C(g,[[49+z,29,2.6],[53+z,27,3],[57+z,27.4,2.8],[60.4+z,29,2.5],[55+z,24.6,2.4],[51+z,25.6,2]],['#d9a34a','#ffe6a6','#fffaf0',W],1);g.rect(45+z,27,2,2,'#fff3d0');
  // a cup with a straw, heart-shaped 3D glasses
  g.rect(24,33,2,8,'#c9285f');g.rect(24,33,1,8,'#ff8fb8');g.rect(24,33,5,2,'#c9285f');g.rect(25,33,4,1,'#ff8fb8');s2V(g,g.poly(g.mask(),[[19,40],[29,40],[28,51],[20,51]]),['#8a68d4','#b99cf5','#d6c3ff',W]);g.rect(18,39,12,2,'#8a68d4');g.rect(19,39,10,1,'#f3ecff');hrt(g,24.5,45.5,'#ff5c93',1);
  for(const x of [37,44]){hrt(g,x+.5,47,'#8a5030',2);hrt(g,x+.5,47,x<40?'#ff5c86':'#6fc3f4',1)}g.rect(40,45,2,1,'#8a5030');});
 // slippers with ears
 for(const x of [22,34])spr(s,x,53,'.oo.oo./opoopo./oaooao./.oaaao./oaaaaao/oakakao/oaapaao/.ooooo.',{o:'#d98aae',p:'#ff8fb8',a:'#fff6fa',k:K},1);
 s2lay(s,'mov2',g=>{const V=['#b8447c','#dd5b94','#f58ab4','#ffb9d3'];s2V(g,g.poly(g.mask(),blob([[-13,42],[-13,24],[-6,17],[10,17],[28,18],[28,42]],5)),V,1,2);s2V(g,g.poly(g.mask(),blob([[29,42],[29,18],[47,17],[63,17],[70,24],[70,42]],5)),V,1,2);for(const x of [3,16,41,54])for(const y of [25,33]){g.rect(x,y,2,2,V[0]);g.set(x,y,V[3])}});
 // fairy lights with photos
 const S=[];for(const [a,b,h] of [[-40,-6,7],[-6,28,8],[28,62,8],[62,96,7]])for(let x=a;x<b;x++){const u=(x-a)/(b-a),y=-1+sin(u*PI)*h;S.push([x,y])}
 S.forEach(([x,y],n)=>{if(n%7===3){const on=((n/7|0)*3+(t>>3))%5>0,k=['#ffd257','#ff9cc8','#ffb06b'][(n/7|0)%3];s.rect(x,y+1,2,2,on?'#fffbe0':k,1);if(on){s.rect(x-1,y+1,1,2,k,1);s.rect(x+2,y+1,1,2,k,1);s.rect(x,y+3,2,1,k,1)}}});
 s2lay(s,'mov3',g=>{for(const [x,y,k] of [[-22,8,0],[-1,5,1],[13,7,2],[45,7,0],[59,5,3],[80,8,1]]){g.rect(x+3,y-2,2,3,'#c98a2b');g.rect(x-1,y,10,11,'#c9a9d6');g.rect(x,y,8,10,'#fffafd');g.rect(x+1,y+1,6,6,['#ffd3e2','#c9ecff','#ffe9a6','#d6f3c9'][k]);k===0?hrt(g,x+4.5,y+4.5,'#ff5c93',1):k===1?spr(g,x+1,y+2,'...yy./..yyyo/ywwyy./.wwww.',{y:'#ffd257',w:'#fff6d0',o:'#ff9a4a'}):k===2?spr(g,x+2,y+2,'.g.g./rrrrr/rwrwr/.rrr./..r..',{g:'#3fa06a',r:'#ff4d6d',w:'#fff0b0'}):flo(g,x+4,y+4,'#ff7fab')}
  S.forEach(([x,y])=>g.set(x,y,'#7a5fb0'));});
 s2lay(s,'mov4',g=>{s2all(g,(x,y)=>y>=52?(y===52?'#8a74c8':s2m(x+((y-53)>>2)*5,20)===0?'#c9b3ee':'#d9c6f6'):y>=47?y===47?'#8a74c8':'#ece0fb':s2m(x,10)<5?'#b9a6ee':'#b19ceb');s2D(g,28,58,44,6,'#c9709f','#ffc4d9');s2D(g,28,58,41,4.8,'#ffe3ee','#ffb3cd');
  // a window with the evening in it, a tall plant
  s2B(g,-38,10,14,24,['#8a74c8','#d9c6f6','#fffafd',W],1);g.rect(-36,12,10,20,'#8f8be6');g.rect(-36,24,10,8,'#c3a3ef');g.rect(-32,12,1,20,'#fffafd');g.rect(-36,21,10,1,'#fffafd');for(const [x,y] of [[-35,14],[-29,17],[-30,13]])g.set(x,y,W);
  for(const [a,l] of [[-2.4,12],[-1.9,16],[-1.4,17],[-.9,14],[-.5,10]])lf(g,82,40,a,l,2.6,'#3f9a6f','#7ccf95');s2V(g,g.poly(g.mask(),[[77,39],[88,39],[86,50],[79,50]]),S2RP)});
 // the film lights up the room, scene by scene
 const n=t>>3,k=[['#cfe4ff',.2],['#ffe3f0',.14],['#fff3c9',.2],['#cfe4ff',.12],['#dcd0ff',.2],['#fff3c9',.14]][floor(s2n(n,7)*6)],M=new Uint8Array(9792);for(let y=20;y<72;y++){const w=10+(y-20)*1.5;for(let x=max(0,floor(68-w));x<min(136,68+w);x++)M[y*136+x]=1}s2veil(s,F,M,k[0],k[1]);
 const N=new Uint8Array(9792);for(let y=48;y<72;y++){const w=26+(y-48)*1.7;for(let x=max(0,floor(68-w));x<min(136,68+w);x++)N[y*136+x]=1}s2veil(s,F,N,k[0],k[1]*.8);
},crest:'#cdb0ff'});
// full moon: two rabbits on the hill look at it, a blanket is spread, fireflies are out
look('bg:moonpicnic',{fx(s,q,t){
 // fireflies
 for(let j=0;j<15;j++){const x=-34+s2m(j*29,126)+sin(t*.04+j*2)*4,y=18+s2m(j*13,34)+sin(t*.06+j)*3,v=sin(t*.13+j*1.9);if(v>-.1){s.rect(x,y,2,2,'#fff6b0',1);if(v>.45)for(const [a,b,w,h] of [[-1,0,1,2],[2,0,1,2],[0,-1,2,1],[0,2,2,1]])s.rect(x+a,y+b,w,h,'#ffd86b',1)}}
 s2lay(s,'moo1',g=>{const N=['#5b48ad','#6f5bc4','#8470d8','#a693ee'];
  // the picnic: a blanket, a basket, mooncakes, a flask
  s2P(g,[[-12,50],[14,47.6],[24,55],[-4,59]],'#c9487f','#fff0f6');for(let v=0;v<5;v++)for(let u=0;u<7;u++){const c=(u%2)+(v%2);const p=(a,b)=>{const A=[-12,50],B2=[14,47.6],C2=[24,55],D2=[-4,59];const x1=lerp(A[0],B2[0],a),y1=lerp(A[1],B2[1],a),x2=lerp(D2[0],C2[0],a),y2=lerp(D2[1],C2[1],a);return[lerp(x1,x2,b),lerp(y1,y2,b)]};if(c)g.fill(g.poly(g.mask(),[p(u/7+.01,v/5+.02),p((u+1)/7,v/5+.02),p((u+1)/7,(v+1)/5),p(u/7+.01,(v+1)/5)]),c===2?'#ff6fa0':'#ffb3cd')}
  const W2=['#8a5030','#c98a58','#e3b07c','#ffdcae'];s2V(g,g.poly(g.mask(),[[-5,40],[9,40],[8,51],[-4,51]]),W2,1,1);for(let y=42;y<50;y++)for(let x=-3;x<7;x++)if(s2m(x+y*2,4)===0)g.rect(x,y,2,1,W2[1]);for(let a=0;a<=PI;a+=.06)g.rect(1.5+cos(a)*6,39-sin(a)*7,1,2,W2[0]);s2P(g,[[-6,39],[10,39],[7,43],[3,41.6],[-2,43.6]],'#c9487f','#ffd3e2');s2D(g,14.6,52,4.6,1.8,'#9a78e0','#efe4ff');s2D(g,14.6,50.4,3,2.2,'#b8702e','#ffc97a');g.rect(13.6,50,2,1,'#b8702e');
  // tall grass and flowers in front
  for(let x=-40;x<96;x+=3){const h=3+s2n(x,1)*5;s2L(g,x,63,x+(s2n(x,2)-.5)*4,63-h,s2n(x,3)<.5?N[2]:N[3])}for(const [x,y,k] of [[-18,57,0],[-26,60,1],[30,60,2],[42,57,0],[54,60,1],[66,57,2],[78,59,0],[88,57,1]])flo(g,x,y,['#ff9cc8',W,'#ffd98a'][k],'#ffc94d')});
 // the rabbits sit close together: ears twitch, one leans over
 {const e=t%60<5?1:0,l=sin(t*.05)>.2?1:0,rb=(x,y,e,z,fl)=>s2at(s,s2pic('mrab'+e+z,24,34,g=>{const A=['#5a46ac','#7d68d2','#a893ee','#d6c9fb'],m=g.disc(g.mask(),0,7,5.6*z,6.6*z),h=g.disc(g.mask(),1,-2.4*z,4*z,3.7*z),r=(x0,x1,w)=>g.poly(g.mask(),blob([[x0-w*.6,-4*z],[x1-w,-11*z],[x1,-14.6*z],[x1+w,-11*z],[x0+w*.7,-4*z]],4));for(const q of [r(2.4,3.6,1.9),r(-1,-2.4+e*1.6,1.9)])g.lay(q,A[0],A[1]);g.lay(m,A[0],A[1]);g.fill(s2I(g.disc(g.mask(),1.6,6,3.6*z,4.6*z),m),A[2]);g.lay(h,A[0],A[1]);g.fill(s2I(g.disc(g.mask(),2.2,-3,2.4*z,2*z),h),A[2]);g.rect(3.2,-10*z,1,5*z,A[2]);s2D(g,-5*z,10.6,2.6,2.6,A[0],W)}),x,y,fl);rb(49.6+l,27,e,1,0);rb(61.4,28,e?0:t%47<4?1:0,.9,1);hrt(s,56,10+sin(t*.1)*1.2,'#ff7fab',1,1)}
 s2lay(s,'moo2',g=>{const N=['#5b48ad','#6f5bc4','#8470d8','#a693ee'],hill=x=>x>20?47-12*Math.exp(-(((x-56)/19)**2)):47-2.4*Math.exp(-(((x+30)/22)**2));
  // the tree bends over from the left
  const T=g.mask();for(const [x,y,w] of curve([[-20,62,6],[-19,46,4.6],[-20,30,4],[-15,14,3.4],[-6,4,2.4],[6,-1,1.4]],10))g.disc(T,x,y,w);for(const [x,y,w] of curve([[-19,30,2.6],[-28,18,2.2],[-34,8,1.6]],8))g.disc(T,x,y,w);s2V(g,T,['#5b48ad','#6f5bc4','#8470d8','#b3a2f2'],1,2);
  s2C(g,[[-36,0,8],[-24,-4,9],[-12,-4,8.4],[0,-6,8],[10,-6,6],[-30,10,5.6],[-4,5,4.6],[17,-5,4]],['#a04f9f','#cf7fc4','#eba6d8','#ffd3ec']);for(const [x,y] of [[-30,-2],[-18,0],[-6,-3],[4,-4],[-26,8],[12,-6],[-12,3]])g.rect(x,y,2,1,'#fff0f8');
  s2all(g,(x,y)=>{const h=hill(x);if(y>=h&&!g.get(x,y))return y<h+1.2?'#c9b8fb':y<h+3?N[3]:y>55?N[1]:N[2]});
 });
 s2lay(s,'moo3',g=>{const X=45,Y=17;s2all(g,(x,y)=>{const d=Math.hypot(x+.5-X,y+.5-Y);return d<30?d<27?'#fff0c4':'#cdb6f8':d<35?'#b8a3f3':s2n(x*3,y*5)<.012?W:s2sky(x,y,['#8078e0','#988be9','#b7a1f1','#dcb9f2','#ffd3e6'],-8,46)});
  s2V(g,g.disc(g.mask(),X,Y,27,27),['#f3cf86','#ffe5a8','#fff3cc','#fffbe8'],3,4);for(const [x,y,a,b] of [[36,2,5,3.4],[54,-2,3.4,2.4],[64,12,4.4,5],[27,14,3,4],[60,24,3,2.6],[45,-6,2.4,1.6],[40,38,5,2.4]]){g.fill(g.disc(g.mask(),x,y,a,b),'#ffe0a0');g.fill(s2X(g.disc(g.mask(),x,y,a,b),g.disc(g.mask(),x+1,y+1,a,b)),'#f3cf86')}
  s2C(g,[[80,30,3],[87,28.6,4.4],[95,30,3.4]],['#c3aef5','#d6c4f8','#e8dcfb'],.6)});
},crest:'#ffe39a'});

// trailhit: trails, cheer effects and what the sparkle colours do on the stage
{
// ---- where Berry rests: what hangs in the air does not jump along with a cheer. The last form stands in the middle with wide wings, so its trail (x) starts further left than its middle (c)
const XA=COMET.ANIM.strike,home=(q,i)=>{const c=i<0?q.x:q.x-((XA[i]||{}).x||33)+33;return{c,x:i<0&&q.y===30&&q.r===12?c-6:c,y:27,r:q.r}},R2=(j,k)=>fr(j*[.7548777,.5698403,.3819660][k]+k*.13);
// pieces that leave Berry with the wind in lanes, so that they never crowd: f(x, y, u, j, front, h). l lanes with m pieces each, L how far they go, w how wide the stream opens, c how high it climbs
const air=(q,i,t,v,{l=4,m=5,L=64,w=15,c=19,z=.5}={},f)=>{const h=home(q,i);for(let j=0;j<l*m;j++){const a=j%l,u=fr(t*v+((j/l|0)+fr(a*.618+.05)+hxx(j)*.16)/m),k=l>1?a/(l-1)*2-1:0,d=u*L,e=max(0,1-d/38),o=(k<0?-1:1)*(h.r+1)*e+k*w*(1-e*.6);f(h.x-2-d*.92+o*.4*e,h.y-c*(1-Math.exp(-d/36))+o*.92,u,j,d>h.r+8&&hxx(j+9)<z,h)}};
// a drawing with an outline on a little sheet of its own, set down in the middle of x, y. b: behind everything
const on=(s,x,y,R,b,f)=>{const g=new G(2*R,2*R,R,R);f(g);x=round(x)-R;y=round(y)-R;for(let n=0;n<g.c.length;n++){const k=g.c[n];if(k)b?s.back(x+n%(2*R),y+(n/(2*R)|0),k):s.set(x+n%(2*R),y+(n/(2*R)|0),k)}};
// sprites around their middle, in quarter turns
const TN=new Map(),tn=(r,k)=>{k&=3;if(!k)return r;const K=k+r;if(!TN.has(K)){let R=r.split('/');for(;k;k--)R=Array.from({length:R[0].length},(_,j)=>R.map((_,n)=>R[R.length-1-n][j]).join(''));TN.set(K,R.join('/'))}return TN.get(K)};
const ct=(s,x,y,r,p,b,fl)=>{const R=r.split('/');spr(s,x-R[0].length/2,y-R.length/2,r,p,b,fl)};
const HB=['.e.e./eWfse/effse/.ese./..e..','.ee.ee./eWfefse/efffffe/.effse./..ese../...e...','.eee.eee./eWWfefffe/eWfffffse/efffffsse/.effffse./..effse../...ese.../....e....'],HP={e:'#d6336f',f:'#ff5c93',s:'#f0457f',W:'#ffd3e2'},HL={e:'#ff86b0',f:'#ffd3e2',s:'#ffbdd3',W};
look('trail:hearts',{fx(s,q,t,i){air(q,i,t,.013,{m:5},(x,y,u,j,f)=>{const c=j+(j/4|0),n=[2,1,2,0,1][c%5]-(u>.85?1:0);if(n>=0)ct(s,x,y+sin(t*.2+j)*.8,HB[n],c%2?HP:HL,!f)})},x:4});
// cotton candy: fluffy lumps that get smaller and smaller
const CO=[{a:'#ff8fb8',f:'#ffc4d9',l:'#ffe9f2',s:'#ffacca',W},{a:'#86bdf2',f:'#c3e2ff',l:'#eaf6ff',s:'#abd4fb',W}],CP=['....aaaa.aa.../..aallllalla../.allWlllllffa./.alWllllffffa./aallllllfflffa/allflllflllffs/aflllfffllffsa/.asfffffffffsa/.affaffffafsa./..aaasffsaaa../.....aaaa.....','..aaa.aa../.alllalla./.alWlllfa./allllflffa/alflllffsa/.affffffa./.asffasfa./..aaa.aa..','..aa.a./.alllfa/alWllfa/allflfa/.affsa./..aaa..','.aa./alfa/affa/.aa.'];
look('trail:puffs',{fx(s,q,t,i){air(q,i,t,.01,{m:5},(x,y,u,j,f)=>ct(s,x,y,CP[u<.3?0:u<.56?1:u<.82?2:3],CO[(j+(j/4|0))%2],!f,j%3===0))},x:4});
// sprinkles: a little fountain that rains down and stays on the ground for a moment
const SPK=[['#ff5c93','#ffa9c8'],['#ffb52e','#ffe08a'],['#4fc08a','#a9eba9'],['#5aa9f0','#b8dcff'],['#9a78e0','#cdb0ff'],['#ff8a5c','#ffc4a3']],BAR=['lllll/ddddd','l.../dll./.dll/..dd','ld/ld/ld/ld/ld','...l/.lld/lld./dd..'];
const sprk=(s,x,y,a,c,b)=>ct(s,x,y,BAR[a&3],{l:SPK[c%6][1],d:SPK[c%6][0]},b);
look('trail:sprinkles',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<44;j++){const u=fr(t*.016+R2(j,0)),a=R2(j,1),c=R2(j,2),v=u/.8,G0=GR+2+c*8,x=h.x-3-min(v,1)*(12+a*44)-max(0,u-.8)*12,y=u<.8?lerp(h.y-4,G0,v)-sin(PI*v)*(12+c*22):G0;if(u<.97)sprk(s,x,y,u<.8?floor(u*16+j):j&2,j,j%3!==0||x>h.x-h.r-9)}},x:4});
// soap bubbles: a ring in rainbow colours, a glint, a star when they pop
const RIM=['#5cc8e8','#9a8cff','#d884ff','#ff86c0','#ffa07a','#ffc95c','#8fd98a','#4fcfb0'];
const soap=(s,x,y,r,b,z=0)=>{const p=b?(a,c,k)=>s.back(a,c,k):(a,c,k)=>s.set(a,c,k);x=round(x);y=round(y);for(let j=floor(-r);j<=r;j++)for(let i=floor(-r);i<=r;i++){const d=Math.hypot(i,j);if(d>r+.35)continue;const a=(Math.atan2(j,i)/tau+1+z)%1;if(d>r-.72)p(x+i,y+j,RIM[a*8|0]);else if(d>r-1.8&&i<0&&j<0&&r>2.4)p(x+i,y+j,W);else if(r>2.4&&d>r-1.8&&i>0&&j>0)p(x+i,y+j,'#fff3fa')}};
const popS=(s,x,y,n,b)=>{for(let a=0;a<8;a++){const c=a/8*tau;s.rect(x+cos(c)*n,y+sin(c)*n,1,1,RIM[a],b);if(n>3&&a%2)s.rect(x+cos(c)*(n-1),y+sin(c)*(n-1),1,1,RIM[a],b)}star4(s,x,y,'#ffd257',1,b)};
look('trail:soapbub',{fx(s,q,t,i){air(q,i,t,.011,{m:4,l:4,L:58,c:17,w:17},(x,y,u,j,f)=>{const R=[4.4,2.4,3.4,1.6,5][(j*3+(j/4|0))%5];y+=sin(t*.16+j*2)*1.2;u>.93?popS(s,x,y,2+(u-.93)*46,!f):soap(s,x,y,min(R,1+u*26),!f,t*.01+j*.3)})},x:4});
// rose petals: faces of a petal that turns
const PT=['....aa.aa./..aaffaffa/.allffffsb/.alfffffsb/alfffffsb./affffssb../afffssb.../.bssbb..../..bb......','.......aaa/...aaaallb/.aalllllsb/affffffsb./.bbssssb../...bbbb...','aa......aa/alaa..aalb/.alllalllb/.affflffsb/..affffsb./...bffsb../....bbb...','......aaa./..aaaallfb/aalllffsb./bffssbbb../.bbbb.....','..aaa...../.alllaaa../aesssslfa./afffssslfb/.bffffsslb/..bbfffsb./....bbbb..'],PTC={a:'#ff7fab',b:'#c9487f',f:'#ffaccb',l:'#ffe9f2',s:'#ff8fb8',e:'#e0709f'},PCY=[[0,0],[1,0],[2,0],[3,1],[0,1],[4,0],[3,0],[1,1]];
const rosep=(s,x,y,n,b,c=PTC)=>{const [k,f]=PCY[(n%8+8)%8];ct(s,x,y,PT[k],c,b,f)};
look('trail:rosepetal',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<20;j++){const u=fr(t*.009+(j+hxx(j)*.6)/20),a=(j*7%20)/20,c=(j*3%5)/5,G0=GR+3+c*8,v=min(1,u/.84),x=h.x-4-v*(8+a*50)+sin(v*9+j)*3.4*(1-v),y=lerp(h.y-12-c*10,G0,v**1.4);u<.84?rosep(s,x,y,floor(u*22+j),x>h.x-h.r-8||j%3!==1):u<.97&&rosep(s,x-(u-.84)*20,y,j%2?3:6,1)}},x:4});
// love letters, front and back, leaning this way and that. lean moves the columns of a sprite up or down
const LN=new Map(),lean=(r,m)=>{const K=m+r;if(!m)return r;if(!LN.has(K)){const R=r.split('/'),w=R[0].length,o=n=>round((m>0?n:w-1-n)*abs(m)),H=R.length+o(m>0?w-1:0);LN.set(K,Array.from({length:H},(_,j)=>Array.from({length:w},(_,n)=>(R[j-o(n)]||'')[n]||'.').join('')).join('/'))}return LN.get(K)};
const EV=['aaaaaaaaaab/alwwwwwwwlb/awlwwwwwlwb/awwlwwwlwwb/awwwlllwwwb/awwvvvvvwwb/avvvvvvvvvb/bbbbbbbbbbb','aaaaaaaaaab/awwwwwwrrwb/awwwwwwrrwb/awwwwwwwwwb/awllllwwwwb/awwwwwwwwwb/avlllvvvvvb/bbbbbbbbbbb','aaaaaaaaaab/avwwwwwwwvb/bbbbbbbbbbb'],EVC={a:'#ff9cc4',b:'#d6568a',w:W,v:'#ffeaf2',l:'#ffb9d0',r:'#f0457f'},EVN=[[0,0],[0,.3],[2,.45],[1,.3],[1,0],[1,-.3],[2,-.45],[0,-.3]];
look('trail:letters',{fx(s,q,t,i){air(q,i,t,.009,{l:3,m:4,L:66,w:15,z:.6},(x,y,u,j,f)=>{const [k,m]=EVN[(t*.22+j*3|0)%8],X=round(x+sin(t*.13+j)*1.5),Y=round(y+sin(t*.2+j*2)*1.5),P=[()=>k||ct(s,X,Y+.5,'r.r/rrr/.r.',EVC,!f),()=>ct(s,X,Y,lean(EV[k],m),EVC,!f)];(f?P.reverse():P).forEach(z=>z())})},x:4});
// little birds keep their place in a loose flock
const BD=['..aa......../..afa......./..affaaa..../a..affffa.../aa.afffKfa../.aaffffKfoo./..dfffppfb../..bwwwwwb.../...bbbbb....','.....aaa..../...aaffffa../a.afffffKfa./aafddddfKfoo/.aabfffdppfb/..bbffdwwwb./...bfdbbbb../...bb.......'],BDC=[['#ff9cc4','#d6568a','#ffc4d9','#ffa9c8'],['#86bdf2','#4f8fd6','#c3e2ff','#9fd0ff'],['#f2b93a','#d98a1e','#ffe99a','#ffd257'],['#7fd6a4','#3f9a6f','#c2f0d0','#9be3b4'],['#b79cf2','#7d57c2','#e0d2ff','#cdb0ff']].map(([a,b,f,d])=>({a,b,f,d,w:'#fffafc',K,o:'#ff9f3a',p:'#ff7fab'}));
look('trail:birdies',{fx(s,q,t,i){const h=home(q,i);[[-16,-24],[-37,-14],[-28,-2],[-39,3],[-22,10],[-34,15],[-48,-6],[-32,-25],[-50,-19],[-54,11],[-63,-9],[-67,4]].forEach(([a,b],j)=>{const fl=(t+j*3)%11<8?(t+j>>1)&1:1;ct(s,h.x+a+sin(t*.09+j*2)*2,h.y+b+sin(t*.23+j*1.7)*1.6-fl,BD[fl],BDC[j%5],1)})},x:4});
// macarons roll away and bounce
const MC5=[['#e0608f','#ff9cc4','#ffc4d9'],['#4fae7a','#a4e3b6','#d0f5d8'],['#8f6fd6','#cdb0ff','#e8dbff'],['#d9a02e','#ffe07a','#fff3b8'],['#5a9be0','#a5d3ff','#d6ecff']];
const maca=(s,x,y,a,[e,f,l],b)=>on(s,x,y,8,b,g=>{const c=cos(a),d=sin(a),I=(i,j)=>{const u=i*c+j*d,v=abs(-i*d+j*c);return v<.98?abs(u)<4.8?1:0:v<2?abs(u)<5.8?2:0:abs(u/5.8)**2.6+abs((v-1.3)/3.7)**2.6<=1?3:0};for(let j=-8;j<8;j++)for(let i=-8;i<8;i++){const p=i+.5,o=j+.5,k=I(p,o);if(!k)continue;const E=!I(p-1,o)||!I(p+1,o)||!I(p,o-1)||!I(p,o+1);g.set(i,j,k===1?E?'#f0c9d8':'#fffaf4':E?e:k===2?(i+j)&1?e:f:p+o<-3.4?l:f)}});
look('trail:macarons',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<8;j++){const u=fr(t*.0105+j/8),l=j%2,x=h.x-8-u*64,B=abs(sin(u*PI*(l?4.2:3.3)+l*1.1)),G0=GR-1+l*6,H=B*((l?19:13)*(1-u*.8)+1),w=4.4-H*.13;maca(s,x,G0-H,-u*12-j*1.7,MC5[j*3%5],1);if(w>1)s.rect(x-w,G0+6,w*2,1,'shadow',1)}},x:5});
// bunnies: hop, hop, hop
const BN=['...aa..aa../..afpaafpa./..afpaafpb./...afaafb../..affffffa./.afffffKffb/.afffffKffn/aaffffppfb./faassssbb../faffffffffb/.bffsfffsfb/..bbbb.bbb.','.aaaa......../affffaaaaa.../bpppffffffa../.bbbafffKffa./...affffKffn./.aaafffppffb./afaffffffbb../bafffsssfffb./.afffbbbbfffb/afffb....bbb./.bbb.........'],BNC={a:'#f7a8c4',b:'#d6789c',f:W,s:'#ffe3ee',p:'#ff8fb8',K,n:'#ff5c93'};
look('trail:bunnies',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<6;j++){const u=fr(t*.085-j*.23),up=u<.55,y=GR+4-(up?sin(u/.55*PI)*9:0),x=h.x-16-j*13+(up?0:0);ct(s,x,y-6,BN[up?1:0],BNC,1);const w=up?3:5;s.rect(x-w,GR+4,w*2,1,'shadow',1)}},x:5});
// five ducklings in a row, the last one always has to hurry
const DK=['...aaaa..../..alffffb../..afffKfboo/..afffffooO/a..affpfb../aaaaffffb../alffssffb../bfffffsfb../.bfffffb.../..bbbbb..../...o..o....','...aaaa..../..alffffb../..afffKfbo./..afffffoOo/a..affpfb../aaaaffffb../alfssfffb../bffffsffb../.bfffffb.../..bbbbb..../..oo.oo....'],DKC={a:'#f2b93a',b:'#d98a1e',f:'#ffe37a',l:'#fff3b8',s:'#ffd257',K,o:'#ff9f3a',p:'#ff9cc4',O:'#e87a1e'};
look('trail:ducklings',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<5;j++){const k=(t>>1)+j&1,lag=j===4?max(0,sin(t*.09))*4:0,x=h.x-13-j*9.4-lag,y=GR-1-k-(j===4&&lag>1&&t&1?2:0);if(j===1)ct(s,x-1.5,y-5.5,'r.r/rrr',{r:'#f0457f'},1);ct(s,x,y,DK[k],DKC,1);s.rect(x-4,GR+5,8,1,'shadow',1)}},x:5});
// butterflies: wings open, half, closed
const FL=['.aa...aa../affa.affa./aflfaflfb./.bfsKsfb../..bbKbb.../.afsKsfb../.affKffb../..bb.bb...','..aa..aa./.alfaalfb/.afsKsfb./..bsKsb../..afKfb../..bsKsb../...b.b...','...aaa.../..allfb../.alffsb../.affssb../.bfssb.../KKKbbKK../..afsb.../..bffb.../...bb....'],FLC=[['#ff8fb8','#d6568a','#ffd3e2','#ff9cc4'],['#7db8f2','#4f8fd6','#cfe8ff','#a5d3ff'],['#f0b85c','#d98f3a','#fff3d0','#ffd98a']].map(([a,b,f,s])=>({a,b,f,s,l:W,K:'#8a4a6a'}));
look('trail:butterflies',{fx(s,q,t,i){air(q,i,t,.009,{l:4,m:4,L:64,w:16,z:.5},(x,y,u,j,f)=>ct(s,x+sin(t*.23+j*2)*2.4,y+sin(t*.37+j)*2.4-abs(sin(t*.8+j)),FL[[0,1,2,1][(t+j*3>>0)%4]],FLC[j%3],!f))},x:4});
// paw prints: an invisible kitty runs along
const PW='..oo.oo../..oo.oo../oo..o..oo/oo.ooo.oo/..ooooo../.ooooooo./.ooo.ooo.',PWC=['#ff5c93','#ff7fab','#ff9cc4','#ffb3cd','#ffc4d9','#ffd0e0'];
look('trail:kittypaws',{fx(s,q,t,i){const h=home(q,i),v=t*.55;for(let k=floor(v/8);k>v/8-9;k--){const d=v-k*8,x=h.x+4-d,u=d/72;ct(s,x,GR+(k&1?10:2),PW,{o:PWC[min(5,u*7|0)]},1)}},crest:'#ff8fbb',x:4});
// dandelions: clocks go by on the ground, their seeds float up
const SD=['..q.q.q../.wqwqwqw./qwwqwqwwq/.qwwqwwq./qqqwwwqqq/...qgq.../....g..../....g..../...g...../...g...../..nn...../..n......','...qqq.../.qqwwwqq./qwwqwqwwq/qwqwqwqwq/.qwwqwwq./..qqwqq../....g..../....g..../....g..../....g..../....n..../....n....','..q.q../.wqwqw./qwwqwwq/.qwwwq./..qgq../...g.../...g.../...g.../...n...'],CLK='.....q.q.q...../...q.wqwqw.q.../..wqwwqwqwwqw../.q.wwqwwwqww.q./..wwwqwwwqwww../.qqwwwwqwwwwqq./.wwwwwqnqwwwww./.qqwwwwqwwwwqq./..wwwqwwwqwww../.q.wwqwwwqww.q./..wqwwqwqwwqw../...q.wqwqw.q.../.....q.g.q...../.......g......./.......g......./.......g.......',SDC={q:'#d3b3ee',w:W,g:'#9f7fcf',n:'#a8683c'};
look('trail:dandelions',{fx(s,q,t,i){const h=home(q,i);air(q,i,t,.008,{l:4,m:4,L:66,w:17,c:22,z:.4},(x,y,u,j,f)=>ct(s,x+sin(t*.12+j)*2,y+sin(t*.17+j*2)*1.4,SD[j%4===3?2:sin(t*.12+j)>0?0:1],SDC,!f));for(let k=0;k<4;k++){const x=((h.x-16-t*.3-k*34)%136+136)%136-40;ct(s,x+(sin(t*.15+k)>.5?1:0),GR-5,CLK,SDC,1)}},crest:'#cdb0ff',x:4});
// little stars: plump, pastel, some of them flash
const ST=['.....a...../....afa..../....alb..../aaaaafbaaaa/allffffffsb/.afffffssb./..affffsb../..afffssb../.afffbsssb./.afbb.bbsb./.bb.....bb.','...a.../..afb../aaaffab/afffffb/.affsb./.afbsb./.bb.bb.','..a../aafab/.afb./.b.b.'],STC=[['#ffc94d','#e0982a','#fff0a8','#ffe07a'],['#ff94bd','#e0608f','#ffd3e2','#ffb3cd'],['#b48cf5','#8a62d6','#e6d9ff','#cdb8ff'],['#74cf9c','#3f9a6f','#cdf5d8','#a5e8bb'],['#7db8f2','#4f8fd6','#d3eaff','#aed6ff']].map(([a,b,f,z])=>({a,b,f,s:z,l:W}));
look('trail:littlestars',{fx(s,q,t,i){air(q,i,t,.01,{l:4,m:5,L:64,w:16,z:.4},(x,y,u,j,f)=>{const p=fr(t*.07+hxx(j)),n=[0,1,0,2,1][(j+(j/4|0))%5]+(p<.12?1:0);if(p<.12&&n<3&&!f)star4(s,x+3,y-3,'#ffd257',2,1);if(n<3)ct(s,x,y,ST[n],STC[(j*3+(j/4|0))%5],!f);if(p<.12&&f)star4(s,x+3,y-3,'#ffd257',2)})},crest:'#ffd257',x:4});
// coins in the shape of a flower, turning
const FC=['....aaaa..../...allffb.../.aa.affb.aa./allfaffbalfb/alfffCCffffb/affaCccCaffb/.bbbCccCbbb./..affCCffb../.alffbaffsb./.afffbafffb./..bbb..bbb..','...aa.../..alfb../aa.afbaa/alfabalb/alfCCffb/afaccaab/.bbccbb./.alCCfb./alfbafsb/affbaffb/.bb..bb.','.aa./alfb/.ab./alfb/aCcb/aCcb/.ab./alfb/affb/.bb.','ab/lb/lb/ab/lb/lb/lb/ab/lb/lb/ab'],FCC={a:'#e8a62e',b:'#c97a1a',f:'#ffd257',l:'#fff0a8',s:'#ffbe3d',c:'#ffb3cd',C:'#e0608f'},FCY=[0,0,0,1,2,3,2,1];
look('trail:petalcoins',{fx(s,q,t,i){air(q,i,t,.01,{l:4,m:4,L:66,w:17,z:.5},(x,y,u,j,f)=>{const n=(t*.45+j*3|0)%8;ct(s,x,y,FC[FCY[n]],FCC,!f,n>4)})},crest:'#ffd257',x:4});
// hearts that shoot by, each on a streak of light
look('trail:heartbolts',{fx(s,q,t,i){const h=home(q,i);air(q,i,t,.024,{l:5,m:3,L:92,w:18,c:20,z:.5},(x,y,u,j,f)=>{const p=!f,k=j%2?['#ff5c93','#ff9cc4','#ffd3e2']:['#ff9cc4','#ffc4d9','#fff4f8'],a=.44*Math.exp(-u*2.2),put=(X,Y,c)=>p?s.back(X,Y,c):Math.hypot(X-h.x,Y-h.y)>h.r+3&&s.set(X,Y,c),H=()=>ct(s,x,y,HB[j%3===1?1:2],j%2?HP:HL,p),S=()=>{for(let d=2;d<21;d++){const w=2.7*(1-d/21)**.7;for(let o=-2;o<=2;o++)if(abs(o)<=w&&(d<15||(d+o)&1))put(x+d,y+o-.5+d*a,abs(o)<w-1?d<12?W:k[2]:d<9?k[0]:k[1])}};p?(H(),S()):(S(),H())})},crest:'#ff5c93',x:4});
// little stars fly along with Berry, each with a long pastel tail
look('trail:shootstars',{fx(s,q,t,i){const h=home(q,i);[[-10,-23,1,22],[-25,-15,0,26],[-23,4,0,24],[-8,16,1,20],[-41,-8,1,24],[-39,14,0,26],[-34,-27,1,18],[-58,-1,1,20],[-55,24,1,20]].forEach(([a,b,n,L],j)=>{const m=sin(t*.09+j*2)*3,X=h.x+a+m*.9,Y=h.y+b+m*.5+sin(t*.21+j)*.8,C=[['#ff94bd','#ffd3e2','#fff0f6'],['#ffc94d','#ffe99a','#fffbe0'],['#8cc4fa','#cfe8ff','#f3faff'],['#b48cf5','#ddceff','#f6f0ff'],['#7fd6a4','#c2f0d0','#f0fff4']][j%5];ct(s,X,Y,ST[n],STC[[1,0,4,2,3][j%5]],1);for(let d=2;d<L;d++){const v=d/L,wv=sin(t*.35-d*.28+j)*v*1.6,w=(1-v)*(n?1.7:2.4);for(let o=-w;o<=w;o++)s.back(X-d*.88-o*.45+wv*.45,Y-d*.47+o*.88-wv*.88,abs(o)<w*.4?C[2]:v>.6||abs(o)>w*.75?C[0]:C[1])}})},crest:'#ffd257',x:4});
// tiny strawberries, spilled out of a basket: they tumble, bounce and roll on
const SB=['..d.g.d./.dGgGgd./adgdgdga/alfgfyfb/afyffffb/bfffyffb/.bfyffb./..bffb../...bb...','.....gd../.aaadGgd./alffgGgG./afyffgdg./affffyfd./bfyfffb../.bfyffb../..bbbb...'],SBC={a:'#e8456f',b:'#b01e48',f:'#ff5578',l:'#ffa3b5',y:'#fff0b0',g:'#63c983',d:'#2f8f5b',G:'#a9eba9'};
const sberry=(s,x,y,k,b)=>ct(s,x,y,tn(SB[k&1],k>>1),SBC,b);
look('trail:berries',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<14;j++){const u=fr(t*.0105+j/14),l=j*5%7,c=j%2,G0=GR+(c?7:-1),x=h.x-3-u*(26+l*6.4),v=u/.62,y=u<.62?lerp(h.y-8+c*5,G0,v**1.7)-sin(PI*v)*(11+l*1.6):G0-abs(sin((u-.62)*PI*5.2))*10*(1-u)*1.6;sberry(s,x,y,floor(u*18+j)&7,u<.62&&x<h.x-h.r-8&&j%3===0?0:1)}},crest:'#ff5578',x:4});
// glitter: a broad stream of fine dust with two bright strands in it that cross; it flashes
look('trail:glitter',{fx(s,q,t,i){const h=home(q,i),C=['#ffc94d','#ff5c93','#f2a63c','#ff9cc4','#ffe08a','#ff7fab','#c98af0'],go=(u,o)=>{const d=u*66,e=max(0,1-d/36);return[h.x-2-d*.93-o*.3,h.y-1-20*(1-Math.exp(-d/36))+o*(.94+e*.2)]};
 for(let j=0;j<330;j++){const u=fr(t*.013*(1+hxx(j)*.4)+hxx(j+500)),z=hxx(j+77)*2-1,b=j%2,o=b?sin(u*9-t*.14+(j%4>1?PI:0))*(h.r+3)*(1-u*.35)+z*2.6:z*(h.r+5),[x,y]=go(u,o),p=fr(t*.09+hxx(j+31)),k=C[j*5%7];if(j%8===1)p<.4?star4(s,x,y,k,p<.2?2:1,1):s.rect(x,y,2,2,k,1);else if(b)s.rect(x,y,p<.5?2:1,1,p<.08?W:k,1);else s.back(x,y,p<.1?W:k)}},x:4});
// a sheet as large as the part of the stage behind Berry, for what is wider than one sprite. big(s, back, draw)
const big=(s,b,f,x0=-40,w=136)=>{const g=new G(w,72,-x0,8);f(g);for(let n=0;n<g.c.length;n++){const k=g.c[n];if(k)b?s.back(x0+n%w,(n/w|0)-8,k):s.set(x0+n%w,(n/w|0)-8,k)}};
const BOW='..aaa.......aaa../.affffa...affffb./affllffa.affllffb/aflllfssaafllffsb/afllffsbafbsfffsb/affffssbafbssffsb/.affssbbssbbsssb./..aaabsbbbsbbbb../...afssb.bfssb.../..affsb...bffsb../..affb.....bffb../.affb.......bffb./.abb.........bbb.',BWC={a:'#e0709f',b:'#c9487f',f:'#ff9cc4',l:'#ffd3e2',s:'#f0649a'};
// satin: one wide ribbon winds around Berry's tail; the outside is light, the inside dark
look('trail:satin',{fx(s,q,t,i){const h=home(q,i),N=60,L=33,D=[-.9,-.44],at=u=>{const d=u*L,p=d*.165-t*.15,A=(h.r+3)*(1-u*.42);return[h.x-3-d*.92-sin(p)*A*.42,h.y-1-19*(1-Math.exp(-d/30))+sin(p)*A*.9,cos(p)]},seg=(g,f)=>{const m=g.mask(),l=g.mask(),w=4.6;for(let n=0;n<N;n++){const a=at(n/N),c=at((n+1.3)/N);if((a[2]>0)!==f)continue;const Q=(M,x,y)=>g.poly(M,[[a[0]+D[0]*x,a[1]+D[1]*x],[a[0]+D[0]*y,a[1]+D[1]*y],[c[0]+D[0]*y,c[1]+D[1]*y],[c[0]+D[0]*x,c[1]+D[1]*x]]);Q(m,-w,w);if(f)Q(l,-.4,2.2)}g.lay(m,f?'#d6568a':'#b83a72',f?'#ffa9c8':'#ec5a90',1);if(f)g.fill(l,'#ffe3ee')},e=at(1);const x0=floor(h.x)-62;ct(s,e[0]-2,e[1]-1,BOW,BWC,0);big(s,0,g=>{seg(g,true);for(let n=0;n<g.c.length;n++){const X=x0+n%84,Y=(n/84|0)-8;if(Math.hypot(X+.5-h.x,Y+.5-h.y)<h.r+2)g.c[n]=null}},x0,84);ct(s,e[0]-2,e[1]-1,BOW,BWC,0);big(s,1,g=>seg(g,false),x0,84)},x:5});
// a road of sweets. They lie in two rows and jump up one after the other on a cheer
const CN=['..aaaaa../.aWWffWb./aWWfWWffb/affWWWWfb/afWWWWffb/.bffWWWb./..bbbbb..','.rrr.rrr./rRWRrRRRr/rRWRRRRRr/rRRRRRRRr/.rRRRRRr./..rRRRr../...rrr...','.o.o.o.o./oUUUUUUUt/.UTUUUTUt/oUUUUUUUt/.UTUUUTUt/oUUUUUUUt/.t.t.t.t.','...ggg.../..gHWGg../.gHGGGGg./.gGGGGGg./gHGGGGGGg/gGGGGGGGg/.ggggggg.','.aaaaaaa./.fllllfs./.WWWWWWc./.ddddddd./.WWWWWWc./.ffffffs./.bbbbbbb.','..vvvvv../.vXXVVVv./vXXdddVVv/vXVdDdVVv/vVVdddVVv/.vVVVVVv./..vvvvv..','..ooooo../.oYYyyyo./oYYYyyyyo/oYyyyyyyo/oyyyyyyyo/.oyyyyyo./..ooooo..','..ttttt../.tTTTTTt./tTWTRTYTt/tTTTTTTTt/tTRTBTWTt/.tTTTTTt./..ttttt..','.uuuuuuu./uCCCBBBBu/uCBBBBBBu/uCBBWBBBu/uBBBBBBBu/uBBBBBBBu/.uuuuuuu.'],CNC={a:'#f08fb4',b:'#c9487f',f:'#ff9cc4',l:'#ffe3ee',s:'#f0649a',W,c:'#fff6ea',d:'#6b3a5a',D:'#8a5a7a',g:'#4fae7a',G:'#a4e3b6',H:'#d8f7dd',y:'#ffd257',Y:'#fff3b8',o:'#d9922e',t:'#a8683c',T:'#e0a874',U:'#ffd9a8',v:'#8f6fd6',V:'#cdb0ff',X:'#efe4ff',u:'#5a9be0',B:'#a5d3ff',C:'#dbeeff',r:'#e8305f',R:'#ff5c93'};
look('trail:candyroad',{fx(s,q,t,i){const h=home(q,i),xe=h.x+9,v=t*.45,P=[];for(const r of [1,0])for(let k=floor(v/10)-1;;k++){const x=xe-3-(k*10-v+10+(r?5:0));if(x<-46)break;const n=i>=9?i-9-(xe-x)/11:-1,dr=max(0,1-(xe-5-x)/8)**2*13,j=n>0&&n<6?sin(n/6*PI)*(13-r*3):dr;P.push([x,GR+4+r*7,j,((k*5+r*4)%9+9)%9,r])}for(const [x,y,j,c,r] of P){if(x>xe-5)continue;ct(s,x,y-j,CN[c],CNC,1);if(j>5)star4(s,x-5,y-j-4,'#ffd257',1,1);if(!j&&(floor(x)+t)%23===0)star4(s,x-2,y-2,W,1)}
 for(let x=xe-7-(v%7);x>-48;x-=7)ct(s,x,GR+.5,'..aaa../.aWWWa./aWWWWWa/aWWlWWa/.aa.aa.',{a:'#f08fb4',W,l:'#ffe3ee'},1);
 big(s,1,g=>{const m=g.mask();g.poly(m,[[-44,GR+.5],[xe-4,GR+.5],[xe,GR+4],[xe,GR+12],[xe-4,GR+15.5],[-44,GR+15.5]]);g.lay(m,'#f08fb4','#ffe3c2',1);for(const [x,y,,,r] of P)if(x<xe-5)g.rect(x-3,y+2,7,2,'#f2c49a')});},crest:'#ff9cc4',x:5});
// a double string of pearls hangs behind Berry in the wind. A cheer breaks it, the pearls bounce, and then they find each other again
const prl=(s,x,y,r,b,k=0)=>r>2.4?ct(s,x,y,'..aaa../.aWlla./aWllllb/allllsb/alllssb/.blssb./..bbb..',{a:'#d9a3c9',b:'#b87ab0',W,l:'#fff3fa',s:'#f3d3ea'},b):ct(s,x,y,'.aa./aWlb/alsb/.bb.',k?{a:'#f08fb4',b:'#d6568a',W,l:'#ffd3e2',s:'#ffb3cd'}:{a:'#d9a3c9',b:'#b87ab0',W,l:'#fff3fa',s:'#f3d3ea'},b);
look('trail:pearls',{fx(s,q,t,i){const h=home(q,i),A=[h.x-3,h.y+h.r*.75],B=[h.x-40,h.y-13+sin(t*.13)*2],P=[];for(const [n,sg,z] of [[14,9,0],[17,21,1]])for(let j=0;j<=n;j++){const u=j/n,w=sin(t*.16-u*3+z)*2.2*sin(u*PI);P.push([lerp(A[0],B[0],u)+w*.6,lerp(A[1],B[1],u)+sin(PI*u)*(sg+sin(t*.13+z)*1.6)+w,z&&j===floor(n/2)?3:1.5,j,z])}
 const n=i-9,br=n>=0&&n<11;if(!br)ct(s,B[0]-1,B[1]-1,'aa...aa/affaffb/aflsffb/.bfsfb./.fb.bf./bb...bb',BWC,1);P.sort((a,b)=>b[2]-a[2]);P.forEach(([x,y,r,j,z],k)=>{if(br){const G0=GR+2+hxx(k+3)*10-r,vx=(hxx(k)-.62)*4,m=min(n,8),y0=y,fall=Math.sqrt(max(0,G0-y0)/.55),X=x+vx*m;let Y;if(m<fall)Y=y0-hxx(k+7)*3*m*(1-m/fall)+(G0-y0)*(m/fall)**2;else{const e=(m-fall)/2.6;Y=G0-abs(sin(e*PI))*8/(1+floor(e))**1.4}const bk=n>8?(n-8)/3:0;x=lerp(X,x,bk);y=lerp(Y,y0,bk)}prl(s,x,y,r,br&&k%3?0:1,j%4===2)})},crest:'#d9a3c9',x:4});
// a song on five golden lines
const NT=['....ee./....ele/....e.e/....e../....e../.eeee../elffe../efffe../.eee...','...eeeeee/...effffe/...eeeeee/...e....e/...e....e/.eee..eee/elfe.elfe/effe.effe/.ee...ee.','....e/....e/....e/....e/.eeee/elffe/efffe/.eee.'],NTC=[{e:'#c9386f',f:'#ff7fab',l:'#ffc4d9'},{e:'#8a62d6',f:'#cdb0ff',l:'#efe4ff'}],CLEF='.....ggg../....ghhhg./....gh.ghg/....gh.ghg/....ghghg./....ghhg../...ghhg.../..ghhgg.../.ghhg.hg../.ghg.ghg../ghg.ghhhg./ghg.ghghhg/ghg.ghg.hg/.ghgghgghg/..ghhhhhg./...gghgg../.....hg.../..gg.hg.../..ghhhg.../...ggg....';
look('trail:lovesong',{fx(s,q,t,i){const h=home(q,i),n=i>=9?i-9:-1,on1=n>=0&&n<12,A=on1?3.6+3*sin(n/12*PI):2.8,X0=h.x-6,X1=h.x-47,Y=x=>{const d=X0-x;return h.y+9-d*.26+sin(d*.16-t*.2)*A*min(1,d/16)};
 for(let k=0;k<3;k++){const u=fr(t*.011+k/3),x=X0-4-u*26,y=Y(x)-3+[0,3,-2][k];if(on1)continue;ct(s,x,y-(k===1?0:2),k===1?HB[1]:NT[k],k===1?HP:NTC[k>>1],1)}
 if(on1)for(let k=0;k<15;k++){const u=n/11,a=-PI*(.06+.86*k/14),d=(26+hxx(k)*24)*Math.sqrt(u),x=h.x-14+cos(a)*d*1.1,y=Y(X0-14)+sin(a)*d+u*u*12+sin(n*.9+k)*1.2;if(u<.95)k%3===1?ct(s,x,y,HB[u<.7?2:1],k%2?HP:HL,1):ct(s,x,y,NT[k%4?0:1],NTC[k>>1&1],1);if((k+n)%4===0)star4(s,x+5,y-4,'#ffd257',1,1)}
 ct(s,X1+9,Y(X1+9)-1,CLEF,{g:'#d98a1e',h:on1&&n%2?'#fff3b8':'#ffd257'},1);
 for(let x=floor(X1);x<X0+3;x++)for(let l=-2;l<=2;l++){const y=Y(x)+l*3,z=(x+l*3+t)%19===0;if(on1){s.back(x,y,'#fff3b8');s.back(x,y+1,'#ffc13d')}else s.back(x,y,z?'#fff3b8':'#eba62e')}
 for(let k=0;k<4;k++){const u=fr(t*.016+k/4),x=h.x-8-u*46,y=h.y-18-u*7+sin(t*.2+k*2)*2;k%2?ct(s,x,y,HB[u<.6?1:0],HL,1):ct(s,x,y,NT[2],NTC[k>>1],1)}},crest:'#ffd257',x:5});

// ==== cheer effects ====
// where the ground under Berry is, whatever frame it is
const hx=(q,n)=>home(q,n+12).x;
// Berry's largest forms (petals, a shell, clouds all around) would hide what stands behind them. For those it gets a stage where 'behind' means over the petals, but never over head, hat and tail
const over=(s,q)=>{let n=0;for(let a=-1.4;a<3.2;a+=.2)for(const d of [7,12]){const k=s.at(q.x+cos(a)*(q.r+d),q.y+sin(a)*(q.r+d));if(k&&k!=='shadow')n++}if(n<26)return s;
 const o=Object.create(s),M=new Uint8Array(9792),cw=cos(q.w),sw=sin(q.w),I=(x,y)=>x<-40||x>=96||y<-8||y>=64?-1:(floor(y)+8)*136+floor(x)+40,mine=(x,y)=>{const X=x+.5-q.x,Y=y+.5-q.y,a=X*cw+Y*sw;return X*X+Y*Y<(q.r+2.5)**2||(abs(X)<q.r&&Y<0&&Y>-q.r*1.6)||(a>0&&a<32&&abs(Y*cw-X*sw)<(q.r+1)*(1-a/38))};
 o.set=(x,y,k)=>{const i=I(x,y);if(i>=0){s.set(x,y,k);M[i]=1}};o.back=(x,y,k)=>{const i=I(x,y);if(i<0||M[i])return;const r=s.at(x,y);if(!r||r==='shadow')s.back(x,y,k);else if(mine(x,y))return;else s.set(x,y,k);M[i]=1};return o};
const hp=(g,x,y,r,sy=1)=>{const P=[];for(let a=0;a<tau;a+=.12)P.push([x+r*1.06*sin(a)**3,y-r*sy*(.84*cos(a)-.33*cos(2*a)-.13*cos(3*a)-.05*cos(4*a))]);return g.poly(g.mask(),P)};
// how far a point is from the middle of a heart, 1 on the outline of a heart of size 1: quick enough for whole pictures. hwav has a softer notch, for wide rings of hearts
const HT=(()=>{const T=new Float32Array(360),P=[];for(let a=0;a<tau;a+=.01){const X=1.06*sin(a)**3,Y=-(.84*cos(a)-.33*cos(2*a)-.13*cos(3*a)-.05*cos(4*a));P.push([(Math.atan2(Y,X)/tau+1)%1*360|0,Math.hypot(X,Y)])}for(const [k,r] of P)T[k]=max(T[k],r);for(let i=0;i<360;i++)if(!T[i])T[i]=T[(i+359)%360];return T})(),hlev=(x,y)=>Math.hypot(x,y)/HT[((Math.atan2(y,x)/tau+1)*360|0)%360],HS=HT.map((_,i)=>{let z=0;for(let d=-16;d<=16;d++)z+=HT[(i+d+360)%360];return z/33}),hwav=(x,y)=>Math.hypot(x,y)/HS[((Math.atan2(y,x)/tau+1)*360|0)%360],each=(g,f)=>{for(let y=-g.my;y<g.h-g.my;y++)for(let x=-g.mx;x<g.w-g.mx;x++){const k=f(x+.5,y+.5);if(k)g.set(x,y,k)}};
// rays for flash frames: n beams from the middle, each as wide as w, with a bow of light left free around Berry
const beam=(g,k,x,y,n,w,r0,rot=0,cs)=>{for(let i=0;i<n;i++){const a=i/n*tau+rot,m=g.mask();g.poly(m,[[x+cos(a)*r0,y+sin(a)*r0],[x+cos(a-w)*120,y+sin(a-w)*120],[x+cos(a+w)*120,y+sin(a+w)*120]]);g.fill(m,cs?cs[i%cs.length]:k)}};
// letters: light on top, an edge around them
const txt=(s,x,y,r,[l,f,e],b)=>{const R=r.split('/'),H=(i,j)=>R[j]&&R[j][i]&&R[j][i]!=='.',p=(a,c,k)=>b?s.back(a,c,k):s.set(a,c,k),w=R[0].length,E=()=>{for(let j=-1;j<=R.length;j++)for(let i=-1;i<=w;i++){let o=0;for(let c=-1;c<2&&!o;c++)for(let a=-1;a<2;a++)if(H(i+a,j+c)){o=1;break}if(o)p(x+i,y+j,e)}},I=()=>R.forEach((z,j)=>[...z].forEach((c,i)=>{if(c!=='.')p(x+i,y+j,j<R.length*.42?l:f)}));x=round(x);y=round(y);b?(I(),E()):(E(),I())};
// 1 a crown of strawberry milk
const milkw=(s,cx,cy,R,H,fr0)=>{const X0=floor(cx)-46,g=new G(92,72,-X0,8),m=g.mask(),T=[],B=[];for(let k=0;k<=64;k++){const a=(fr0?0:PI)+k/64*PI,c=abs(cos(a*5.5+.4)),z=H*(fr0?.72:1)*(.42+.58*c**3),X=cx+cos(a)*R,Y=cy+sin(a)*R*.27;T.push([X+cos(a)*z*.42,Y-z]);B.unshift([X,Y+(fr0?1.5:0)])}g.lay(g.poly(m,[...T,...B]),fr0?'#e0709f':'#e88fb2',fr0?'#ffc4d9':'#ff9cc4',1);
 if(fr0)for(let k=1;k<64;k++){const a=k/64*PI,c=abs(cos(a*5.5+.4)),z=H*.72*(.42+.58*c**3);if(c>.55&&z>3)for(let d=1.6;d<z*.7;d++)g.set(cx+cos(a)*(R+d*.42),cy+sin(a)*R*.27-d,c>.86?W:'#ffe3ee')}
 for(let n=0;n<g.c.length;n++)if(g.c[n])fr0?s.set(X0+n%92,(n/92|0)-8,g.c[n]):s.back(X0+n%92,(n/92|0)-8,g.c[n])};
const drop=(s,x,y,n,b)=>ct(s,x,y,['ab/bb','.aa./aWfb/affb/.bb.','.aaa./aWffb/afffb/afffb/.bbb.'][n],{a:'#f58fb8',b:'#e0709f',f:'#ffc4d9',W},b);
HITS.milksplash={im:['#fff4f8','#ff6fa0','#ff9cc4',W],th:15,pat(g,k,q,n){const R=rng(5),m=g.mask();for(let i=0;i<17;i++){const a=i/17*tau+R()*.2+n,L=20+R()*13+n*6;for(let d=13;d<L;d+=.7)g.disc(m,q.x+cos(a)*d*1.2,q.y-4+sin(a)*d,lerp(3.4,1,(d-13)/(L-13)));g.disc(m,q.x+cos(a)*(L+4)*1.2,q.y-4+sin(a)*(L+4),2+R()*2.4)}g.fill(m,k)},
 f(s,q,u,t,n){const x=hx(q,n),R=[13,18,22,25,27,28.5,29.5,30,30][min(8,n)],H=[9,17,21,20,17,12,6,2,0][min(8,n)],cy=GR+3;
 for(let k=0;k<16;k++){const a=k/16*tau+.2,v=2.3+hxx(k)*1.5,m=n+1,X=x+cos(a)*(12+m*(1.7+hxx(k+4)*1.5)),Y=cy+sin(a)*5-6-v*2.1*m+m*m*.52;if(Y<GR+4+sin(a)*5)drop(s,X,Y,n>5?k%2:1+(k%3?0:1),abs(X-q.x)<15&&Y<q.y+13&&Y>q.y-12?1:0)}
 if(H>1){milkw(s,x,cy+1,R,H,1);milkw(s,x,cy+1,R,H,0)}
 const P=n<7?R+3:R+3-(n-6)*6;if(P>2){s.disc(x-P*.3,cy,P*.42,'#ffe3ee',1,P*.08);s.disc(x,cy+1,P-1,'#ffc4d9',1,P*.27-.4);s.disc(x,cy+1,P+1,'#ef8fb4',1,P*.27+.9)}}};
// 2 flowers fly up and rain down
const FW={rose:['..aaaa.../.alllfab./alfaaafsb/afalffafb/afasfsafb/afsaaassb/.bsfffsb./dGbbbbbGd/.dgGdGgd./...ddd...',{a:'#e0608f',b:'#b83a6c',f:'#ff8fb8',l:'#ffc4d9',s:'#f0649a',g:'#4fae74',G:'#8fe09a',d:'#2f8f5b'}],daisy:['..pp.pp../.pwwpwwp./.pwwwwwq./ppwoyowpq/pwwyYywwq/.qwoyowq./.pwwwwwq./.pwwqwwq./..qq.qq..',{p:'#f5a3c0',q:'#d97fa6',w:W,o:'#e0982a',y:'#ffc94d',Y:'#fff0a8'}],tulip:['.a.a.a./alaflab/alfffsb/alfffsb/.affsb./..bbb../...g.../Gg.g.g./.Ggg.gG/..dgdG./...g.../...g...',{a:'#f0b93a',b:'#d98a1e',f:'#ffe07a',l:'#fff6d0',s:'#ffcf5c',g:'#4fae74',G:'#8fe09a',d:'#2f8f5b'}],bell:['...g.../..gGg../.vXVVv./.vXVVv./vXVVVVv/vVVVVVv/v.v.v.v',{g:'#4fae74',G:'#8fe09a',v:'#8f6fd6',V:'#cdb0ff',X:'#efe4ff'}],leaf:['....dd/..ddGd/.dGGgd/dGGggd/dGggd./dddd..',{d:'#2f8f5b',G:'#a9eba9',g:'#63c983'}],blue:['..pp..../.pllp.../pplyypp./pllyYllp/.ppyypp./.pllpllp/..pp.pp.',{p:'#6fa8e8',l:'#d3eaff',y:'#ffc94d',Y:'#fff0a8'}]},FWK=['rose','daisy','leaf','tulip','bell','blue','rose','leaf','daisy'];
const flw=(s,x,y,k,r,b)=>{const [R,p]=FW[k];ct(s,x,y,tn(R,r),p,b)};
HITS.bouquet={im:['#fff3b8','#ff5c93','#ff8fb8','#fffaf0'],th:15,pat(g,k,q,n){for(let i=0;i<(n>1?10:8);i++){const a=i/(n>1?10:8)*tau+n*.3,d=n>1?33:27,X=q.x+cos(a)*d*1.35,Y=q.y-6+sin(a)*d,m=g.mask();for(let j=0;j<5;j++){const c=j*tau/5+a;g.disc(m,X+cos(c)*5,Y+sin(c)*5,4.4)}g.fill(m,k);g.fill(g.disc(g.mask(),X,Y,2.8),n>1?'#ff8fb8':'#fff3b8')}},
 f(s,q,u,t,n){const x=hx(q,n),m=n+1.6;for(let k=0;k<44;k++){const a=-PI*(.06+.88*fr(k*.618)),v=3.4+hxx(k)*2.8,X=x+cos(a)*(8+v*m*1.1),Y=GR-6+sin(a)*v*m*1.66+m*m*.6;if(Y>GR+12+k%5||Y<-14)continue;const hid=abs(X-q.x)<q.r+5&&abs(Y-q.y)<q.r+4;k%7===6?petal(s,X,Y,k+n,hid):flw(s,X,Y,FWK[k%9],FWK[k%9]==='leaf'||k%4===1?(n+k)&3:0,hid)}}};
// 3 sugar everywhere
HITS.sprinkleb={im:['#fff6ea','#ff5c93','#a07fe6','#fff3b8'],th:14,pat(g,k,q,n){const R=rng(9+n);for(let i=0;i<46;i++){const a=i/46*tau+R()*.1,b=17+R()*26,l=6+R()*5,c=n>1?k:SPK[i%6][0];for(let d=b;d<b+l;d+=.5)for(let o=-1;o<=1;o+=.5)g.set(q.x+cos(a)*d*1.25-sin(a)*o,q.y-4+sin(a)*d+cos(a)*o,c)}},
 f(s,q,u,t,n){const x=q.x,y=n<2?q.y:29;for(let k=0;k<120;k++){const a=k*2.39996,v=9+hxx(k)*32,e=1-Math.exp(-(n+1)*.5),X=x+cos(a)*(9+v*e*1.3),Y=y+sin(a)*(7+v*e*.95)+n*n*.3*(.5+hxx(k+3)),z=n>6?(k+n)%(n>8?3:2):0;if(Y>GR+13||z)continue;const hid=Math.hypot(X-q.x,Y-q.y)<q.r+4;if(k%8===0)ct(s,X,Y,ST[k%16?1:0],STC[k/8%5|0],hid);else if(k%8===4)s.rect(X,Y,2,2,W,hid);else sprk(s,X,Y,floor(a/PI*4+n*.6),k,hid)}}};
// 4 a burst with big letters
const YA=['fff...fff/ffff.ffff/.fffffff./.fffffff./..fffff../...fff.../...fff.../...fff.../...fff...','...fff.../..fffff../..fffff../.fff.fff./.fff.fff./.fffffff./fffffffff/fff...fff/fff...fff','fff/fff/fff/fff/fff/.f./.../fff/fff'],YC=[['#ff8fb8','#ff4f8b'],['#cdb0ff','#9a6ff0'],['#ffd873','#ffab2e'],['#8fe0ac','#35b87c']];
const burstP=(x,y,rx,ry,n,k,rot=0)=>Array.from({length:n*2},(_,i)=>{const a=i/n/2*tau+rot,z=i%2?k:1+.12*sin(i*2.7);return[x+cos(a)*rx*z,y+sin(a)*ry*z]});
HITS.yay={im:['#ffe08a','#ff5c93','#ff8fb8','#fffaf0'],th:17,pat(g,k,q,n){const o=n>1?3:0;for(let j=-2;j<12;j++)for(let i=-8;i<20;i++){const X=i*6+(j&1)*3+o,Y=j*6+o,d=Math.hypot(X-q.x,Y-q.y+4),r=min(3.4,(d-12)/11);if(r>.4)g.fill(g.disc(g.mask(),X,Y,r),n>1?'#ffc4d9':'#ffb52e')}g.fill(g.poly(g.mask(),burstP(q.x,q.y-4,36,29,13,.7,n*.2)),n>1?'#ff5c93':'#fffaf0')},
 f(s,q,u,t,n){const x=hx(q,n)-9,y=9,z=[.55,1.18,.94,1.04,1,1,1,1.12,.62,0][min(9,n)];if(z<=0)return;
 [[-19,'y',4],[-8,'a',-2],[3,'y',-5],[14,'!',-3]].forEach(([d,c,e],k)=>{const p=n-k*.7;if(p<0)return;const L=c==='a'?YA[1]:c==='!'?YA[2]:YA[0],dy=(p<1?-7:p<2?2:p<3?-1:0)+(n>4?round(sin(n*1.3+k*1.4)):0);if(z>.8)txt(s,x+d,y-3+e+dy,L,[YC[k][0],YC[k][1],'#8a2f66'])});
 big(s,1,g=>{g.lay(g.poly(g.mask(),burstP(x,y+.5,30*z,16.5*z,12,.76,n%2*.08)),'#ff8fb8','#fff6d8',1.6);g.fill(g.poly(g.mask(),burstP(x-1,y,24*z,12.5*z,12,.78,n%2*.08)),'#fffdf5')});
 for(let k=0;k<38;k++){const a=k*2.4,d=17+(1-Math.exp(-n*.6))*(5+hxx(k)*26),X=hx(q,n)+cos(a)*d*1.2,Y=27+sin(a)*d*.85+n*n*(.1+hxx(k+5)*.2);if(n>7&&(k+n)%2)continue;const c=YC[k%4];k%3===0?ct(s,X,Y,ST[k%2?1:2],STC[k%5],1):k%3===1?ct(s,X,Y,HB[k%2?0:1],k%2?HP:HL,1):s.rect(X,Y,(k+n)%2?3:2,(k+n)%2?2:3,c[k%2],1)}}};
// 5 a word and five stars
const PF=['ffff./ff.ff/ff.ff/ff.ff/ffff./ff.../ff...','fffff/ff.../ff.../ffff./ff.../ff.../fffff','ffff./ff.ff/ff.ff/ffff./ff.ff/ff.ff/ff.ff','fffff/ff.../ff.../ffff./ff.../ff.../ff...','fffff/ff.../ff.../ffff./ff.../ff.../fffff','.ffff/ff.../ff.../ff.../ff.../ff.../.ffff','ffffff/..ff../..ff../..ff../..ff../..ff../..ff..','ff/ff/ff/ff/ff/../ff'];
const bigstar=(s,x,y,r,rot,b,C=['#e0982a','#ffd257','#fff3b8'])=>on(s,x,y,12,b,g=>{const P=k=>Array.from({length:10},(_,i)=>{const a=-PI/2+rot+i*PI/5,d=(i%2?.56:1.08)*r*k;return[cos(a)*d,sin(a)*d]});g.lay(g.poly(g.mask(),P(1)),C[0],C[1],1);if(r>4)g.fill(g.poly(g.mask(),P(.5).map(([a,c])=>[a-1,c-1])),C[2])});
HITS.perfect={im:['#fff3b8','#ff5c93','#ff5c93','#fff3b8'],th:17,pat(g,k,q,n){for(let i=5;i>0;i--){const r=i*13+n*3,P=[];for(let j=0;j<10;j++){const a=-PI/2+j*PI/5+n*.1,d=j%2?r*.55:r;P.push([q.x+cos(a)*d*1.2,q.y-6+sin(a)*d*1.1])}g.fill(g.poly(g.mask(),P),i%2?n>1?'#ffd257':'#ff9cc4':n>1?'#ff5c93':'#fff3b8')}},
 f(s0,q,u,t,n){const s=over(s0,q),x=hx(q,n)-5,bye=n>6?(n-6)**2*2.6:0;[[-25,1],[-15,-14],[0,-20],[15,-14],[24,1]].forEach(([a,b],k)=>{const p=n-k*.9;if(p<0)return;const r=p<1?3.4:p<2?8.4:p<3?6.4:6.9,X=x+a,Y=24+b-bye;bigstar(s,X,Y,r,p<2?.3:sin(n*.6+k)*.12,1);if(p<3)for(let j=0;j<8;j++){const c=j/8*tau;s.rect(X+cos(c)*(6+p*3),Y+sin(c)*(6+p*3),p<2?2:1,p<2?2:1,j%2?'#ff8fb8':'#ffd257',1)}});
 let X=x-23;PF.forEach((L,k)=>{const p=n-k*.45,w=L.indexOf('/');if(p>=0)txt(s,X,GR-3+(p<1?-5:p<2?1:p<3?-1:0)+bye*1.6,L,[W,'#ffc4d9','#d6336f']);X+=w+1})}};
// 6 a kiss with lots of lipstick
const lips=(g,x,y,z,k,lk,sh=0)=>{const c=cos(sh),d=sin(sh),T=L=>L.map(([a,b])=>[x+(a*c-b*d)*z,y+(a*d+b*c)*z]),mir=L=>[...L,...L.slice(0,-1).reverse().map(([a,b])=>[-a,b])],up=mir([[-1,-.02],[-.84,-.2],[-.62,-.42],[-.36,-.56],[-.18,-.54],[0,-.4]]),ul=[[.8,-.04],[.5,-.1],[.2,-.05],[0,-.02],[-.2,-.05],[-.5,-.1],[-.8,-.04]],lo=mir([[-.9,.07],[-.74,.3],[-.48,.5],[-.24,.6],[0,.62]]),ll=[[.8,.06],[.5,.02],[.2,.07],[0,.1],[-.2,.07],[-.5,.02],[-.8,.06]],m=g.mask();g.poly(m,T([...up,...ul]));g.poly(m,T([...lo,...ll]));g.fill(m,k);
 if(lk)for(let i=-9;i<=9;i++){const a=i/10;for(const [v0,v1] of [[-.5+abs(a)*.42,-.16],[.16,.54-abs(a)*.42]])if(v1-v0>.08)for(let v=v0;v<v1;v+=.5/z){const X=a*(1-abs(v)*.25)+(hxx(i*7)-.5)*.03;if((floor(v*z)+i*3)%7<5)g.set(x+(X*c-v*d)*z,y+(X*d+v*c)*z,lk)}}};
HITS.bigkiss={im:['#ffe3ee','#e8305f','#e8457d','#ffe3ee'],th:16,pat(g,k,q,n){const c=n>1?'#ffb3cd':'#ff9cc4';for(const [x,y,z,r] of n>1?[[q.x-29,8,10,-.3],[q.x+25,4,9,.25],[q.x-31,38,9,.2],[q.x+30,33,11,-.2],[q.x-3,54,10,.1],[q.x+1,-3,8,-.1],[-20,24,10,.3],[78,18,10,-.3]]:[[q.x,q.y-10,36,-.12]])lips(g,x,y,z,c,n>1?0:'#ffc4d9',r)},
 f(s0,q,u,t,n){const s=over(s0,q),x=hx(q,n)-3,z=[14,33,29,30.5,30,30,30,30,30,30][min(9,n)],c=n<6?0:(n-5)/4.4;for(let k=0;k<20;k++){const w=n-1-k*.22;if(w<0)continue;const a=-PI/2+(fr(k*.618)-.5)*4.6,d=14+22*(1-Math.exp(-w*.4)),X=x+3+cos(a)*d*1.3,Y=24+sin(a)*d-w*1.3+w*w*.05,sz=(w<1?0:w<8?k%3:k%3-1);if(sz>=0&&w<13)ct(s,X,Y,HB[sz],k%2?HP:HL,k%3?1:abs(X-q.x)<15&&abs(Y-q.y)<14?1:0)}
 if(c<1)big(s,1,g=>{lips(g,x,22,z,'#e8305f','#ff7fa8',-.1);if(c)for(let i=0;i<g.c.length;i++)if(g.c[i]&&hxx(i)<c)g.c[i]=null})}};
// 7 three scoops, cone up
const SCP=['.......O......./......OuO....../......OUO....../.....OuuUO...../.....OUuOO...../....OuOuUUO..../....OUuuOuO..../...OuuOuUUUO.../...eeeeeeeee.../..elllffffffe../.ellfffffffffe./.elffffffffffe./efffKffffKffffe/efffKffffKffffe/effppfeefppfffe/eeffffffffffffe/effeffeffeeffee/.ee.eee.ee.eee.','.......OO......./......OuUO....../......OUuO....../.....OuuUUO...../.....OUOuUO...../....OuuuOuUO..../....OuUuuUUO..../...eOOOOOOOOe.../..ellllfffffffe./.elllffffffffffe/.ellfKfffffKfffe/.elfKfKfffKfKffe/.efffppfeffppffe/eeffffffffffffee/efffeffffefffffe/.eeeeeeeeeeeeee.'],SC3=[['#d6568a','#ff9cc4','#ffe3ee','#ffc4d9'],['#3f9a6f','#a4e3b6','#e6fbea','#c9f3d4'],['#8f6fd6','#cdb0ff','#f3edff','#e0d3ff']];
HITS.icecreamd={im:['#fff6ea','#ff7fab','#ffb3d1','#fff6ea'],th:16,pat(g,k,q,n){const c=n>1?'#ff9cc4':'#ffdfae';for(let y=-8;y<64;y++)for(let x=-40;x<96;x++)if((x+y+800)%11<2||(x-y+800)%11<2)g.set(x,y,c);const m=g.mask();for(let i=0;i<9;i++){const a=i/9*tau+n;g.disc(m,q.x+cos(a)*17,q.y-5+sin(a)*15,11)}g.fill(m,n>1?'#ff7fab':'#ffe9f2')},
 f(s,q,u,t,n){const x=hx(q,n);[[-13,3,2],[-31,1,0],[20,2,1]].forEach(([a,l,c],k)=>{const [e,f,L,M]=SC3[c],C={e,f,l:L,K,p:c===1?'#ff9cc4':'#ff6fa0',O:'#a8683c',u:'#ffd9a0',U:'#f2b878'},X=x+a,w=n-l,G0=GR+3+(k?0:5);
  if(w<0){const Y=G0-13+w*17;ct(s,X,Y,SCP[0],C,0);for(const d of [-6,0,5])s.rect(X+d,Y-14-abs(d)*.6,1,4,f);return}
  const sink=[0,1,-1,0,1,3,7,11,14,17][min(9,w)],R=[9,12,13.6,14.6,15.6,16.6,17,17,15,12,8,4,0][min(12,w)];if(!R)return;
  on(s,X,G0+2,20,0,g=>{const m=g.mask();g.disc(m,0,1,R,R*.2+1);for(let j=0;j<5;j++)g.disc(m,(j-2)*R*.42,1.6+(j%2?1:0),R*.24,R*.16+1);g.lay(m,e,f,1);g.fill(g.disc(g.mask(),-R*.5,.4,R*.26,.9),M);[[.62,1],[-.72,2],[.14,3],[.34,1.6],[-.34,3]].forEach(([p,o],j)=>g.rect(p*R,o,j%2?2:1,j%2?1:2,SPK[(j+k*2)%6][0]))});
  if(sink<16){const R0=SCP[1].split('/'),H=16-sink;R0.slice(0,H).forEach((z,j)=>[...z].forEach((o,i)=>{if(o!=='.')s.set(X-8+i,G0+2-H+j,C[o])}))}
  for(let j=0;j<11;j++){const b=-PI*(.03+.94*j/10),v=2.3+hxx(j+k*20)*1.8,m=w+.7,DX=X+cos(b)*(8+v*m*1.5),DY=G0-3+sin(b)*v*m*1.4+m*m*.44;if(DY<G0+2&&w<9)j%3===1?sprk(s,DX,DY,j+w,j,1):ct(s,DX,DY,['.aa./aWfb/affb/.bb.','aa/ab'][j%2],{a:e,b:e,f,W},1)}})}};
// 8 curly ribbons: a bow comes undone and every loop flies off
const RC=[['#c9487f','#ff8fb8','#ffd3e2'],['#7d57c2','#b79cf2','#e6d9ff'],['#d98a1e','#ffc94d','#fff0b0'],['#3f9a6f','#8fe0ac','#d8f7dd'],['#4f8fd6','#9fd0ff','#e2f3ff']];
HITS.ribbonburst={im:['#fff6fa','#ff5c93','#cdb0ff',W],th:15,pat(g,k,q,n){if(n===1){for(const [w,c] of [[9,'#ff9cc4'],[5,'#ffd3e2']]){g.rect(q.x-w,-8,w*2,72,c);g.rect(-40,q.y-w-4,136,w*2,c)}const x=q.x,y=q.y-15,B=(z,c)=>{for(const s of [-1,1]){const m=g.mask();g.poly(m,[[x,y+2],[x+s*12,y-13-z],[x+s*(27+z),y-15-z],[x+s*(31+z),y-4],[x+s*(26+z),y+7+z],[x+s*12,y+6+z]]);g.fill(m,c)}};B(2,'#ff9cc4');B(-1,'#ffc4d9');return}
  for(let i=0;i<14;i++){const a=i/14*tau;for(let d=13;d<70;d+=.4){const o=sin(d*.42+i)*(1.5+d*.05),X=q.x+cos(a)*d*1.2-sin(a)*o,Y=q.y-5+sin(a)*d+cos(a)*o;g.rect(X,Y,2,2,i%2?W:'#fff3b8')}}},
 f(s,q,u,t,n){const x=q.x,y=n<2?q.y:28,e=1-Math.exp(-(n+1)*.55);for(let k=0;k<13;k++){const a=k/13*tau+.25+hxx(k)*.16,[E,F,L]=RC[k%5],d1=11+e*(26+hxx(k+2)*13),len=e*(17+hxx(k+7)*8),r=1.4+e*2.2,P=[];if(n>6&&(k+n)%(n>8?3:2))continue;for(let v=0;v<=1;v+=.012){const w=v*(len/4.6)*tau+k-n*.35,d=d1-v*len+cos(w)*r,o=sin(w)*r*1.15,X=x+cos(a)*d*1.2-sin(a)*o,Y=y+sin(a)*d*.95+cos(a)*o+n*n*.26*(d1-v*len*.4)/34;if(Y<GR+14)P.push([X,Y,sin(w+.6)])}
   for(let z=1;z>=0;z--)for(const [X,Y,c] of P)if((c>0?1:0)===z){const b=Math.hypot(X-q.x,Y-q.y)<q.r+4;s.back(X,Y,c>.55?L:c>0?F:E);if(!b){s.set(X,Y,c>.55?L:c>0?F:E);s.set(X+1,Y,c>0?F:E)}}}
  if(n<3)ct(s,x-1,GR-1+n*2,BOW,BWC,0);for(let k=0;k<18;k++){const a=k*2.4,d=15+(1-Math.exp(-n*.45))*(16+hxx(k)*24),X=x+cos(a)*d*1.2,Y=y+sin(a)*d+n*n*.2;if(Y<GR+12&&(n<10||(k+n)%2))s.rect(X,Y,(k+n)%2?2:1,(k+n)%2?1:2,RC[k%5][1],1)}}};
// 9 the ground beats like a heart
const ECG=(d,z)=>{const P=[[-9,0],[-6,3],[-4,0],[-2.4,-3],[0,15],[2.4,-5],[4.4,0],[7,4.4],[10,0]];d/=z;for(let i=0;i<8;i++)if(d>=P[i][0]&&d<P[i+1][0])return lerp(P[i][1],P[i+1][1],(d-P[i][0])/(P[i+1][0]-P[i][0]));return 0};
HITS.heartquake={im:['#ffd3e2','#e0457d','#ff8fb8','#fffaf0'],th:15,pat(g,k,q,n){const c=n>1?'#ffc4d9':'#ff9cc4',y0=q.y-8;each(g,(x,y)=>{const l=hwav(x-q.x,y-y0)+n*3;return floor(l/6.5)%2?c:0});let py=null;for(let x=-40;x<96;x++){const y=q.y+15-ECG(abs(x-q.x)-(n>1?33:27),1.15)*1.25;for(let j=py===null?y:min(y,py);j<=max(y,py===null?y:py);j++)g.rect(x-1,j-1,3,3,n>1?'#e0457d':W);py=y}},
 f(s,q,u,t,n){const x=hx(q,n),A=max(0,1-max(0,n-4)*.1),H=X=>{const d=abs(X+.5-x);return ECG(d-(n*6.6+3),1.1)*A+(n>2?ECG(d-((n-3)*6.6+3),.9)*.62*A:0)};
  for(let k=0;k<24;k++){const sd=k%2?1:-1,d=9+(k>>1)*5,X=x+sd*d,w=n-d/6.6+.4;if(w<0||w>7.4)continue;const Y=GR-3-(18+hxx(k)*10)*sin(w/7.4*PI*.94);ct(s,X+sd*w*.8,Y,HB[w>5.6?0:k%3],k%4<2?HP:HL,abs(X-q.x)<q.r+4&&Y<q.y+q.r?1:0)}
  if(n>9)return;let py=null;for(let X=-40;X<96;X++){const y=round(GR+3-H(X)),o=py===null?y:py,a=min(y,o),b=max(y,o),fr0=(v,c)=>abs(X-q.x)<q.r+1&&v<q.y+q.r-1?s.back(X,v,c):s.set(X,v,c);if(n>7&&(X+n)%4>10-n){py=y;continue}for(let v=a;v<=b+1;v++)fr0(v,'#f0457f');fr0(a-1,'#ffc4d9');for(let v=b+2;v<=GR+4;v++)fr0(v,v<b+4?'#ffe3ee':'#ffb3cd');s.back(X,b+2,'#ffd3e2');py=y}}};
// 10 a gymnast's ribbon draws a spiral
HITS.twirl={im:[W,'#ff7fab','#cdb0ff',W],th:16,pat(g,k,q,n){for(let r=0;r<2;r++)for(let a=2.2;a<30;a+=.012){const d=a*3.1,A=a*(n>1?-1:1)+r*PI+n,X=q.x+cos(A)*d*1.15,Y=q.y-5+sin(A)*d;g.rect(X-2,Y-2,5,5,n>1?r?'#fff6fa':'#b48cf5':r?'#ffc4d9':'#ff9cc4')}},
 f(s0,q,u,t,n){const s=over(s0,q),x=hx(q,n),cy=25,hd=min(1,(n+1.4)/5.4),tl=n>5?(n-5)/5:0,N=520,pts=[];for(let i=0;i<=N;i++){const v=i/N;if(v>hd||v<tl)continue;const a=-PI*.6+v*tau*2.2,d=14+v*23,wv=sin(v*40-n*1.1)*.9;pts.push([x+cos(a)*(d+wv)*1.16,cy+sin(a)*(d+wv)*.98,a+v*7-n*.5,v])}
  for(const [X,Y,a,v] of pts){const z=sin(a);if(z>.35)s.back(X,Y,z>.6?W:'#ffe3ee');s.rect(X-1,Y-1,3,3,z>.25?'#ffb3cd':z>-.5?'#ff8fb8':'#f0568a',1)}for(const [X,Y] of pts){s.rect(X-2,Y-1,5,3,'#c9487f',1);s.rect(X-1,Y-2,3,5,'#c9487f',1)}
  if(pts.length&&n<9){const [X,Y]=pts[pts.length-1],a=hd*tau*2.2-PI*.6;for(let d=0;d<9;d++)s.rect(X-sin(a)*d*1.1,Y+cos(a)*d,2,2,d<3?'#d98a1e':'#ffd873',1);star4(s,X,Y,'#ffd257',2)}
  for(let k=0;k<12;k++){const a=k*2.4+n*.12,d=24+hxx(k)*12,w=(n+k*1.7)%6;if(n>1&&n<13&&w<3)star4(s,x+cos(a)*d*1.2,cy+sin(a)*d,k%2?'#ffd257':'#ff8fb8',w<1.5?2:1,1)}}};
// 11 three fireworks open as hearts. HO: points at even distances on the outline of a heart
const HO=(()=>{const P=[],L=[0];for(let a=0;a<=tau+.001;a+=.01)P.push([1.12*sin(a)**3,-(.84*cos(a)-.33*cos(2*a)-.13*cos(3*a)-.05*cos(4*a))]);for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return n=>Array.from({length:n},(_,k)=>{const d=k/n*L[L.length-1];let i=0;while(L[i]<d)i++;return P[i]})})(),HO3=[[1,26],[.68,17],[.36,8]].map(([z,n])=>HO(n).map(([a,b])=>[a*z,b*z]));
HITS.heartworks={im:['#cdb0ff','#fff3b8','#a07fe6','#ffd3e2'],th:16,pat(g,k,q,n){const H=[[q.x-24,14,12+n*3,'#ff8fb8','#ffc4d9'],[q.x+23,10,10+n*3,'#ffd257','#fff3b8']],y0=q.y-6;each(g,(x,y)=>{for(const [X,Y,r,c,d] of H){const D=Math.hypot(x-X,y-Y);if(D>r+12)continue;const a=((Math.atan2(y-Y,x-X)/tau+1)*360|0)%360,l=D/HT[a],z=D/HS[a];if(l<r)return l>r-3.6?c:l<r*.5?d:0;if(z>r+1.6&&z<r+8&&(a/12.86|0)%2)return d}const D=Math.hypot(x-q.x,y-y0);if(D<20)return 0;const a=((Math.atan2(y-y0,x-q.x)/tau+1)*360|0)%360,z=D/HS[a]-27-n*2;return z>0&&(a/11.25|0)%2&&(z/7|0)%2===0?n>1?'#b48cf5':'#dccbff':0})},
 f(s0,q,u,t,n){const s=over(s0,q),x=hx(q,n);[[-26,17,.6,['#ff4f8b','#ff8fb8','#ffc4d9'],10.6,0],[17,13,1.6,['#ffab2e','#ffd257','#fff0a8'],10,1],[-3,4,2.8,['#9a6ff0','#c3a4fa','#e6d9ff'],9.2,1]].forEach(([a,Y,l,C,R,b],k)=>{const w=n-l,X=round(x+a);if(w<0){const v=(n+1)/(l+1);for(let d=0;d<9;d++)s.rect(X+sin(d*.8+n)*.6,lerp(GR,Y,v)+d*1.6,d<3?2:1,2,d<2?W:C[d<5?1:0],1);return}
  if(w<1)return void star4(s,X,Y,C[1],5,1);const r=R*(1-Math.exp(-w*.95))*1.04,fall=max(0,w-4.6)**2*.3;
  HO3.forEach((P,c)=>P.forEach(([dx,dy],j)=>{if(w>4.6&&hxx(j+c*31+k*9)<(w-4.4)*.2)return;const e=w>6?1:2,px=round(X+dx*r-e/2),py=round(Y+1+dy*r-e/2+fall*(1+hxx(j)*.6)),z=w>3.4&&(j+n)%4===0;s.rect(px,py,e,e,z?W:C[c],b);if(!c&&w<3)s.back(px-round(dx*1.4),py-round(dy*1.4),C[1])}));
  if(w>=1&&w<6)for(let j=0;j<10;j++){const A=j/10*tau+k,d=r*1.3+w*1.2;star4(s,X+cos(A)*d,Y+sin(A)*d*.9+fall,j%2?C[1]:'#ffd257',(j+n)%3===0?2:1,1)}})}};
// 12 a photo of the moment: an iris closes, a flash, and the picture drops into place around Berry
HITS.polaroid={im:[W,'#ff5c93',W,'#ffb3cd'],th:17,pat(g,k,q,n){const x0=q.x,y0=q.y-6;if(n===1){const C=['#ff9cc4','#ffb3cd','#ff86b4','#ffc4d9','#ff94be','#ffa9c8'],cs=C.map((_,i)=>cos(i/6*tau+.3)),sn=C.map((_,i)=>sin(i/6*tau+.3));each(g,(x,y)=>{const X=x-x0,Y=(y-y0)*1.05;let b=-99,h=0;for(let i=0;i<6;i++){const d=X*cs[i]+Y*sn[i];if(d>b){b=d;h=i}}if(b<23)return 0;const e=-X*sn[h]+Y*cs[h];return b<24.6?'#e8608f':abs(e+b*.42-6)<1?'#ff7fab':e+b*.42>6?C[(h+1)%6]:C[h]})}
  else{beam(g,'#fff0f5',x0,y0,14,.11,16,.1);beam(g,'#ffe3ee',x0,y0,7,.05,20,.35)}},
 f(s0,q,u,t,n){const s=over(s0,q),dy=[-40,-9,2.4,-1,0,0,0,2,10,24,44,70][min(11,n)],a=[.3,.2,-.13,.05,-.11,-.02,-.08,-.08,-.14,-.22,-.3,-.4][min(11,n)],x0=hx(q,n)-4,y0=25+dy,c=cos(a),d=sin(a),HR0=[[-14,-11,2],[15,-14,1],[-18,3,1],[17,2,2],[4,-17,1],[-5,8,1]];if(y0>90)return;
  if(n>1&&n<8)for(let k=0;k<10;k++){const w=(n+k*1.3)%5;if(w<2.4)star4(s,x0+(k%2?1:-1)*(30+hxx(k)*5),y0-24+k*5.4,k%3?'#ffd257':'#ff8fb8',w<1.2?2:1,1)}
  for(const paper of s===s0?[0]:[1,0])(paper?s:s0).all((x,y)=>{const X=x+.5-x0,Y=y+.5-y0;if(abs(X)>44||abs(Y)>44)return 0;const U=X*c+Y*d,V=-X*d+Y*c;
   if(V<-24.6&&V>-31&&abs(U-2)<8)return abs(U-2)>7?'#7fd6a4':floor((U+40)/2.4)%2?'#c2f0d0':'#a4e3b6';
   if(abs(U)>27||V<-28||V>30)return 0;if(abs(U)>26||V<-27||V>29)return '#e58fb0';const w=max(abs(U)-22.6,-V-23.4,V-15.4);
   if(w>=1)return V>27.6||U>24.8?'#f7dfe9':V>17.4&&V<27?(abs(U)<6&&hlev(U/3.4,(V-21.4)/3.4)<1?'#ff5c93':(abs(V-22-sin(U*1.1)*1.4)<.75&&(abs(abs(U)-14)<6.5))?'#c99ae8':W):W;if(w>=0)return '#f0b9cf';if(paper)return 0;
   for(const [i,j,r] of HR0){const l=hlev((U-i)/(r*2.1),(V-j)/(r*2.1));if(l<1)return '#ffe9f2'}
   const g0=(V+24)/40;return (((U+60)*.7+V*.7)%11+11)%11<.9?'#fff3f8':g0<.3?'#d9c9ff':g0<.42?((x+y)&1?'#d9c9ff':'#ecd0fa'):g0<.62?'#ecd0fa':g0<.72?((x+y)&1?'#ecd0fa':'#ffc9de'):'#ffc9de'})}};
// 13 a golden mirror full of light opens behind Berry
HITS.magicmirror={im:['#e6d9ff','#8a5fe0','#ffe08a','#d6457f'],th:16,pat(g,k,q,n){each(g,(x,y)=>{const X=(x-q.x)/19,Y=(y-q.y+7)/25,r=Math.hypot(X,Y),a=Math.atan2(Y,X);if(n===1)return r<1?0:r<1.16?'#ffc94d':r<1.26?'#fff3c8':floor((a+r*1.1)/tau*18+90)%2?'#cdb0ff':0;const z=floor((a/tau*5-Math.log(r+.01)*1.3)*2+100)%2;return r<.8?0:z?'#ffc13d':0})},
 f(s0,q,u,t,n){const s=over(s0,q),o=[.12,.62,1.1,.96,1.02,1,.98,.8,.42,.12,0][min(10,n)],x0=hx(q,n)-1,y0=26,rx=18.4*o,ry=20.4*(n<1?.8:1);if(o<=0){if(n<14)star4(s,x0,y0,'#ffd257',14-n,1);return}
  for(let k=0;k<22;k++){const p=(n+k*2.1)%8,a=k*2.4,d=20+p*4.4,X=x0+cos(a)*d*.95*min(1,o+.2),Y=y0+sin(a)*d*.95-p*.4,c=['#ffd257','#ff8fb8','#b48cff'][k%3];if(Y<GR+12)(k%4===0?hrt(s,X,Y,c,p<4?1:0,1):star4(s,X,Y,c,p<3?2:1,1))}
  for(const frame of s===s0?[0]:[1,0])(frame?s:s0).all((x,y)=>{const X=x+.5-x0,Y=y+.5-y0;if(o>.5){ // a crown with a heart on top, two little feet below
     const Z=Y+ry+4;if(abs(X)<9&&Z<8&&Z>-7){const l=hlev(X/4.6,Z/4.6);if(l<1)return l>.74?'#c9386f':X<-1&&Z<-1?'#ffd3e2':'#ff6fa0';if(l<1.34)return '#c98a2b'}
     for(const k of [-1,1]){const A=X-k*8.6,B=Y+ry+1.4,r2=Math.hypot(A,B);if(r2<3.3)return r2>2.3?'#c98a2b':r2<1.1?'#e0982a':'#ffe08a';const C2=X-k*11.5,D=Y-ry-2.4,r3=Math.hypot(C2,D);if(r3<3.4)return r3>2.4?'#c98a2b':'#ffd257'}}
   const r=Math.hypot(X/rx,Y/ry);if(r<1){if(frame)return 0;const a=Math.atan2(Y/ry,X/rx),p=(a/tau*3-Math.log(r+.06)*1.15+n*.17+20)%1,z=(1-r)*rx;if(z<1.2)return '#fffdf5';if(X+Y<-rx*.5&&(X-Y+60)%13<2&&r>.55&&r<.86)return W;return p<.24?W:p<.5?'#ffd9ea':p<.74?'#e3d3ff':'#cfe8ff'}
   const E=Math.max((r-1)*min(rx,ry),0);if(E<1.1)return '#c98a2b';if(E<4){const a=Math.atan2(Y/ry,X/rx),g0=floor((a/tau+1)*24)%4;return g0===0&&E>1.8&&E<3.4?(floor((a/tau+1)*6)%2?'#ff8fb8':'#a5d8ff'):E<2?'#ffe9a0':X*.6+Y<-6?'#fff3b8':X*.4+Y>12?'#e8a93a':'#ffd257'}if(E<5.2+(floor((Math.atan2(Y/ry,X/rx)/tau+1)*32)%2))return '#c98a2b';
   if(!frame&&(o>.9||n<3)){const a=Math.atan2(Y,X),b=floor((a/tau+1)*15+n*.35)%2,d=Math.hypot(X,Y*.9);if(b&&d<56+(n%2)*3)return d<38||(x+y)&1?'#fff6d6':0}return 0})}};
// 14 five arrows with hearts for tips, each one hits. An arrow leans by k pixels a row, x, y is the end of its tip
const AR='aa.....aa/aWa...afb/afWa.affb/affWgffsb/.affgofb./aaafgobbb/aWaagobfb/affagobfb/.affgofb./..afgob../...ago.../....go.../....go.../....go.../....go.../....go.../....go.../....go.../....go.../.eee.eee./eWWrerrre/eWrrrrrqe/errrrrqqe/.errrrqe./..errqe../...eqe.../....e....'.split('/'),ARC={a:'#a884ee',b:'#7d57c2',f:'#e0d2ff',s:'#cdb0ff',W,g:'#ffd873',o:'#d98a1e',e:'#d6336f',r:'#ff5c93',q:'#f0457f'},arrow=(s,x,y,k,b)=>{x=round(x);y=round(y);AR.forEach((z,j)=>{const o=j>18?0:round((19-j)*k);[...z].forEach((c,i)=>{if(c!=='.')b?s.back(x-4+i+o,y-26+j,ARC[c]):s.set(x-4+i+o,y-26+j,ARC[c])})})};
HITS.cupidarrows={im:['#ffe3ee','#f0245e','#ff5c93','#fff3b8'],th:16,pat(g,k,q,n){const x0=q.x,y0=q.y-8;if(n===1){each(g,(x,y)=>{const l=hwav(x-x0,y-y0);return l<48?(floor(l/8)%2?W:'#ff9cc4'):0});return}for(let i=0;i<7;i++){const X=x0-52+i*19,Y=GR-8+(i*37%5)*4;for(let d=0;d<90;d++){const w=2.4*(1-d/90)+.4;for(let o=-w;o<=w;o+=.5)g.set(X+d*.52+o,Y-d*.95,i%2?'#ff9cc4':'#ffd3e2')}g.fill(hp(g,X-1,Y+1,6),i%2?'#ffd3e2':'#fff3b8')}},
 f(s,q,u,t,n){const x=hx(q,n);[[19,.6,6,.34],[-20,1.5,8,-.34],[29,2.4,3,.34],[-32,3.3,4,-.34],[-10,4.2,11,-.34]].forEach(([a,l,gy,k],j)=>{const w=n-l,X=x+a,Y=GR+gy,C=j%2?['#ff9cc4','#ffc4d9']:['#ff5c93','#ff9cc4'],far=(A,B)=>Math.hypot(A-q.x,B-q.y)<q.r+4;if(w<0){if(w>-1.9){const d=-w*22;arrow(s,X+d*k,Y-d,k,1);for(let i=0;i<12;i++)for(const o of [-2,2])s.rect(X+(d+27+i)*k+o,Y-d-27-i,1,1,i<6?'#b79cf2':'#e0d2ff',1)}return}
   if(w<6)for(let i=0;i<9;i++){const b=-PI*(.02+.96*i/8),v=3+hxx(i+j*9)*2,m=w+.6,px=X+cos(b)*(5+v*m*1.15),py=Y-4+sin(b)*(4+v*m*1.2)+m*m*.36;if(w<4.6||(i+n)%2)ct(s,px,py,HB[w>3.4?0:i%3===0?1:0],i%2?HP:HL,far(px,py)?1:0)}
   if(w<4.4)arrow(s,X+(w<1.6?(n&1?1:0):0),Y,k,0);
   if(w<3.4){const R=6+w*4.6;for(let b=0;b<tau;b+=.035)s.rect(X+1.06*R*sin(b)**3,Y-4-R*(.84*cos(b)-.33*cos(2*b)-.13*cos(3*b)-.05*cos(4*b)),w<1.6?2:1,w<1.6?2:1,C[w<1.6?0:1],1)}
   if(w<5)for(let b=0;b<tau;b+=.05){const R=5+w*3.6;s.back(X+cos(b)*R,Y+1+sin(b)*R*.26,C[1])}})}};
// 15 a unicorn gallops over a rainbow. p is where it is in its stride
const RB=['#ff9cc4','#ffc39a','#ffe58a','#a5e8c4','#a5d8ff','#cbb0ff'],MN=[['#d9588f','#ff9cc4','#ffd3e2'],['#8f6fd6','#cdb0ff','#efe4ff'],['#5a9be0','#a5d8ff','#e2f3ff'],['#d9962e','#ffe08a','#fff6d0'],['#4fae7a','#a4e3b6','#e0f8e6']];
const uni=(g,x,y,p,z=.9)=>{const E='#b583cf',F='#fffbfe',S='#efdcf6',T=.08*sin(p+.5),c0=cos(T)*z,s0=sin(T)*z,P=(a,b)=>[x+a*c0-b*s0,y+a*s0+b*c0],Q=L=>g.poly(g.mask(),L.map(([a,b])=>P(a,b))),D=(m,a,b,r,q=r)=>{const [X,Y]=P(a,b);return g.disc(m,X,Y,r*z,q*z)},w=(k,o)=>sin(p-k*1.5+o)*k*2.1,
  hair=(L,C)=>strand(g,L.map(([a,b,r])=>[...P(a,b),r*z]),C[0],C[1],1),
  leg=(m,hv,rx,ry,q0,hind)=>{const a1=(hind?-.95:.95)*sin(q0)+(hind?-.1:.12),a2=a1-(hind?.35+.95*max(0,-cos(q0)):.1+1.25*max(0,cos(q0))),kx=rx+sin(a1)*7.4,ky=ry+cos(a1)*7.4,fx=kx+sin(a2)*7.4,fy=ky+cos(a2)*7.4;for(let t=0;t<=1;t+=.1){D(m,lerp(rx,kx,t),lerp(ry,ky,t),lerp(3.6,2.5,t));D(m,lerp(kx,fx,t),lerp(ky,fy,t),lerp(2.4,2.1,t))}hv.push([fx+sin(a2)*.9,fy+cos(a2)*.9])},
  hoof=L=>{for(const [a,b] of L)g.lay(D(g.mask(),a,b,2.9,2.4),'#d98a1e','#ffd257',1)};
 // tail, far legs
 for(let k=4;k>=0;k--){const o=k*.55;hair([[-13.5,-3+k*.5,2.2],[-20.5,-7.5+k*2.4+w(.7,o),3],[-28.5,-6+k*3.5+w(1.4,o),2.7],[-36.5,-2+k*3.8+w(2,o),1.4],[-41.5,-3+k*4.1+w(2.6,o),.6]],MN[k])}
 let m=g.mask(),hv=[];leg(m,hv,7,3.6,p+.75,0);leg(m,hv,-7.4,3.4,p+.55,1);g.lay(m,'#a873c4',S,1);hoof(hv);
 // near legs, body, neck and head are one shape
 m=g.mask();hv=[];leg(m,hv,10,3.4,p,0);leg(m,hv,-9.4,3.2,p,1);D(m,0,-.4,12,6.8);D(m,8.6,-1,6.6);D(m,-8.4,-.8,7);g.poly(m,[[2,-5],[15,0],[24,-9],[15,-15.5]].map(([a,b])=>P(a,b)));D(m,20.4,-13.4,7.2,6.2);D(m,26.6,-10.4,4.3,3.6);g.lay(m,E,F,1.1);hoof(hv);
 g.fill(D(g.mask(),-1.6,4.4,7.6,1.5),S);g.fill(D(g.mask(),-11,3,2.4,2.2),S);g.fill(D(g.mask(),27.6,-9.6,2.6,2.2),'#ffe3ee');
 // ear, horn, mane
 g.lay(Q([[20.8,-18.6],[25.4,-16.6],[33,-29.4]]),'#d9922e','#ffe08a',.9);for(let i=0;i<4;i++){const [X,Y]=P(23.2+i*2.1,-19-i*2.3);g.rect(X,Y,i>1?1:2,1,i%2?'#ffb3cd':W)}
 for(let k=0;k<6;k++){const a=16.6-k*2.5,b=-18.4+k*2.7,o=k*.6+1,C=MN[[0,1,2,3,4,0][k]];hair([[a+1,b,2.2],[a-5,b-2.8+w(.7,o),3],[a-11,b-1+w(1.3,o),2.5],[a-17.6+k*.9,b+1.6+w(1.9,o),.7]],C);const [X,Y]=P(a-4.6,b-3.4+w(.7,o));g.rect(X-1,Y,2,1,C[2])}
 g.lay(Q([[12.6,-16.4],[12.2,-22],[14.2,-27.6],[18.4,-23.4],[20.6,-18.6]]),E,F,1);g.fill(Q([[14.8,-18],[14.6,-23.8],[17.8,-19.4]]),'#ffb3cd');hair([[18.4,-18.8,1.6],[22,-18.6,1.8],[24.6,-16.6+w(.2,0),.7]],MN[0]);
 // face
 const [X,Y]=P(21.6,-14.6),a=round(X),b=round(Y);g.rect(a,b,2,3,K);g.set(a+1,b,W);g.set(a-1,b,K);g.set(a-1,b-1,K);g.rect(a+1,b+4,2,1,'#ff9cc4');g.set(...P(28.6,-10.8),'#d98ab8');g.rect(...P(25.4,-7.6),2,1,'#d98ab8')};
HITS.unicorndash={im:['#cdb0ff','#fffaf0','#ff9cc4',W],th:14,pat(g,k,q,n){each(g,(x,y)=>{const X=x-q.x,Y=y-q.y+5,d=Math.hypot(X,Y);if(d<15)return 0;const z=(Math.atan2(Y,X)/tau+1)*24+(n>1?.5:0),b=floor(z)%24;return n>1?(b%2?RB[(b>>1)%6]:0):b%2?mix(RB[(b>>1)%6],'#ffffff',.25):0});for(let i=0;i<14;i++){const a=i*2.4,d=22+i%4*7;star4(g,q.x+cos(a)*d*1.3,q.y-5+sin(a)*d,'#fffaf0',i%3?2:3)}},
 f(s,q,u,t,n){const ux=-34+n*15,p=n*1.5+.6,x0=hx(q,n),front=-40+(n+1)*46,back0=n<7?-99:-40+(n-6)*24,top=x=>41+((x-28)/68)**2*9;
  if(back0>100)return;const uy=top(ux)-17.4-abs(cos(p*.5+.4))*3;
  if(ux<135){const g=new G(136,72,40,8);uni(g,ux,uy,p);for(let j=0;j<g.c.length;j++){const k=g.c[j];if(!k)continue;const X=j%136-40,Y=(j/136|0)-8;(Math.hypot(X+.5-q.x,Y+.5-q.y)<q.r+3||(abs(X-q.x+1)<q.r+3&&Y<q.y))?s.back(X,Y,k):s.set(X,Y,k)}}
  for(let k=0;k<46;k++){const w=n-(k*.17),X=ux-14-hxx(k)*52-(k%5)*2,Y=top(X)-4-hxx(k+9)*34+max(0,n-3)*1.6,z=(n+k)%4;if(X<back0||X>ux-8)continue;z<1?star4(s,X,Y,[W,'#ffd257','#ff7fb0'][k%3],2,1):z<3?s.rect(X,Y,k%3?1:2,k%3?1:2,['#ffd257','#ff7fb0',W,'#a07fe6'][k%4],1):0}
  s.all((x,y)=>{const jag=((y*7+(y>>1)*5)%13)-6;if(x>front+jag||x<back0+jag)return 0;const e=min(front+jag-x,x-back0-jag);if(e<9&&(x*3+y*5)%7>e*.8)return e<4&&(x+y)%5===0?W:0;
   const v=y-top(x);if(v>=0&&v<15){const b=v/2.5|0;return v%2.5<.9&&b===0?W:RB[b]}
   if(v>=15||y>GR+2){const z=y-48-3*abs(sin((x+n*5)*.11))-2*abs(sin(x*.23+1));return z>0?z>4?W:'#fff3fa':'#ffe3f0'}
   const c=((x+n*3+y*2)%200+200)%200;if(y<30&&((x*73+y*37)%211+211)%211<1)return (n+x&1)?W:'#fff3b8';return skyP(x,y,['#c9b0f8','#dcc0fa','#f3cdf3','#ffd6e6','#ffe9dc'],44)});}};
// 16 one giant heart grows, cracks with light and bursts into waves of hearts over the whole stage
const WV=[W,'#ffe3ee','#ffc4d9','#ffdcea','#e6d9ff','#d9ebff','#dff6e8','#fff3d0','#ffe3ee','#ffd0e2'];
HITS.biglove={im:['#ff5c93',W,'#fff4f8','#ff5c93'],th:15,pat(g,k,q,n){const x0=q.x,y0=q.y-8;each(g,(x,y)=>{const l=hwav(x-x0,y-y0);if(n===1){const a=(Math.atan2(y-y0,x-x0)/tau+1)*20;return l<25?'#ff8fb8':floor(a)%2?'#ff86b0':l<40?'#ff74a5':0}return l<21?'#ffd3e2':l<24?'#ff9cc4':l<34?'#ffe3ee':l<36.5?'#ffb3cd':l<50?'#fff0f6':l<52?'#ffc4d9':0})},
 f(s,q,u,t,n){if(n>16)return;const x0=hx(q,n)-1,y0=24,R=[15,26,23.5,33,40][min(4,n)],ck=[0,.35,.7,1.05,1][min(4,n)],F=30+(n-4)*21,bye=n>6?(n-6)/5:0;
  if(n>3)for(let k=0;k<72;k++){const a=k*2.39996,w=n-3.2,d=16+(1-Math.exp(-w*.42))*(10+hxx(k)*48),X=x0+cos(a)*d*1.15,Y=y0+sin(a)*d*.9+w*w*.2,z=k%4;if(Y>62||(n>9&&(k+n)%3===0))continue;const hid=Math.hypot(X-q.x,Y-q.y)<q.r+5,C=k%3===0?HP:k%3===1?HL:{e:'#9a78e0',f:'#e0d2ff',s:'#cdb8ff',W};if(k%5===4)star4(s,X,Y,'#ffd257',w<3?2:1,hid);else ct(s,X,Y,HB[z===0?2:z===1?0:1],C,hid)}
  if(n>=4&&n<8)for(let k=0;k<13;k++){const a=k/13*tau+.2,d=20+(n-3)*13,X=x0+cos(a)*d*1.05,Y=y0+sin(a)*d*.9,r=k*1.7+n*.5,m=4.6-(n-4)*.8;if(m>1)on(s,X,Y,8,1,g=>g.lay(g.poly(g.mask(),[0,2.2,4.1].map((o,j)=>[cos(r+o)*m*(j?1:1.5),sin(r+o)*m*(j?1:1.5)])),'#c9386f',k%2?'#ff7fab':'#ff5c93',1))}
  if(n<4)for(let k=0;k<16;k++){const w=(n+k*.37)%1.6,a=k/16*tau,d=R*(.95+.12*(k%2))+4+w*5;(k%2?star4:hrt)(s,x0+1.05*cos(a)*d,y0+sin(a)*d*.95,k%2?'#ffd257':'#ff8fb8',1,1)}
  s.all((x,y)=>{if(bye&&hxx(x*7+y*131)<bye)return 0;const X=x+.5-x0,Y=y+.5-y0,v0=hlev(X,Y+1),l=v0<R&&n<4?v0:max(n<4?R:0,hwav(X,Y+1));
   if(n<4){if(l<R){const v=l/R;if(ck){const a=Math.atan2(Y,X),r=Math.hypot(X,Y);for(let i=0;i<7;i++){let d=a-(i/7*tau-2.9+.22*sin(v*8+i*2.3)+(floor(v*7+i)%2)*.07);d=abs(Math.atan2(sin(d),cos(d)))*r;const z=(ck-v*.5)*1.7;if(d<z*.62)return W;if(d<z*1.25)return '#fff0a8'}}
     if(l>R-1.6)return '#c9386f';if(l>R-3.4)return X+Y<0?'#ffa9c8':'#e0447c';const h=hlev(X+R*.1,Y+R*.12);if(X<-R*.3&&Y<-R*.22&&h>R*.58&&h<R*.72&&abs(X+Y+R*.95)<R*.42)return W;return h<R*.7?(X+Y<-R*.35?'#ff94bb':'#ff74a5'):'#ff5c93'}
     const b=floor((l-R)/6.5+n*.5);return l<R+2.2?W:['#fff0f6','#ffe3ee','#ffd9e7','#fff0dc','#ffe0ee'][((b%5)+5)%5]}
   if(l<F){const b=floor((F-l)/6.2);return (F-l)%6.2<1.1?W:WV[b%10]}return ['#fff0f6','#ffe3ee','#ffd9e7','#fff0dc','#ffe0ee'][floor(l/6.5)%5]})}};

// ==== what the sparkle colours do around Berry ====
const near0=(q,x,y,d=3)=>Math.hypot(x-q.x,y-q.y)<q.r+d;
// n things around Berry that take turns: f(x, y, u, j), x spread over the width, y from the ground to the top
const rise=(q,i,t,n,v,w,f)=>{const h=home(q,i);for(let j=0;j<n;j++){const u=fr(t*v+R2(j,0)),k=(j+.5)/n*2-1;f(h.c-3+k*w+sin(t*.1+j*2)*1.6,GR+4-u*52,u,j)}};
const HG={e:'#d98a1e',f:'#ffd257',s:'#f2b93a',W:'#fffbe0'};
look('spark:gold',{fx(s,q,t,i){rise(q,i,t,9,.011,31,(x,y,u,j)=>{if(u>.86)return u<.93?star4(s,x,y,'#ffd257',2,1):0;const n=u<.06||u>.78?0:j%3===0?2:1;ct(s,x,y,HB[n],HG,1);if((t+j*5)%14<2)s.back(x+3,y-3,W)})},crest:'#ffc94d'});
const MT=['..k.k..../.kMkMk.k./kMlMMMkMk/kMMlMMMMk/.kMMllMMk/kkMMMMlMk/.k.kMMMlk/....kkkkk/.......kk','.....k...../....kMk..../...kMlMk.../.kkkMlMkkk./kMMMkMkMMMk/kMlMMkMMlMk/.kMMMkMMMk./..kkkkkkk../.....k...../.....k.....'],MTC={k:'#1f9a7c',M:'#9fe8d0',l:'#e2fbf3'};
look('spark:mint',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<10;j++){const u=fr(t*.0085+R2(j,0)),k=(j+.5)/10*2-1,x=h.c-3+k*32+sin(u*8+j)*4,y=-6+u*(GR+10);if(u>.95)continue;j%3===2?ct(s,x,y,MT[1],MTC,1):ct(s,x,y,tn(MT[0],floor(u*7+j)&3),MTC,1);if((t+j*7)%20<3)s.back(x-4,y-4,W)}},crest:'#5fd6b4'});
const LL=['.aa.aa./affaffs/aflflfs/.asyss./aflflfs/affsffs/.ss.ss.','..aa.../.alfa../.affaaa/aasyffa/affylfa/aflaaa./.aa....','.a.a./aflfa/.lyl./aflfa/.a.a.'],LLC={a:'#9a78e0',f:'#cdb0ff',l:'#f1e8ff',s:'#b08cf0',y:'#ffd257'};
look('spark:lilac',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<15;j++){const u=fr(t*.0075+R2(j,0)),k=(j+.5)/15*2-1,x=h.c-3+k*33+sin(u*7+j*2)*4,y=-5+u*(GR+11),n=j%3===1?2:(t*.12+j|0)%2;if(u<.95)ct(s,x,y,LL[n],LLC,1)}},crest:'#b48cff'});
const CL=['.....aaaa....../...aaWWWWaa..../..aWWWWWWWWaa../.aWWWlWWWWWWWb./aWWWWWWWlWWWWWb/aWWllWWWWWWllWb/.bllsslllssllb./..bbbbbbbbbbb..','...aaa...../..aWWWaa.../.aWWWWWWaa./aWWlWWWWWWb/aWWWWWllWWb/.bllssllsb./..bbbbbbb..','..aaa../.aWWWa./aWWWWWb/.bllsb./..bbb..'],CLC={a:'#8fc4f5',b:'#6fa8e8',W,l:'#e2f3ff',s:'#cfe6ff'};
look('spark:sky',{fx(s,q,t,i){[[0,4,0,.16],[40,9,1,.24],[84,2,1,.2],[112,15,2,.3],[22,20,2,.28],[64,33,0,.18],[104,37,1,.25],[8,40,2,.3]].forEach(([x,y,n,v],j)=>ct(s,((x-t*v)%136+136)%136-40,y+sin(t*.07+j)*1.2,CL[n],CLC,1))},crest:'#7cc0fa'});
// a flower bed that grows with every stage
const BL={sprout:['.dd..dd./dGgddgGd/.dGgggd./..ddgd../...dg.../...dg...',{}],daisy:['..p.p../.pwpwp./pwwowwq/.pooop./qwwowwq/.qwqwq./..qgq../...g.../.G.g.G./.gGgGg./..ggg../...g...',{p:'#f5a3c0',q:'#d97fa6',w:W,o:'#f2a63c'}],tulip:['.a.a.a./alaflab/alfffsb/alfffsb/.affsb./..bbb../...g.../...g.../G..g..G/gG.g.Gg/.gGgGg./..ggg../...g...',{a:'#e0608f',b:'#b83a6c',f:'#ff8fb8',l:'#ffd3e2',s:'#f0649a'}],grass:['g..G...g/G.gg..gG/gGgg.ggg/.ggggGg.',{}]};BL.lila=[BL.tulip[0],{a:'#8f6fd6',b:'#7350c0',f:'#cdb0ff',l:'#efe4ff',s:'#b08cf0'}];BL.sun=[BL.tulip[0],{a:'#e8a62e',b:'#c98020',f:'#ffe07a',l:'#fff6d0',s:'#ffcf5c'}];BL.blue=[BL.daisy[0],{p:'#8fc0f0',q:'#5f98de',w:'#e2f3ff',o:'#ffc94d'}];BL.rosy=['..aaaa../.alllfa./alfaafsb/afallfsb/afsaasab/.bsffsb./..bbbb../...g..../.G.g.G../.gGgGg../..ggg.../...g....',{a:'#d6457f',b:'#a82f66',f:'#ff7fab',l:'#ffc4d9',s:'#e8558f'}];
const GC={d:'#2f8f5b',g:'#63c983',G:'#a9eba9'},grow=(s,x,y,k,t,j,sc=1)=>{const [r,p]=BL[k],R=r.split('/'),H=ceil0(R.length*sc),sw=sin(t*.11+j*1.3);x=round(x-R[0].length/2);y=round(y);for(let n=0;n<H;n++){const z=R[n],o=round(sw*(H-1-n)/H*1.3),e=n<H*.6?0:R.length-H;[...R[n<R.length-H||n<5?n:min(R.length-1,n+e)]].forEach((c,i)=>{const K0=p[c]||GC[c];if(c!=='.'&&K0)s.back(x+i+o,y-H+1+n,K0)})}},ceil0=Math.ceil;
look('spark:blooming',{fx(s,q,t,i,g){const h=home(q,i),n=i>=9?i-9:-1,x=h.c-3,hop=j=>{const w=n-j%4*.7;return n>=0&&w>0&&w<6?sin(w/6*PI)*7:0},P={1:[['sprout',-24,4],['sprout',-13,8],['sprout',15,9],['sprout',25,3],['sprout',1,11],['sprout',-35,8],['sprout',36,8]],2:[['daisy',-25,5],['sprout',-17,9],['blue',-34,9],['daisy',22,4],['sprout',13,10],['daisy',31,9],['sprout',2,12],['sprout',-8,12],['blue',40,5]],3:[['tulip',-27,4],['daisy',-19,10],['lila',-36,8],['daisy',-10,13],['grass',-3,12],['daisy',12,13],['sun',20,8],['tulip',28,4],['lila',36,9],['grass',4,8],['blue',-44,11],['daisy',44,12]]}[min(3,g)];
 if(g<4){[...P].sort((a,b)=>b[2]-a[2]).forEach(([k,a,y],j)=>grow(s,x+a,GR+y-hop(j),k,t,j));if(n>1&&n<11)for(let j=0;j<6+g*3;j++)petal(s,x+(hxx(j)-.5)*70+sin(n*.7+j)*3,GR-2-n*(2+hxx(j+3)*2.4),j+n,1);return}
 for(let k=0;k<3;k++){const w=t*.07+k*2.1,X=x+cos(w)*(27+k*3),Y=22+sin(w*1.7+k)*11;ct(s,X,Y,FL[[0,1,2,1][(t+k>>0)%4]],FLC[k],1)}
 const F4=['tulip','daisy','lila','sun','blue','rosy','daisy','tulip','lila','blue'];for(const [y,o,m] of [[15,0,1],[9,4.5,2],[3,1.5,3]])for(let j=-11;j<12;j++){const X=x+j*9+o,d=abs(X-x);if(m===3&&d<11)continue;grow(s,X,GR+y-hop(j+m+20),(j*3+m*4+60)%7===0?'grass':F4[(j+m*4+40)%10],t,j+m*3,m===2&&d<14?.8:1)}
 for(let X=-40;X<96;X++){const e=GR+1+((X*13+80)%5>2?1:0);for(let Y=e;Y<64;Y++)s.back(X,Y,Y===e?'#d8f7d0':(X*5+Y*3+400)%13<2?'#8fd99a':(X+Y*2+200)%9<1?'#c2efbe':'#a8e4aa')}
 if(n>1&&n<12)for(let j=0;j<22;j++)petal(s,x+(hxx(j)-.5)*84+sin(n*.7+j)*3,GR-2-n*(2+hxx(j+3)*3),j+n,1)},crest:'#8fe0ac'});
// soda: fine bubbles rise all around, some catch the light
const FZ=['.aa./aWfa/affa/.aa.','.aaa./aWWfa/aWffa/afffa/.aaa.','..aaa../.aWWfa./aWWfffa/aWffffa/afffffa/.affWa./..aaa..'],FZC={a:'#ff7fa8',f:'#ffd3e2',W};
look('spark:soda',{fx(s,q,t,i){const h=home(q,i);for(let j=0;j<74;j++){const z=hxx(j+3),u=fr(t*(.012+z*.014)+hxx(j)),k=fr(j*.618)*2-1,x=h.c-3+k*36+sin(t*.22+j)*(1+z),y=GR+9-u*62,n=j%9;if(u<.04)continue;n===0?ct(s,x,y,FZ[j%2+1],FZC,1):n<3?ct(s,x,y,FZ[0],FZC,1):n<6?(s.rect(x,y,2,2,n&1?'#ff8fb8':'#ffb3cd',1)):s.back(x,y,n&1?'#ff6f9f':'#ff9cc4');if(n===0&&(t+j)%12<2)star4(s,x-1,y-1,'#ffd257',1,1)}for(let x=-40;x<96;x++){const e=hxx(x+(t>>2)*7);if(e<.2)s.back(x,GR+6+hxx(x)*6,e<.1?'#ff8fb8':'#ffc4d9')}}});
// fairy magic: three loops of sparkles; a cheer casts a spell on the ground
const SPC=[['#ff5fa2','#ff9cc8','#ffd3e6'],['#f0a92e','#ffd257','#fff0b0'],['#9a6ff0','#b99cff','#e3d6ff']];
look('spark:magic',{fx(s,q,t,i){const n=i-9,on1=n>=0&&n<12,sp=on1?.5:0,x0=home(q,i).c-1;
 for(let k=0;k<3;k++){const tl=-.5+k*.5,rx=q.r+13+k*2+(on1?sin(n/12*PI)*5:0),ry=(q.r+13)*.42;for(let j=0;j<46;j++){const a=t*(.2+sp*.1)+k*2.1-j*.075,X=cos(a)*rx,Y=sin(a)*ry,px=q.x+X*cos(tl)-Y*sin(tl),py=q.y+X*sin(tl)+Y*cos(tl),fr0=sin(a)>.05&&!near0(q,px,py,1),c=j<9?SPC[k][2]:j<24?SPC[k][1]:SPC[k][0];if(j===0){star4(s,px,py,SPC[k][1],2,!fr0);continue}const o=(hxx(j+k*50+(t>>1))-.5)*(1+j*.11),b=j<16?2:1;if(j>20&&(j+t)%3===0)continue;fr0?s.rect(px+o,py+o,b,b,c):s.rect(px+o,py+o,b,b,c,1)}}
 for(let j=0;j<9;j++){const p=(t*.3+j*2.3)%6;if(p<2)star4(s,x0+(hxx(j)-.5)*74,2+hxx(j+5)*40,SPC[j%3][1],p<1?2:1,1)}
 if(!on1)return;const g0=min(1,(n+1)/3.4),e=n>8?1-(n-8)/4:1,cy=GR+5,rot=n*.22;
 for(let j=0;j<20;j++){const w=(n*.8+hxx(j)*7)%7,a=hxx(j+4)*tau,X=x0+cos(a)*26*g0,Y=cy+sin(a)*7-w*6;if(w<6)near0(q,X,Y,2)?0:j%3?star4(s,X,Y,SPC[j%3][1],w<3?2:1,1):ct(s,X,Y,HB[w<3?1:0],j%2?HP:HL,1)}
 const el=(R,k,th)=>{for(let a=0;a<tau;a+=.02)s.rect(x0+cos(a)*R,cy+sin(a)*R*.28,th,1,k,1)};
 for(let j=0;j<6;j++){const a=j/6*tau+rot,X=x0+cos(a)*23*g0,Y=cy+sin(a)*23*.28*g0;ct(s,X,Y,j%2?HB[0]:ST[2],j%2?HP:STC[0],1)}
 el(30*g0,'#ff7fb4',2);el(28*g0,W,1);el(17*g0,'#b48cff',2);for(let j=0;j<6;j++){const a=j/6*tau+rot,b=a+tau/3;for(let d=0;d<=1;d+=.02)s.back(x0+lerp(cos(a),cos(b),d)*28*g0,cy+lerp(sin(a),sin(b),d)*28*.28*g0,'#ffc94d')}
 for(let y=-8;y<cy+9;y++)for(let x=-31;x<=31;x++){const v=x/(30*g0);if(abs(v)>1)continue;const b=cy+Math.sqrt(1-v*v)*8*g0;if(y>b)continue;const m=y>cy-Math.sqrt(1-v*v)*8*g0;if(m)s.back(x0+x,y,(x+y)&1?'#fff0f8':'#ffe0f0');else if(((x+90)*3+n*2)%14<(6*e)&&y>cy-n*13&&(e>.6||(x+y)&1))s.back(x0+x,y,y<8+hxx(x)*14?((x+y)&1?'#fff6e6':0):'#fff6e6')}},crest:'#ff86c8'});
// unicorn dust: an aurora in pastel over soft hills, a rainbow that rises with every move, and glitter that never stops
look('spark:unidust',{fx(s,q,t,i,g,r){const h=home(q,i),x0=h.c-2;
 for(let j=0;j<62;j++){const v=.16+hxx(j)*.3,u=fr(t*v/20*(1+hxx(j+8))+hxx(j+20)+r*.12),x=-40+fr(j*.618)*136+sin(t*.06+j)*3,y=-8+u*64,p=(t+j*3)%16;if(j%4===0)star4(s,x,y,['#ffd257','#ff8fc4',W,'#a07fe6'][j/4%4|0],p<4?2:1,1);else s.rect(x,y,p<3?2:1,p<3?2:1,[W,'#ffd257','#ff9cd0','#fff3b8'][j%4],1)}
 if(r>.06){const R=32,m=-PI+min(1,r*1.25)*PI;for(let k=0;k<6;k++)for(let a=-PI;a<m;a+=.012){const d=R-k*1.7;s.rect(x0+cos(a)*d*1.06,GR+4+sin(a)*d*1.12,2,2,RB[k],1)}for(let k=0;k<5;k++)star4(s,x0+cos(m)*(R-3)*1.06+(hxx(k+t)-.5)*9,GR+4+sin(m)*(R-3)*1.12+(hxx(k+t+9)-.5)*9,k%2?W:'#ffd257',2,1)}
 const sw=t*.05+r*2.6,A=3.4+r*4.5,B=[[0,.052,0,['#fff0f8','#ffc9e4','#ffaad8','#f0a6e4']],[11,.043,2.3,['#f2fffa','#c4f7e2','#a0ebd2','#b4dcea']],[21,.06,4.4,['#fbf5ff','#dcc6ff','#c9acfb','#d0b4f6']]].map(([y,f,p,C])=>[Float32Array.from({length:136},(_,x)=>y+sin((x-40)*f+sw+p)*A+sin((x-40)*f*2.3-sw*1.4+p)*A*.42),C]);
 s.all((x,y)=>{const a=39+round(sin(x*.055+1)*3.6),b=47+round(sin(x*.075+3.4)*2.6);if(y>=b)return y===b?W:(x*7+y*5+400)%23<1?'#ffd6ec':(x+y*2+200)%17<1?W:y<b+3?'#fff3fb':'#fbe6f8';if(y>=a)return y===a?'#fdf0ff':y<a+3?'#ecd9fc':(x*5+y*3+400)%19<1?W:'#e0c9f8';
  for(let k=0;k<3;k++){const [Y,C]=B[k],e=Y[x+40]+9-y,L=7.5+hxx((x>>1)+k*9)*5+sin(x*.16+sw*1.7+k)*2;if(e>=0&&e<L){const v=e/L;if(v<.14)return C[0];if(v<.42)return C[1];if(v<.66)return C[2];if((x+y)&1||v<.8)return C[3]}}
  if(((x*73+y*37)%191+191)%191<1)return (t+x>>2)%5?W:'#fff3b8';return skyP(x,y,['#a48ff0','#b69df4','#d0b4f7','#f0cdf2','#ffe0ea'],38)})},crest:'#d6b0ff'});
}

// ---- Berry's fairy tale: her bodies from level 1 to 50, for each flavour. Every step is a new gown, hair or pair of wings.
{const EVO={},BC0=46,along=(c,u,side=0,L=c.r*3,amp=1.6)=>{const d=c.r*.4+u*L*c.len,a=c.wind,w=sin(c.ph*1.1-u*4)*amp*u+side;return[c.x+cos(a)*d-sin(a)*w,c.y+sin(a)*d+cos(a)*w]};
// ---- idea "A fairy tale": a berry bud grows up to be a queen, and her tail is cloth, hair and ribbon. Every step is a new gown.
// Gowns live in the wind. Along it: u from the neck (0) to the hem (1), or p in pixels from the middle of the head. Across it: s in pixels, above 0 is the sunny side.
const princessL=c=>1+(c.len-1)*(c.len>1?.5:.68),princessB=c=>1-(c.len-1)*(c.len>1?.35:.1), // how far cloth stretches, how wide it gets
 princessP=(c,u,s=0,L=28,A=1.6,k=4)=>{const d=c.r*.4+u*L*princessL(c),w=sin(c.ph*1.1-u*k)*A*u+s*princessB(c);return[c.x+c.wd*d-c.wy*w,c.y+c.wy*d+c.wd*w]},
 princessX=(c,L=26,A=1.6,k=4)=>P=>P.map(([p,s])=>princessP(c,(p-c.r*.4)/L,s,L,A,k)), // a list of [p, s] on the sheet, swaying
 princessF=c=>[c.x-c.wd*c.r*.22,c.y-c.wy*c.r*.24+.5], // the middle of the face
 princessCheek=(g,c)=>{const [x,y]=princessF(c);g.rect(round(x+3.4)+2,round(y-2)+3,2,1,c.P.b)}, // the right blush again, so that hair never hides it when she sleeps
 princessT=(x,y,a,z)=>L=>L.map(([u,v])=>[x+(u*cos(a)-v*sin(a))*z,y+(u*sin(a)+v*cos(a))*z]), // turn and scale a list of points
 princessSc=(v,n)=>{const t=((v*n+99.5)%1)*2-1;return Math.sqrt(max(0,1-t*t))}, // scallops along a hem
 princessPoly=(g,P,e,f,rim=1)=>g.lay(g.poly(g.mask(),P),e,f,rim),princessFill=(g,P,f)=>g.fill(g.poly(g.mask(),P),f);
// cloth, painted pixel by pixel: inn(u,s) says where it is, col(u,s,d) which tone it has; d is how far a pixel lies from the edge, M the widest it can be
const princessCloth=(g,c,o,inn,col)=>{const {L=28,A=1.6,k=4,e,u0=-.12,u1=1.3,M=23}=o,n=BW*BW,m=g.mask(),U=new Float32Array(n),S=new Float32Array(n),q=1/(L*princessL(c)),z=1/princessB(c),t=c.ph*1.1;let X0=BW,X1=-1,Y0=BW,Y1=-1;
 for(let y=0;y<BW;y++)for(let x=0;x<BW;x++){const dx=x+.5-c.x,dy=y+.5-c.y,u=(dx*c.wd+dy*c.wy-c.r*.4)*q;if(u<u0||u>u1)continue;const s0=dy*c.wd-dx*c.wy;if(s0>M||s0<-M)continue;const s=(s0-sin(t-u*k)*A*(u>0?u:0))*z;if(inn(u,s)){const i=y*BW+x;m[i]=1;U[i]=u;S[i]=s;if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y}}
 m.b=[X0,Y0,X1,Y1];const d=g.dist(m);for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*BW+x;if(m[i])g.c[i]=d[i]<=1.1?e:col(U[i],S[i],d[i],x,y)}};
// hair, braids and ribbon: every lock is a curve of [x, y, half width], and the light runs along it. C = e edge, d line between two locks, s shade, h hair, l light, L glint.
// A lock may bring its own tones as col(t pixels along, q across from -1 to 1, above 0 is lit) and its own width as wf(t, side)
const princessHair=(g,L,C)=>{const n=BW*BW,id=new Uint8Array(n),Q=new Float32Array(n),T=new Float32Array(n),U=new Float32Array(n),m=g.mask();let X0=BW-2,X1=1,Y0=BW-2,Y1=1;
 L.forEach((P,k)=>{const V=curve(P,10),N=V.length;let t=0;for(let i=0;i<N-1;i++){const a=V[i],b=V[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.01)continue;const nx=dy/l,ny=-dx/l,sg=nx*-.45+ny*-.9>=0?1:-1;
  for(let f=0;f<1;f+=.5/l){const x=a[0]+dx*f,y=a[1]+dy*f,w=max(.55,a[2]+(b[2]-a[2])*f),z=t+l*f;for(let j=-w;j<=w;j+=.4){const v=P.wf?P.wf(z,j<0?-sg:sg):1,X=floor(x+nx*j*v),Y=floor(y+ny*j*v);if(X<1||Y<1||X>BW-2||Y>BW-2)continue;const q=Y*BW+X;m[q]=1;id[q]=k+1;Q[q]=j/w*sg;T[q]=z;U[q]=(i+f)/N;if(X<X0)X0=X;if(X>X1)X1=X;if(Y<Y0)Y0=Y;if(Y>Y1)Y1=Y}}t+=l}});
 // close small holes, drop single pixels that stick out
 for(let z=0;z<2;z++)for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const q=y*BW+x,o=m[q-1]+m[q+1]+m[q-BW]+m[q+BW];if(m[q]){if(o<2)m[q]=0}else if(o>2){const i=m[q-1]?q-1:q+1;m[q]=1;id[q]=id[i];Q[q]=-.6;T[q]=T[i];U[q]=U[i]}}
 m.b=[X0,Y0,X1,Y1];const d=g.dist(m);for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const q=y*BW+x;if(!m[q])continue;const k=id[q],e=Q[q],P=L[k-1],u=U[q],under=i=>id[i]&&(id[i]<k||(id[i]===k&&T[i]<T[q]-5));
  g.c[q]=d[q]<=1.1?C.e:under(q-1)||under(q+1)||under(q-BW)||under(q+BW)?C.d:P.col?P.col(T[q],e):e<-.5?C.s:e>.12&&e<.72?e>.3&&((u>.2&&u<.34)||(u>.52&&u<.6))?C.L:C.l:C.h}};
// turns a lock into a braid: drops that lie over each other left and right
const princessPlait=(P,C,per=7,k=.7,W=4)=>{P.wf=(t,z)=>.88+.24*abs(sin((t+(z>0?0:per/2))*PI/per));P.col=(t,q)=>{const v=((q>0?t:t+per/2)-abs(q)*k*W+60)%per;return v<1.1?C.e:v<2.1?C.s:v>per-1.4?C.h:q>0?C.L:C.l};return P};
// a wing that grows from her back: a its angle to the wind, L long, W wide, m where it is widest, b how far the tip bends; col(t along 0 to 1, q across -1 to 1, d from the edge).
// o: s how far beside the back it starts, d behind the middle, p how full, t0 where it comes out from behind her, w(t, side) feathers, v veins in vk. Gives back where (t, q) lies
const princessWing=(g,c,a,L,W,m,b,e,col,{d:back=2,s:side=0,p=.8,t0=.02,w:fe,v,vk}={})=>{const x0=c.x+c.wd*back-c.wy*side,y0=c.y+c.wy*back+c.wd*side,A=c.wind+a,cA=cos(A),sA=sin(A),k=a<0?-1:1,n=BW*BW,M=g.mask(),T=new Float32Array(n),Q=new Float32Array(n),wd=t=>W*Math.pow(sin(PI*Math.pow(t,m)),p);let X0=BW,X1=0,Y0=BW,Y1=0;
 for(let y=max(0,floor(y0-L));y<min(BW,y0+L);y++)for(let x=max(0,floor(x0-L));x<min(BW,x0+L);x++){const dx=x+.5-x0,dy=y+.5-y0,D=Math.hypot(dx,dy),t=D/L;if(t>1||t<t0||dx*cA+dy*sA<0)continue;const f=Math.atan2(dy*cA-dx*sA,dx*cA+dy*sA)-b*k*t*t,q=sin(f)*D/(wd(t)*(fe?fe(t,f*k):1))*k;if(q<=1&&q>=-1){const i=y*BW+x;M[i]=1;T[i]=t;Q[i]=q;if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y}}
 M.b=[X0,Y0,X1,Y1];const d=g.dist(M);for(let y=Y0;y<=Y1;y++)for(let i=y*BW+X0,E=y*BW+X1;i<=E;i++)if(M[i])g.c[i]=d[i]<=1.1?e:col(T[i],Q[i],d[i]);
 const P=(t,q)=>{const f=A+b*k*t*t,w=wd(t);return[x0+cos(f)*t*L-sin(f)*q*w*k,y0+sin(f)*t*L+cos(f)*q*w*k]};if(v)for(const [q0,t0,t1,q1=q0] of v)for(let t=t0;t<t1;t+=.6/L){const [x,y]=P(t,lerp(q0,q1,(t-t0)/(t1-t0)));g.set(x,y,vk)}return P};
// little things: a leaf from (x,y) towards a (C = edge, fill, light; m where it is widest), a rose in three sizes, a strawberry charm, glitter that comes and goes
const princessLeafP=(x,y,a,L,H,m=1)=>{const P=[];for(const s of [-1,1])for(let i=0;i<=7;i++){const t=s<0?i/7:1-i/7,b=H*sin(PI*Math.pow(t,m));P.push([x+cos(a)*L*t-sin(a)*b*s,y+sin(a)*L*t+cos(a)*b*s])}return P},
 princessLeaf=(g,x,y,a,L,H,C=['#2f8f5b','#63c983','#a9eba9'],m=1)=>{princessPoly(g,princessLeafP(x,y,a,L,H,m),C[0],C[1]);if(C[2])for(let d=L*.12;d<L*.75;d+=.7)g.set(x+cos(a)*d,y+sin(a)*d,C[2])},
 princessRS=['.ddd./dlkkd/dkdld/dkkdd/.ddd.','..ddd../.dllkd./dlkddkd/dkdlkdd/dkkddkd/.dkkkd./..ddd..','..dddd../.dllkkd./dllkddkd/dlkdlkkd/dkkddlkd/dkkkkkdd/.ddkkdd./..dddd..'],
 princessRose=(g,x,y,n=1,[d,k,l]=['#c9386f','#ff86ae','#ffd0e0'])=>rowsG(g,round(x-[2.5,3.5,4][n]),round(y-[2.5,3.5,4][n]),princessRS[n],{d,k,l}),
 princessCharm=(g,x,y)=>rowsG(g,round(x)-3,round(y)-3,'..GDG../GgGgG../RPrrR../RryrR../.RrR.../..R....',{D:'#2f8f5b',G:'#3f9f68',g:'#8adf9c',R:'#b81f4a',P:'#ff9aa8',r:'#f4476b',y:'#ffe9a0'}),
 princessGlit=(g,c,x,y,i,k='#ffffff')=>{const t=(c.ph*.8+i*2.3)%7;if(t<2.6)star4(g,x,y,k,1);else if(t<4.4)g.set(x,y,k)};
// 5: a baby bud, swaddled in petals. Only the face peeks out of the leaf bonnet
const princessBUD={e:'#d9588a',p:'#ffb3cd',q:'#ffd6e3',s:'#f792b6',f:'#fff1ee',h:'#ffdde2',D:'#2f8f5b',G:'#5cc488',g:'#8adf9c',L:'#ccf7c2',v:'#8a68d4',b:'#b796f2',w:'#d3bcff',W:'#f6efff'};
EVO.p5={name:'Swaddled bud',lv:5,r:7.4,patch:false,pal:{r:'#d9588a',o:'#ffb3cd',l:'#ffd3e1',p:'#fff1ee',b:'#ff9db8',m:'#d0507f'},
 under(g,c){const X=princessX(c,20,1.6),B=princessBUD;
  princessPoly(g,blob(X([[-3,11.4],[4,11.4],[9.4,10],[13.6,7.6],[17,5.6],[20.6,5.2],[25,7.4],[23.8,3],[20,-1.4],[15.4,-5.4],[10,-9],[4,-11.2],[-3,-11.4]])),B.e,B.p);
  princessFill(g,blob(X([[0,9.8],[6,9.4],[11,7.2],[16,4],[20.4,3.2],[23,4.6],[19.6,.8],[14,.8],[8,3],[1,5]])),B.q);
  princessFill(g,blob(X([[0,-9.8],[6,-9],[12,-6],[17,-2],[20,.6],[14,-1.6],[8,-4],[0,-7]])),B.s);
  for(const [L,k] of [[[[17.6,1.4],[12.6,-1],[7,-4.4],[2,-10]],B.e],[[[12.4,5],[9.6,3.4],[6,2.4],[1,2.4]],B.s]])for(const [x,y] of curve(X(L),14))g.set(x,y,k)},
 head(g,c){const [fx,fy]=princessF(c);rowsG(g,round(fx)-12,round(fy)-9,[
  '......eeeeeeeeeeeee.....',
  '....eeqqqqqqqqqqqppee...',
  '...eqqqqqqqqqqqqqppppe..',
  '..eqqqqqqqqqqqqqqqpppse.',
  '..eqqqqhhhhhhhhhhqpppse.',
  '.eqqqhhhhhhhhhhhhhqpppse',
  '.eqqhhffffffffffffhqppse',
  '.eqqhfffffffffffffhqppse',
  '.eqqfffffffffffffffsppse',
  '.eqqfffffffffffffffsppse',
  '.eqqfffffffffffffffsppse',
  '.eqpfffffffffffffffsppse',
  '.eqphffffffffffffhseppse',
  '.eqppshffffffffhhseqppse',
  '.eqpppeeshhhhhsseeqqpse.',
  '..eqpqqqeesssseeqqqppse.',
  '..eqppqqqqeeeeqqqqpppse.',
  '...eqppqqqqqqeeqppppse..',
  '....eqppppqqqpqeppsse...',
  '.....eesppppppppssee....',
  '.......eeeeeeeeeee......'].join('/'),princessBUD)},
 over(g,c){const [fx,fy]=princessF(c);
  for(const [x,y] of [[-11,1],[-10,2],[-10,3],[-9,4],[-8,5],[-7,6],[10,1],[9,2],[9,3],[8,4],[7,5],[6,6]]){g.set(round(fx)+x,round(fy)+y,'#b796f2');g.set(round(fx)+x,round(fy)+y+1,'#8a68d4')}
  rowsG(g,round(fx)-7,round(fy)+5,[
  '..vvv....vvv..',
  '.vWWwv..vWWwv.',
  'vWwwbbvvbbwwwv',
  'vwwbbvWwvbbwwv',
  'vbwwbvwbvbwwbv',
  '.vvvvvbbvvvvv.',
  '..vwbv..vbwv..',
  '..vwv....vwv..',
  '..vv......vv..'].join('/'),princessBUD)},
 hair(g,c){const [fx,fy]=princessF(c);rowsG(g,round(fx)-15,round(fy)-12,[
  '......DDDDDDDDDDDDDDDDD.......',
  '....DDgggggggGDGgggggggDD.....',
  '...DggLLLLLggGDGggLLLLLggD....',
  '..DggLLggggLgGDGgLggggLLggD...',
  '.DggLLggGGGGgDDDDgGGGGggLggD..',
  '.DgLLggGDDDDD....DDDDDGggLgD..',
  '.DgLggGD..............DGgLgD..',
  'DggLgGD................DGgLgD.',
  'DgLggGD................DGgLgD.',
  'DgLgGD..................DGgLgD',
  'DLgGGD..................DGGgLD',
  'DgGDD....................DDGGD',
  '.DD........................DD.'].join('/'),princessBUD)},
 top(g,c){const [fx,fy]=princessF(c);rowsG(g,round(fx)-4,round(fy)-18,[
  '.DD....',
  'DgLD...',
  'DgLgD..',
  '.DLgGD.',
  '.DLgGD.',
  'DgLgGGD',
  'DgLggGD',
  '.DgLgGD',
  '.DgLgGD',
  '..DgGD.',
  '...DD..'].join('/'),princessBUD)}};
// 10: a round strawberry girl with a satin bow and a skirt with two ruffles
const princessBOW={e:'#c9487f',s:'#f2719f',p:'#ff9cc0',l:'#ffd0e0',W:'#fff3f8'},princessBER={E:'#b81f4a',R:'#f4476b',P:'#ff7187',Q:'#ffb6c0',S:'#d92f58',y:'#ffe9a0',f:'#ffeae6',h:'#ffcfd0',D:'#2f8f5b',G:'#5cc488',g:'#8adf9c',L:'#ccf7c2'};
EVO.p10={name:'Little berry',lv:10,r:8.6,patch:false,pal:{r:'#b81f4a',o:'#f4476b',l:'#ff7187',p:'#ffeae6',b:'#ff8fa6',m:'#cf2355'},
 under(g,c){const o={L:20,A:1.4},w=(u,a,b)=>a+(b-a)*Math.pow(max(0,u),.62);
  princessCloth(g,c,{...o,e:'#dc7f9f'},(u,s)=>{const v=s/w(u,6,15);return u>0&&abs(v)<=1&&u<=.9+.17*princessSc(v,2)-.16*v*v},(u,s,d)=>{const v=s/w(u,6,15),t=(v*2+100)%1;return t<.14||t>.94?'#ffc2d2':t<.3||v<-.7?'#ffe4e4':'#fffaf4'});
  princessCloth(g,c,{...o,e:'#b81f4a'},(u,s)=>{const v=s/w(u,6,13);return u>-.1&&abs(v)<=1&&u<=.6+.17*princessSc(v,1.5)-.14*v*v},(u,s,d)=>{const v=s/w(u,6,13),t=(v*1.5+99.5)%1;return t<.13||t>.93?'#d92f58':t<.62&&v>-.5?'#ff7187':'#f4476b'});
  const X=princessX(c,20,1.4);for(const [p,s] of [[12.4,1],[12,-6],[12,8.4],[15.6,-2.6],[15.6,4.6]]){const [x,y]=X([[p,s]])[0];g.rect(x,y,1,2,'#ffe9a0')}
  for(const i of [2,-2,1,-1,0]){const a=c.wind+i*.56;princessLeaf(g,c.x+cos(a)*c.r*.66,c.y+sin(a)*c.r*.66,a+i*.1,c.r*.92,c.r*.36,['#2f8f5b','#6fd08c','#b6efb0'],.85)}},
 head(g,c){rowsG(g,36,36,[
  '......EEEEEEEE......',
  '....EEPPPPRRRREE....',
  '...EPPPPPRRRRRRRE...',
  '..EPQQPPPPRRRRRRSE..',
  '.EPQQPPPRRRRRRRyRSE.',
  '.EPQPPPRRRRRRRRyRRE.',
  'EPPPyPRRhhhhhhRRRRSE',
  'EPPPyRhhffffffhhRRSE',
  'EPPPRhffffffffffhRSE',
  'EPPPRfffffffffffhRSE',
  'EPPRRffffffffffffhSE',
  'EPyRRffffffffffffhSE',
  'EPyRRffffffffffffhSE',
  '.EPRRffffffffffffhE.',
  '.EPRRhfffffffffffhE.',
  '..EPRRhfffffffffhE..',
  '..ERRRRhfffffffhSE..',
  '...ERyRRhhhhhhhSE...',
  '....EyRRRyRRRSEE....',
  '......EEEEEEEE......'].join('/'),princessBER)},
 hair(g,c){rowsG(g,36,34,[
  '.......DDDDDD.......',
  '....DDDgggggLDDD....',
  '..DDgLLggGggLLggDD..',
  '.DgLLggGDGgLggGggGD.',
  'DgLgGDDgLgGDDgLgGDgD',
  'DgGD.DgLgGD.DgLgGDGD',
  '.DD..DgGD....DgGD.DD',
  '......DD......DD....'].join('/'),princessBER)},
 top(g,c){rowsG(g,32,22+(sin(c.ph*.9)>.55?-1:0),[
  '...eeeeee...........eeeeee...',
  '..elllpppe.........epllllse..',
  '.ellWllppsee.....eepllWllpse.',
  '.elWlllpppsseeeeesspplllllpse',
  'elllllpppppssepllesppplllppse',
  'ellllpppppsseepWllpesspppppse',
  'elllppppsssseplllpessssppppse',
  'ellpppssseeeseplppeseeessppse',
  'elppppsssssssepppesssssspppse',
  'eppppppppsssseeeeesssspppppse',
  '.eppppppsssepsepesesspppppse.',
  '.esppppsseeppsepppeesssppsse.',
  '..essssseeppsse.epppeesssse..',
  '...eeeee.eesee...eese.eeee...'
  ].join('/'),princessBOW)}};
// 18: a ballerina. The tutu is a plate of tulle, the ribbons end in two little shoes
const princessCOC={d:'#7d4450',s:'#a2625c',m:'#c4846f',l:'#e2ad90',L:'#f8d8bd',o:'#ffffff',q:'#efb9cc',r:'#ff8fb4',R:'#d9668f',w:'#ffc4d6'};
// tulle: one wide plate round the waist, three skirts on top of each other; p0 its middle, a deep, b wide, n scallops
const princessTutu=(g,c,p0,a,b,n,e,C)=>princessCloth(g,c,{L:28,A:1.2,e,u0:-.5},(u,s)=>{const p=c.r*.4+u*28-p0,t=Math.atan2(s/b,p/a)/PI*n,R=1+.14*(princessSc(t,1)-.7);return(p/a)**2+(s/b)**2<=R*R},(u,s,d)=>{const p=c.r*.4+u*28-p0,t=Math.atan2(s/b,p/a)/PI*n,k=(t+100)%1,z=.14*(princessSc(t,1)-.7),r=Math.hypot(p/a,s/b),R=Math.hypot(p,s),o=r<.05?99:R*((1+z)/r-1);
 if(o<4.2)return k<.09||k>.95?C[1]:s<-b*.45?C[2]:C[3];if(o<5.2)return C[4];if(o<8.6)return k<.12||k>.93?C[1]:s<-b*.45?C[5]:C[0];if(o<9.6)return C[4];return s<0?C[6]:C[5]});
EVO.p18={name:'Ballerina',lv:18,r:9.4,pal:{r:'#d98a9c',o:'#ffd6d6',l:'#ffe8e4',p:'#fff5ee',b:'#ffa6b8',m:'#c9507a'},
 under(g,c){const up=-c.wd*5.4;for(const k of [-1,1]){const P=princessX(c,26,2.4)([[8,k*3],[14,k*9+up],[19.4,k*5.4+up],[k>0?24.8:24.4,k*6.8+up]]).map((p,i)=>[...p,i===3?1:1.3]);strand(g,P,'#d9668f','#ff9cbf');
   const a=P[2],b=P[3],t=Math.atan2(b[1]-a[1],b[0]-a[0])-k*.1,T=princessT(b[0]-cos(t)*1.4,b[1]-sin(t)*1.4,t,10);princessPoly(g,blob(T([[-.02,-.2],[.2,-.34],[.6,-.36],[.98,-.16],[1.04,.04],[.96,.2],[.6,.36],[.2,.34],[-.02,.2]]),4),'#c9507a','#ff9cbf');princessFill(g,blob(T([[.56,-.2],[.86,-.12],[.9,.06],[.6,.06]]),3),'#ffd3e1');princessFill(g,blob(T([[.1,-.12],[.38,-.16],[.44,0],[.38,.16],[.1,.12]]),3),'#b83f6c')}
  princessTutu(g,c,10.4,11,21,6.5,'#dd8fab',['#ffdbe4','#f6b4c8','#ffe9ea','#fffaf5','#ea94b2','#ffc9d8','#ffb0c8'])},
 hair(g,c){rowsG(g,34,34,[
  '.......dddddddddd.......',
  '.....ddmmmmmmmmmmdd.....',
  '....dmmllllmmmmmmmsd....',
  '...dmmllLllmmmmmmmmsd...',
  '..dmmlLllmmmmmdmmmmmsd..',
  '..dmlLlmmmmmmsdmmmmmsd..',
  '.dmmllmmmmmmsd.dmmmmmsd.',
  '.dmllmmmmmsdd...dmmmmsd.',
  '.dmlmmmmsdd......dmmmsd.',
  '.dmmmmsdd.........dmmsd.',
  '.dmmmsd............dmsd.',
  '.dmmsd.............dmsd.',
  '.dmmsd..............dsd.',
  '.dmsd...............dsd.',
  '..dsd................dd.',
  '..ddd...................'].join('/'),princessCOC)},
 top(g,c){rowsG(g,39,21,[
  '....ddddd....',
  '..ddmmmmmdd..',
  '.dmmlLlmmmsd.',
  '.dmlLlmmsmmd.',
  'dmlLlmddsmmsd',
  'dmllmdmmdsmsd',
  'dmlmmdmdmsmsd',
  'dmmmmmsdssmsd',
  'dsmmmsssmmmsd',
  '.dsmmmmmmmsd.',
  '.ddssmmmsssd.',
  '..oqoqoqoqo..',
  '.RooqooqooqR.',
  '.RwwrrrrrrrR.',
  '..RRRRRRRRR..'].join('/'),princessCOC);princessCharm(g,53,34)}};
// 25: long hair in strawberry blonde, a loose braid with roses, a collar of lace
const princessSTR={e:'#b0544f',d:'#dc7d66',s:'#f5a07e',h:'#ffbf96',l:'#ffdab4',L:'#fff4de'};
EVO.p25={name:'Rose maiden',lv:25,r:10,pal:{r:'#d9825f',o:'#ffdccb',l:'#ffeadd',p:'#fff5ee',b:'#ffa0a6',m:'#cf5570'},
 under(g,c){const C=princessSTR,L=28,A=2.2,X=P=>P.map(([p,s,w])=>[...princessP(c,(p-c.r*.4)/L,s,L,A),w]);
  princessHair(g,[[[2,8,4],[9,11.6,4.4],[16,10.4,4.2],[21.4,12.8,3.6],[24.6,15,2.8],[25.4,17.8,2.2],[22.4,19.2,1.9],[20.8,16.8,1.5]],[[2,-7,4],[9,-8,4.6],[16,-6,4.4],[24,-9,3.6],[28,-8.2,2.8],[29.4,-5.4,2.2],[27.6,-2.8,1.8],[26,-4.6,1.4]],[[2,4,5],[10,6.4,5],[18,3.6,4.8],[25,6.6,3.8],[30,10,2.8],[31.4,13.4,2.2],[28,15,1.8],[26.4,12.4,1.4]],[[2,-3,5],[10,-4,5],[18,-1.4,4.8],[26,-2.4,3.8],[30,.4,2.8],[31,4.2,2.2],[28.4,6.2,1.8],[27.6,3.6,1.4]]].map(X),C);
  // the braid swings free of the rest, a small rose where it starts and one where it is tied
  const [a,b]=X([[20.2,-17.6],[24.4,-18.2]]);princessPoly(g,princessLeafP(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0]),5.2,2.8,.7),C.e,C.l);princessHair(g,[princessPlait(X([[0,-12,3.4],[4,-13.6,4],[9,-15.6,4.4],[14,-16.9,4.2],[17.6,-17.4,3.6],[20.2,-17.6,2.7]]),C,6.2,.6,4.2)],C);princessRose(g,a[0],a[1],0);
  for(let i=0;i<7;i++){const a=.42+i*.38;g.lay(g.disc(g.mask(),c.x+cos(a)*c.r*1.04,c.y+sin(a)*c.r*1.04,3.3),'#e39ab2','#fffaf6');g.set(c.x+cos(a)*(c.r+2),c.y+sin(a)*(c.r+2),'#ffb3c8')};
  const [q]=X([[3.4,-16.6]]);princessLeaf(g,q[0],q[1],c.wind+.7,4.6,1.7);princessRose(g,q[0],q[1],0)},
 hair(g,c){rowsG(g,33,33,[
  '.........dddddddd........',
  '......dddhhhhhhhhee......',
  '....ddhhhlllhhhhhhhee....',
  '...dhhhllllhhhhhhhhhse...',
  '..dhhhllLlhhhhhhshhhhse..',
  '..dhhllLlhhhhhhshhhhhhse.',
  '.dhhhlLlhhhhhhsehhhhhhse.',
  '.dhhllLhhhhhhse.ehhhhhhse',
  '.dhhlllhhhhhse...esshhhse',
  '.dhhllhhhhhse......ehhhse',
  '.dhhlhhhhse.........ehhse',
  '.dhhlhhsee...........ehse',
  '.dhhhhse.............ehse',
  '.ehhhse...............ese',
  '.ehhhse...............ese',
  '.ehhhse...............ese',
  '.ehlhse...............ese',
  '.ehlhhse..............ee.',
  '..ehlhse.................',
  '..ehllhse................',
  '...ehlhse................',
  '...eehhse................',
  '.....eee.................'].join('/'),princessSTR);princessCheek(g,c)},
 top(g,c){princessLeaf(g,39,38,-2.7,7,2.2);princessLeaf(g,41,36,-1.2,6,2);princessRose(g,40,37,2)}};
// 31: the first ball. Three puffed tiers with golden trim, a bow at the waist, an updo with ringlets and a small tiara
const princessRAS={e:'#9c2149',s:'#cc3d65',h:'#ee5f82',l:'#ff8fa6',L:'#ffc9d2',y:'#ffe9a0',G:'#b9761f',g:'#ffcf4d',Y:'#fff3b8',o:'#eda436',p:'#ff5c93',P:'#ffd0e0',W:'#ffffff',b:'#a32a5e',B:'#d94a83',c:'#ff78a8',C:'#ffb3cf',D:'#ffe6ef'};
// one puffed tier of a ball gown: from p0 to the hem at p1, w0 to b wide, n swags on the hem; C = shade, cloth, light, trim, lace, bead
const princessTier=(g,c,p0,p1,w0,b,n,cv,e,C,A=1.3)=>{const L=28,at=(u,s)=>{const p=c.r*.4+u*L,z=cl((p-p0)/(p1-p0)),W0=w0+(b-w0)*Math.sqrt(max(0,1-(1-z)*(1-z))),v=s/W0,f=(v*n/2+99+(n%2?.5:0))%1,k=Math.sqrt(max(0,1-(2*f-1)**2));return[p,v,f,p1-cv*v*v+2.8*(k-.7)-p]};
 return princessCloth(g,c,{L,A,e,u0:-.3},(u,s)=>{const [p,v,f,z]=at(u,s);return p>=p0&&abs(v)<=1&&z>=0},(u,s,d)=>{const [p,v,f,z]=at(u,s),w=f<.5?f:1-f;if(z<4.6){if(d<2.1)return w<.12?C[5]:C[4];if(d<3.1)return C[3]}return w<.15-z*.014&&abs(v)<.94?C[0]:v>.36||(f>.3&&f<.62&&z>3&&z<7&&v>-.4)?C[2]:v<-.62?C[0]:C[1]})};
EVO.p31={name:'Princess',lv:31,r:10.2,pal:{r:'#d9748f',o:'#ffd6d2',l:'#ffe8e2',p:'#fff6f0',b:'#ffa0b4',m:'#cf4f78'},
 under(g,c){princessTier(g,c,10,31.6,10,18.6,5,6.4,'#c9487f',['#f07aa6','#ff9cc0','#ffc2d8','#ffcf4d','#fff8ee','#ff5c93']);princessTier(g,c,6,25.6,8,15.6,4,5,'#cf7f9b',['#ffd0d6','#ffeee2','#fffcf6','#ffcf4d','#ffffff','#ff8fb8']);princessTier(g,c,2,18,7,12,3,3.6,'#c9487f',['#e85f93','#ff8ab5','#ffb0cf','#ffcf4d','#fff8ee','#ffd257']);
  const [x,y]=princessP(c,.46,-11,28,1.3);rowsG(g,round(x)-9,round(y)-5,[
  '..bbbb.....bbbb..',
  '.bCCccb...bcCccb.',
  'bCDCcccb.bccCccBb',
  'bCCccccBbBcccccBb',
  'bCccBBBbCbBBBccBb',
  'bcccccBbcbBcccBBb',
  '.bccccBbbbBcccBb.',
  '..bbbbcb.bcbbbb..',
  '...bccBb.bBccb...',
  '..bccBb...bBccb..',
  '..bbbb.....bbbb..'].join('/'),princessRAS)},
 hair(g,c){rowsG(g,32,33,[
  '.......eehhhhhhhhee.......',
  '....eeehhhhhhhhhhhheee....',
  '...ehhllllhhhhhhhhhhhhe...',
  '..ehhlLLLlhhhhhhhhhhhhse..',
  '.ehhlLLllhhhhhhhhhhhhhhse.',
  '.ehlLLllhhhhhhhshhhhhhhse.',
  '.ehlLllhhhhhhhseshhhhhhse.',
  '.ehlllhhhhhhsse.eshhhhhse.',
  '.ehllhhhhhsee.....eshhhse.',
  '.eshhhhhsee.........eshse.',
  '.eeshhsee............eshse',
  'ehheesee..............eeee',
  'ehlhhse...............ehhse',
  'elLhhse...............ehlse',
  'eshhsse................eshe',
  '.eeesee................eeee'].join('/'),princessRAS);
  princessCheek(g,c);
  // the last curls bounce
  const w=sin(c.ph*1.1),d=w>.5?1:w<-.5?-1:0;rowsG(g,32+d,49,['ehhhhse','ehlhhse','elLhsse','.eeeee.','.ehhhse','.elLhse','..eshse','...eee.'].join('/'),princessRAS);rowsG(g,54+max(0,d),49,['.ehhe','.ehle','.eshe','.eee.','ehhe.','ehle.','ese..','.e...'].join('/'),princessRAS);
  for(const [x,y] of [[45,35],[52,35],[41,40],[55,39],[37,41]])g.rect(x,y,1,2,'#ffe9a0')},
 over(g,c){for(const [x,y] of [[40,54],[43,56],[46,57],[50,57],[53,55],[55,52]]){g.rect(x-1,y-1,2,2,'#ffffff');g.set(x,y,'#f0b6cb')}hrt(g,48.5,60,'#f0457f',0);g.set(47,58,'#ffd0e0')},
 top(g,c){rowsG(g,39,25,[
  '........GG........',
  '.......GpPG.......',
  '.......GppG.......',
  '..GG...GggG...GG..',
  '.GpPG.GYGGgG.GpPG.',
  '.GppGGYG..GgGGppG.',
  '..GYGYG.WW.GgGgG..',
  '..GYYgGGooGGgggG..',
  '...GYYggggggggG...',
  '....GGGGGGGGGG....'].join('/'),{...princessRAS,o:'#f0b6cb'})}};
// 37: a flower fairy. Four glittering wings, a gown of long petals, a petal cap with two feelers
const princessFAI={e:'#8a68d4',s:'#b392f0',h:'#d0b6ff',l:'#e9dcff',L:'#faf5ff',D:'#2f8f5b',G:'#63c983',g:'#b6efb0',o:'#ffffff',q:'#f3bcd8',r:'#c9609f'};
EVO.p37={name:'Fairy princess',lv:37,r:10.4,pal:{r:'#c489c9',o:'#fbdcef',l:'#fdeaf6',p:'#fff7f8',b:'#ffa9cc',m:'#b9508f'},
 wings(g,c){const f=.1*sin(c.ph*1.4),glass=C=>(t,q,d)=>d<2.1&&t>.3?C[0]:t>.78?C[1]:t>.55?C[2]:C[3],U=glass(['#d3bcff','#dfcfff','#efe6ff','#fcfaff']),N=glass(['#a5ecd0','#bdf3dc','#dcfbee','#f8fffc']),V=[[-.12,.26,.8,-.5],[0,.22,.86],[.12,.26,.8,.5]],S=[];
  for(const k of [-1,1])S.push(princessWing(g,c,k*(2.02-f),sin(c.wind+k*2)>.5?18:25,8,1.35,-.4,'#45a586',N,{v:V,vk:'#a5ecd0',t0:.3}));
  for(const k of [-1,1])S.push(princessWing(g,c,k*(1.02+f),30.2,9.6,1.35,-.3,'#8a68d4',U,{v:V,vk:'#cdb6ff',t0:.22}));
  S.forEach((P,j)=>{for(const [i,t,q] of j<2?[[0,.6,.3],[3,.76,-.2]]:[[1,.55,-.4],[4,.7,.35],[6,.84,-.1],[2,.42,.2]]){const [x,y]=P(t,q);princessGlit(g,c,x,y,i+j*2)}})},
 under(g,c){const X=princessX(c,26,2);for(const [s,l,k] of [[-12,23,1],[12,23,1],[-6.6,28.6,0],[6.6,28.6,0],[0,32,2]]){const P=[[4,s*.2-3.6],[14,s*.72-4.4],[l*.8,s-3],[l,s*1.12],[l*.8,s+3],[14,s*.72+4.4],[4,s*.2+3.6]];princessPoly(g,blob(X(P)),'#b8559c',['#ffbfe2','#f79fd0','#ffd3ec'][k]);princessFill(g,blob(X([[8,s*.4+1],[l*.6,s*.86+2.4],[l*.88,s*1.04+.4],[l*.6,s*.86+.6]])),['#ffe2f3','#ffc4e4','#fff0fa'][k]);const [x,y]=X([[l+1.4,s*1.14]])[0];princessGlit(g,c,x,y,s+13,'#ffd257')}},
 hair(g,c){rowsG(g,33,33,[
  '......eeeeDGDDGDeeee......',
  '....eellllelhhelhhhhee....',
  '...elLLlhhelhhheshhhhse...',
  '..elLLlhhelhhhheshhhhhse..',
  '..elLlhhhelhhhhheshhhhse..',
  '.elLlhhhselhhhhhheshhhhse.',
  '.ellhhhhselhhhhhheshhhhse.',
  '.elhhhhseelhhhhhhsehhhhse.',
  '.ehhhhse..ehhhhhse.ehhhhse',
  'elhhhse...eshhhhse..ehhhse',
  'elhhse.....eshhse....ehhse',
  'ehhse.......esse.....ehhse',
  'ehse.........ee.......ese.',
  'ese....................e..',
  '.e........................'].join('/'),princessFAI)},
 top(g,c){const w=sin(c.ph*.9);for(const k of [-1,1]){const x=48+k*(12+w*.8),y=26.4;strand(g,[[48+k*2.4,33,.75],[48+k*(4+w*.2),27,.75],[48+k*(8+w*.5),22.4,.75],[48+k*(11.6+w*.8),22.6,.75],[x,y,.75]],'#8a68d4','#8a68d4');rowsG(g,round(x)-2,round(y)-1,'.rrr./roooq/roWoq/roqqr/.rrr.',{...princessFAI,r:'#c97fb6',W})}
  rowsG(g,33,30,[
  '............DDD...........',
  '...........DgGgD..........',
  '.........DDgGGgDDD........',
  '......eeeeDGDDGDeeee......'].join('/'),princessFAI)}};
// 43: the rose queen. A velvet cape with white fur and roses, a high collar of petals, a golden crown with a heart
const princessWIN={e:'#6e1d3f',s:'#8f2a55',h:'#b23b68',l:'#d65f87',L:'#f7a6bd',G:'#b9761f',g:'#ffcf4d',Y:'#fff3b0',o:'#eda436',r:'#f0245e',R:'#ff9ab8',W:'#ffffff',p:'#ffd9e6',f:'#c58fa9',F:'#fffafa',q:'#f0dbe6'};
EVO.p43={name:'Rose queen',lv:43,r:10.6,pal:{r:'#cf6a7c',o:'#ffd2ca',l:'#ffe5dc',p:'#fff4ec',b:'#ff98a6',m:'#b8335f'},
 under(g,c){const L=24.8,A=1.1,w=u=>7.6+8.9*Math.pow(max(0,u),.75),H=v=>1-.3*v*v;
  // the fur first, then the velvet on it with deep folds
  princessCloth(g,c,{L,A,e:'#c58fa9'},(u,s)=>{const W0=w(u)+1.9+.9*abs(sin(u*17)),v=s/W0;return u>-.1&&abs(v)<=1&&u<=H(v)+.12+.035*abs(sin(v*14))},(u,s,d)=>d<2.2&&s<0?'#eed8e4':'#fffafa');
  princessCloth(g,c,{L,A,e:'#7d1640'},(u,s)=>{const v=s/(w(u)-1.8);return u>-.1&&abs(v)<=1&&u<=H(v)},(u,s)=>{const v=s/(w(u)-1.8),k=cos(v*PI*2.4+.6)+v*.5;return k>.75?'#ec5686':k>.1?'#cf3064':k>-.6?'#b32353':'#961b47'});
  for(const [u,k] of [[.3,1],[.62,1],[.3,-1],[.62,-1]]){const [x,y]=princessP(c,u,k*(w(u)+.4),L,A);g.rect(x,y,1,2,'#c06a90')}
  for(const i of [0,4,1,3,2]){const v=(i-2)*.43,[x,y]=princessP(c,H(v)-.03,v*w(1),L,A);princessLeaf(g,x,y,c.wind+PI*.5+v,5.4,2);princessLeaf(g,x,y,c.wind-PI*.5+v,5.4,2);princessRose(g,x,y,i%2?1:2,i%2?['#c9386f','#ff9fc0','#ffe0ea']:['#a81d4c','#ff5c8f','#ffc0d4'])}
  // the collar: petals open like a rose around her, high at the back and low at the chin
  for(const i of [4,-4,3,-3,2,-2,1,-1,0]){const a=i*.62,R=1.68+.28*cos(a);princessWing(g,c,-c.wind*.2-.3+a,c.r*R,5.9-abs(i)*.25,2,0,'#a81d4c',(t,q,d)=>d<2.1&&t>.7?'#ffc8d9':t<1.24/R?'#dd3f74':q*(i<0?-1:1)>.1?'#ff7ba5':'#ff97b9',{d:.01,p:.55,t0:.5})}
  // fur under the chin
  const m=g.mask();for(let i=0;i<8;i++){const a=.3+i*.37;g.disc(m,c.x+cos(a)*c.r*1.03,c.y+sin(a)*c.r*1.03,3)}g.lay(m,'#c58fa9','#fffafa');for(let i=0;i<7;i++){const a=.48+i*.37;g.set(c.x+cos(a)*(c.r+1.6),c.y+sin(a)*(c.r+1.6),'#e6c3d3')}},
 hair(g,c){rowsG(g,34,34,[
  '.......eeeeeeeeee........',
  '.....eehhhhhhhhhhee......',
  '....ehlllhhhhhhhhhse.....',
  '...ehlLLlhhhhhshhhhse....',
  '..ehlLLlhhhhhhshhhhhse...',
  '..ehlLlhhhhhhseshhhhhse..',
  '.ehhllhhhhhse..eshhhhse..',
  '.ehhlhhhhse......ehhhhse.',
  '.ehhhhhse.........ehhhse.',
  '.ehhhse............ehhse.',
  '.ehhse..............ehse.',
  '.ehhse...............ese.',
  '.ehhse...............ese.',
  '.ehlse...............ese.',
  '.ehlhse..............ese.',
  '.ehhlhe..............ese.',
  '..ehhhe.............ehe..',
  '...eee..............ee...'].join('/'),princessWIN);princessCheek(g,c)},
 over(g,c){rowsG(g,46,55,['.GGGG.','GYrRgG','GgrrgG','.GggG.','..GG..'].join('/'),princessWIN)},
 top(g,c){rowsG(g,36,21,[
  '.........GG.........',
  '........GYgG........',
  '........GggG........',
  '.G.....GrrrrG.....G.',
  'GYG...GrRrrrrG...GYG',
  'GgG...GrRrrrrG...GgG',
  '.GG..GgGrrrrGgG..GG.',
  '.GgGGgYgGrrGgggGGgG.',
  '.GgYggYggGGggggggoG.',
  '.GgYgggYggggggggooG.',
  '..GgYggggggggggooG..',
  '..GWpWWpWWpWWpWWpG..',
  '...GGGGGGGGGGGGGG...'].join('/'),princessWIN)}};
// 50: the starlight queen. Her gown is the evening sky, from pink over lilac to dusk blue; moons and stars circle her
const princessSKY=['#ffcfe2','#fdb4de','#e3a0ec','#c190f3','#9d86ec','#7b7cdf','#5f69c6','#4d56ae'],princessSIL={e:'#7f6cc4',s:'#b9a8ee',h:'#dacdff',l:'#efe7ff',L:'#ffffff',G:'#c98a2b',g:'#ffe08a',Y:'#fffbe2',o:'#f0b550',b:'#a9ccff',w:'#ffffff',p:'#ffb3d6'};
// upright at rest: x to the right, y down, turned into the frame of the gown
const princessUp=(p0,s0,x,y)=>[p0-.857*x-.5155*y,s0+.5155*x-.857*y];
const princessSTARS=[[14,-8,0],[16,9,0],[18.5,-16,2],[20,15,2],[24,20,0],[25,-19,0],[29.6,-11.6,2],[29.4,12,0],[30.5,2,0],[26,24.4,2],[23.4,-24,2],[15,-1,0],[28,-17,0],[18,4,0]],princessHEART=[[0,-2.4],[3.6,-5.2],[6.8,-2],[0,6.6],[-6.8,-2],[-3.6,-5.2]].map(([x,y])=>princessUp(23.6,-1,x,y));
// what circles her: a strawberry moon, a crescent, a star. f 1 in front of her, 0 behind; in front they pass below her chin
const princessOrbit=(g,c,f)=>{for(let i=0;i<3;i++){const A=j=>{const a=c.ph*.1+i*2.1+2-j*.14,s=sin(a);return[40.6+cos(a)*20.8,46.4+(s>0?10.6*Math.pow(s,.6):10*s)-cos(a)*3*cl(1-3*s),s>0?1:0]};
 for(let j=5;j>1;j--){const [x,y,z]=A(j);if(z===f)g.set(x,y,j>3?'#cdb0ff':'#ffd257')}const [x,y,z]=A(0);if(z!==f)continue;const X=round(x),Y=round(y);
 i===0?rowsG(g,X-4,Y-4,'...DgD.../.eeeeee../eplPPPPe./elyPPyPse/ePPPPPPse/ePyPPyPse/ePPPyPsse/.esssss../..eeeee..',{D:'#2f8f5b',g:'#8adf9c',e:'#d9588a',p:'#ffe3ec',l:'#ffe3ec',P:'#ffb3cd',s:'#f58fb4',y:'#fff3b8'}):i===1?rowsG(g,X-3,Y-3,'..GGG../.GYG.../GYgG.../GYgG..G/GYggGGG/.GggggG/..GGGG.',princessSIL):rowsG(g,X-3,Y-3,'...G.../..GYG../GGGYGGG/GYYYggG/.GYggG./.GgGgG./.GG.GG.',princessSIL)}};
EVO.p50={name:'Starlight queen',lv:50,r:10.8,pal:{r:'#a58ad8',o:'#f1e0ff',l:'#f9efff',p:'#fff9fb',b:'#ffa9cf',m:'#8f4fa8'},
 under(g,c){for(const [x,y,i] of [[17,19,0],[62,17,1.6],[22,15,3.1],[64,31,4.6]])princessGlit(g,c,x,y,i,i>3?'#fff3b8':'#ffd257');princessOrbit(g,c,0);
  const L=28,A=1.2,pol=(u,s)=>{const p=c.r*.4+u*L;return[Math.hypot(p,s),Math.atan2(s,p)]},open=R=>(.5+.5*Math.pow(cl((R-9)/22),1.25))*min(1,.7+.3*c.len);
  // the lining peeps out between the folds of the hem, then the sky itself
  princessCloth(g,c,{L,A,e:'#8f7fd8',M:32},(u,s)=>{const [R,t]=pol(u,s),v=t/open(R);return R>8&&abs(v)<=1&&R<=30-1.9*cos(v*PI*3.5)},(u,s,d)=>d<2.1?'#ffe08a':'#efe4ff');
  princessCloth(g,c,{L,A,e:'#4a50a4',M:32},(u,s)=>{const [R,t]=pol(u,s),v=t/open(R);return R>6&&abs(v)<=1&&R<=29.6+1.8*cos(v*PI*3.5)},(u,s,d,x,y)=>{const [R,t]=pol(u,s),v=t/open(R),f=cos(v*PI*3.5);if(d<2.1&&R>26.4)return'#ffe08a';const k=(R-10)/21*6.9-f*.7*cl((R-13)/9)-v*.5,n=floor(k),q=k-n;return princessSKY[max(0,min(7,n+(q>.72&&(x+y)&1?1:0)))]});
  const at=([p,s])=>princessP(c,(p-c.r*.4)/L,s,L,A),dots=(a,b,k)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let j=0;j<=n;j++)g.set(lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n),k)};
  princessSTARS.forEach(([p,s,n],i)=>{const [x,y]=at([p,s]),t=(c.ph*.8+i*1.7)%6;if(!g.get(x,y))return;n===2&&t<4?star4(g,x,y,'#ffffff',1):g.set(x,y,t<1?'#fff3b8':'#ffffff')});
  // the veil: sheer, so the sky shines through
  const vm=g.poly(g.mask(),blob([[4,10],[10,10.6],[14.8,7.6],[17,2],[17.4,-5],[16.6,-11.6],[13.8,-16.8],[9,-16.6],[5,-12.6],[2,-9]].map(at),5)),vd=g.dist(vm);for(let i=0;i<vm.length;i++)if(vm[i]){const k=g.c[i];g.c[i]=vd[i]<=1.1?(i%5===2?'#ffffff':k?mix(k,'#ffffff',.62):'#d3c3f7'):k?mix(k,'#ffffff',.34):'#f1eaff'}
  const H=princessHEART.map(at);H.forEach((a,i)=>dots(a,H[(i+1)%6],'#e2d2ff'));H.forEach(([x,y],i)=>star4(g,x,y,(c.ph*.7+i)%6<1.4?'#ffffff':'#ffe08a',1));
  for(const [p,z,i] of [[13,7,1],[15,-12,3]]){const [x,y]=at([p,z]);princessGlit(g,c,x,y,i)}},
 hair(g,c){rowsG(g,32,33,[
  '..........eeeeeeee.........',
  '.......eeehhhhhhhhee.......',
  '.....eehhlllhhhhhhhhee.....',
  '....ehhllLLlhhhhhhhhhse....',
  '...ehhlLLllhhhhhshhhhhse...',
  '..ehhlLLllhhhhhhshhhhhhse..',
  '..ehllLllhhhhhhseshhhhhse..',
  '.ehhlLllhhhhhhse.eshhhhhse.',
  '.ehllLlhhhhhsse....ehhhhse.',
  '.ehllllhhhsse.......ehhhse.',
  '.ehlllhhse...........ehhse.',
  '.ehllhhse.............ehse.',
  '.ehhlhse..............ehse.',
  '..ehllhe...............ehe.',
  '...ehlhhe..............ehse',
  '..eehlhhse.............ehse',
  '.ehlllhhse.............ehhse',
  'ehlLlhhse..............ehhse',
  'ehllhhsee.............ehhse.',
  'eshhhheshe...........ehhhse.',
  '.eshhheehhe..........eshhhse',
  '..eesssehse...........eeshhe',
  '....eeeese..............eee.',
  '......eee..................'].join('/'),princessSIL);princessCheek(g,c);for(const [x,y,i] of [[38,41,0],[36,47,2],[40,36,4]]){g.set(x,y,'#ffd257');if((c.ph*.7+i)%6<4)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])g.set(x+a,y+b,'#fff3b8')}},
 over(g,c){princessOrbit(g,c,1)},
 top(g,c){rowsG(g,37,22,[
  '.GG..............GG.',
  '.GYG............GgG.',
  'GYgG.....GG.....GggG',
  'GYgG....GwwG....GggG',
  'GYggG...GwbG...GgggG',
  'GYggGG...GG...GGgggG',
  '.GYgggGG.gg.GGggggG.',
  '.GYYggggGggGgggggoG.',
  '..GYYggggggggggggG..',
  '...GGYYggggggggGG...',
  '.....GGGggggGGG.....',
  '........GGGG........'].join('/'),princessSIL)}};
// the wild line at 50: the fairy of the woods. Leaves and blossoms for hair, antlers with lights, butterfly wings, vines for a train
const princessWOO={D:'#2f7f55',G:'#56b87c',g:'#86d796',L:'#c8f5b8',A:'#a0694a',a:'#dba67c',b:'#f8dab4',n:'#9a6a4c',N:'#c49272',r:'#ff8767',w:'#fff6ea',y:'#ffb84d',k:K};
const princessBlossom=(g,x,y,r,k=0)=>blm(g,x,y,r,['#ffffff','#ffd3e2','#ffb3d0'][k],['#e58fb4','#e0709f','#d9588a'][k],'#ffc94d',k*.4);
EVO.pw50={name:'Fairy of the woods',lv:50,r:10.8,pal:{r:'#7fae7a',o:'#eef7dc',l:'#f7fce9',p:'#fffaf1',b:'#ffa9ae',m:'#b0605a'},
 wings(g,c){const f=.09*sin(c.ph*1.2),lim=(a,L,M)=>{const s=sin(c.wind+a);return s>.4?min(L,M/s):L},dot=(P,L,k='#ffffff')=>L.forEach(([t,q])=>{const [x,y]=P(t,q);g.rect(x-1,y-1,2,2,k)});
  for(const k of [-1,1]){const a=k*(2.02-f);dot(princessWing(g,c,a,lim(a,23,15.4),8.6,1.7,-.15,'#c9487f',(t,q,d)=>d<3.4&&t>.45?'#ff9cc4':d<4.4&&t>.4?'#f27fae':t<.5?'#fff0f5':'#ffd0e2',{p:.6,t0:.3}),[[.8,-.5],[.86,0],[.8,.5]])}
  for(const k of [-1,1]){const a=k*(1.08+f),L=lim(a,31,11.6);dot(princessWing(g,c,a,L,12,1.75,-.12,'#2f8f78',(t,q,d)=>d<4&&t>.4?'#7fdcc0':d<5&&t>.36?'#4fb898':t<.44?'#ffd9e8':t<.5?'#ffb3d0':'#c9f6e4',{p:.62,t0:.22,v:[[-.06,.5,.82,-.42],[.04,.5,.84,.04],[.12,.5,.82,.46]],vk:'#8fe0c8'}),[[.64,-.76],[.77,-.66],[.88,-.34],[.92,.06],[.87,.44],[.75,.72]])}},
 // a train of three big leaves, and one vine with blossoms on it
 under(g,c){const X=princessX(c,28,2);for(const [s,l,H,k] of [[-8.4,23,4.6,0],[8.4,23,4.6,0],[0,29.4,5.4,1]]){const [a,b]=X([[4,s*.5],[l,s*1.25]]),t=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.hypot(b[0]-a[0],b[1]-a[1]);princessPoly(g,princessLeafP(a[0],a[1],t,n,H,.85),'#2f7f55',k?'#8fdc9c':'#6fca88');
   for(let d=n*.3;d<n*.9;d+=4.2)for(const q of [-1,1])for(let e=.6;e<H*sin(PI*Math.pow(d/n,.85))-1.6;e+=.6)g.set(a[0]+cos(t)*(d+e*.8)-sin(t)*e*q,a[1]+sin(t)*(d+e*.8)+cos(t)*e*q,k?'#6fca88':'#56b87c');
   for(let d=n*.2;d<n*.92;d+=.6)g.set(a[0]+cos(t)*d,a[1]+sin(t)*d,'#c8f5b8')}
  const V=X([[7,1],[13,3.6],[19,-1.4],[24,-3],[29,1]]);strand(g,V.map(p=>[...p,.7]),'#3f9a62','#3f9a62');for(const [i,r,k] of [[1,2.6,1],[2,3,0],[4,3.8,1]])princessBlossom(g,V[i][0],V[i][1],r,k);
  for(const [p,s,n] of [[25,12,0],[30,-8,1],[25,-13,2]]){const [x,y]=X([[p,s]])[0];petal(g,x,y,n)}},
 hair(g,c){rowsG(g,32,32,[
  '.........DDDDDDDDDD.........',
  '......DDDggggGDggggDDD......',
  '....DDggLLggGDggLLgggGDD....',
  '...DggLLgggGDggLLgDggggGD...',
  '..DggLLgggGDDgLLgGDDgLLgGD..',
  '..DgLLggGDDgDgLggGDgDDgLgGD.',
  '.DggLggGDgLgDgLgGDgLgDDggGD.',
  '.DgLLgGDgLLgGDgGDDgLLgDggGGD',
  '.DgLggGDgLgGD.DD..DgLgGDgGGD',
  'DgLggGDgLggGD......DggGDgLgD',
  'DgLgGDDgLgGD........DgGDDgLD',
  'DggGDgDggGD..........DGDgDgD',
  'DgGDDgLDGD............DDgLDD',
  '.DDDgLgDD..............DgLgD',
  '..DggLgD...............DggLD',
  '.DggLgGD...............DGgLD',
  '.DgLggD.................DggD',
  '.DgLgGD.................DgGD',
  '.DggGD...................DD.',
  '..DGGD......................',
  '...DD.......................'].join('/'),princessWOO)},
 top(g,c){const AN=[
  '.......AA....',
  '......AbA....',
  '.AA...AaA....',
  'AbA...AaA....',
  'AbA..AbaA.AA.',
  'AaA..AbA.AbA.',
  '.AbA.AbA.AaA.',
  '.AabAAbaAbA..',
  '..AabAAbaaA..',
  '...AabbaaA...',
  '....AabaA....',
  '.....AbaA....',
  '.....AbaA....',
  '......AbaA...',
  '......AbaA...'].join('/');rowsG(g,31,20,AN,princessWOO);spr(g,50,20,AN,princessWOO,0,1);
  for(const [x,y,i] of [[32,20.6,0],[38.6,17.6,2],[42.4,21.8,4],[55,17.6,3],[51.6,21.8,5]]){const o=(c.ph*.5+i*1.1)%5<3.4;g.rect(x-1,y+1,2,2,o?'#fff6c4':'#ffd257');if(o)for(const [a,b] of [[-2,1],[1,2],[-1,3],[0,0]])g.set(x+a,y+b,'#ffd257')}
  princessBlossom(g,38,36,3.8,1);princessBlossom(g,55.6,36,3.6,0);princessBlossom(g,42.6,33.4,4,0);princessBlossom(g,51.6,33.4,3.8,2);princessBlossom(g,47,32,4.4,1);princessCharm(g,58,40);
  rowsG(g,57,14+(sin(c.ph*.7)>.86?1:0),['...nnn...','..nNNNn..','.nkNNNNn.','yrrNNNNNn','.rrrNNnNn','.wrrNnnn.','..wwwn...','...y.y...'].join('/'),princessWOO)}};
// the choco line at 50: the sugar queen. Her gown is a cake in three tiers, her hair is whipped cream with sprinkles
const princessCAK={e:'#d9789f',s:'#ffbfd6',h:'#ffe6ef',l:'#ffffff',G:'#c77a2a',g:'#ffbf5a',Y:'#ffe7ad',o:'#e07fa4',W:'#ffffff',E:'#b81f4a',R:'#f4476b',P:'#ff8fa0',Q:'#ffc4cc',S:'#d92f58',y:'#ffe9a0',D:'#2f8f5b',L:'#8adf9c'};
const princessMaca=(g,x,y,C)=>rowsG(g,round(x)-4,round(y)-3,'..eeeee../.effhhfe./efffffffe/ewwwwwwwe/efffffffe/.efffffe./..eeeee..',{e:C[0],f:C[1],h:C[2],w:'#fffaf0'});
EVO.pc50={name:'Sugar queen',lv:50,r:10.8,pal:{r:'#c98a70',o:'#ffe2cd',l:'#fff0e0',p:'#fff8ee',b:'#ffa9a6',m:'#b0506a'},
 under(g,c){const L=28,A=1.1,px=u=>c.r*.4+u*L,at=(p,s)=>princessP(c,(p-c.r*.4)/L,s,L,A);
  // from the hem up: chocolate, strawberry, vanilla. Icing runs down over every tier, garlands hang on the lower two
  for(const [p0,p1,w0,w1,e,C,I,n,G] of [[18.8,28.6,14.6,16.4,'#c9487f',['#f07aa6','#ff9cc0','#ffbdd6'],['#5f2d1c','#8a4a30','#b06f50'],2,1],[11.8,21,11,13,'#c98a6a',['#f6cfa8','#ffe8cc','#fff6e6'],['#c9487f','#ff86b0','#ffc0d8'],1.5,0],[3,13.2,7.4,9.6,'#5f2d1c',['#74391f','#96543a','#b9785a'],['#d9a0b8','#fff6f2','#ffffff'],1.5,0]]){
   const W0=p=>lerp(w0,w1,cl((p-p0)/(p1-p0)));
   princessCloth(g,c,{L,A,e},(u,s)=>{const p=px(u),v=s/W0(p);return p>p0&&abs(v)<=1&&p<=p1-2.6*v*v*v*v-.6*v*v},(u,s,d)=>{const p=px(u),v=s/W0(p);if(G){const q=(v*1.5+99.5)%1*2-1,z=p-(p1-5.4+(1-q*q)*2.6-1.4*v*v);if(abs(z)<.8)return'#fffafc';if(abs(q)>.8&&abs(z)<1.9)return'#fff3b8'}return v>.42?C[2]:v<-.42?C[0]:C[1]});
   princessCloth(g,c,{L,A,e:I[0]},(u,s)=>{const p=px(u),v=s/(W0(p)+.7);return p>p0-1.5&&abs(v)<=1&&p<=p0+1.4+2.8*princessSc(v+.11,n+1)-1.2*v*v},(u,s)=>s>W0(px(u))*.2?I[2]:I[1])}
  // a border of chocolate drops round the hem
  for(let i=0;i<10;i++){const v=(i-4.5)/4.5,[x,y]=at(28.4-2.6*v*v*v*v-.6*v*v,v*15.8);g.lay(g.disc(g.mask(),x,y,2.1),'#5f2d1c','#a5623f',1);g.set(x-1,y-1,'#e0b294')}
  for(const [p,s] of [[20,14.6],[20.8,5],[20.8,-5],[20,-14.6]]){const [x,y]=at(p,s);g.lay(g.disc(g.mask(),x,y,2.6),'#9c1238','#f0365e',1);g.set(x-1,y-1,'#ffc0cc')}
  for(const [p,s,C] of [[12.8,11.4,['#4fae86','#a9f0cf','#dcfff0']],[12.8,-11.4,['#8a68d4','#d3bcff','#f3ebff']],[14.6,-2.4,['#d9922e','#ffe08a','#fff8d8']]]){const [x,y]=at(p,s);princessMaca(g,x,y,C)}},
 hair(g,c){rowsG(g,32,34,[
  '..........eeeeeeee.........',
  '.......eeehhhhhhhhee.......',
  '.....eehhlllhhhhhhhhee.....',
  '....ehhlllhhhhsshhhhhse....',
  '...ehhlllhhhsshhhhhhhhse...',
  '..ehhllhhhsshhheehhhhhhse..',
  '..ehllhhhshhhee..eehhhhhse.',
  '.ehhlhhsshhee......eehhhse.',
  '.ehhhhshhhe..........ehhse.',
  '.eehhshhee............ehse.',
  '..eehhse..............ehhe.',
  '.ehhhhse...............ehse',
  'ehhllhhe...............ehse',
  'ehlhhhse...............ehse',
  'eshhhhse...............ehhe',
  '.eshhse................ehse',
  '..eeehhe..............ehse.',
  '.....ee...............ee...'].join('/'),princessCAK);princessCheek(g,c)},
 top(g,c){rowsG(g,36,22,[
  '..........eeee........',
  '.........ehhhse.......',
  '........ehllhhse......',
  '.......ehllhhhhse.....',
  '.......eshhhhhsse.....',
  '......eeesssssseee....',
  '....eehhheeeeeehhhee..',
  '...ehhlllhhhhhhhhhhse.',
  '...ehllhhhhhhhhhhhsse.',
  '...eshhhhhhhhhhhhssse.',
  '....eesssssssssssseee.',
  '..eehhheeeeeeeeeehhhee',
  '.ehhllllhhhhhhhhhhhhse',
  '.ehlllhhhhhhhhhhhhhsse',
  '.ehhhhhhhhhhhhhhhhssse',
  '..esshhhhhhhhhhhssssee'].join('/'),princessCAK);
  for(const [x,y,k,v] of [[44,29,'#ff86b0',0],[51,29,'#7fdcae',1],[47,25,'#ffd257',0],[53,31,'#8fc4ff',0],[41,31,'#b796f2',1],[47,30,'#8fc4ff',1]])g.rect(x,y,v?1:2,v?2:1,k);
  rowsG(g,43,14,'...D..D../..DLDDL../.DLDLLDD./EPPRRRRSE/EQPyRRySE/EPRRRRRSE/.EyRRySE./..ERRSE../...EEE...',princessCAK);
  rowsG(g,37,29,[
  '.........oo.........',
  '........oWWo........',
  '...oo...oWWo...oo...',
  '..oWWo.GGYYGG.oWWo..',
  '..oWWoGYYYYYYGoWWo..',
  '.GGYYGGYG..GYGGYYGG.',
  'GYYYYGYG....GYGYYYYG',
  'GgG.GgGgG..GgGgG.GgG',
  '.GGGGGGGGGGGGGGGGGG.'].join('/'),princessCAK)}};
// the cream line at 50: the swan ballerina. Two swan wings, a tail of long feathers, silver ribbons, a feather tiara with a pearl
const princessSWA={e:'#6f8ccc',s:'#b9d0f3',h:'#dfeafc',l:'#ffffff',G:'#7f90c4',g:'#e3e9f9',Y:'#ffffff',p:'#ffd6e4',o:'#b08fc8',f:'#7f9fd6',F:'#ffffff',q:'#b5cef2',d:'#dbe8fc'};
EVO.pm50={name:'Swan ballerina',lv:50,r:10.8,pal:{r:'#8fb0dc',o:'#edf5ff',l:'#f8fcff',p:'#fffafa',b:'#ffb3c9',m:'#a0609a'},
 wings(g,c){const f=.07*sin(c.ph*1.1);
  // two swan wings: a smooth white shoulder in front, long feathers behind it
  for(const k of [-1,1])princessWing(g,c,k*(1.14+f),27.6,9.8,1.12,-.6,'#7f9fd6',(t,q,d)=>{const e=.2+.16*princessSc(t*5,1);if(q>e)return t<.62?'#e4eefc':'#ffffff';if(q>e-.15)return'#a9c6ef';if(t<.4)return'#e4eefc';const u=((t+q*.46)*4.6+20)%1;return u<.17?'#a9c6ef':u<.44?'#dce9fc':'#ffffff'},{s:k*4,p:.72,t0:.12,w:(t,z)=>z<0?1.06+.28*(princessSc((t-.3)*4.6+.1,1)-.6)*cl(t*2.4-.3):.9})},
 // rose satin ribbons, then the tail: plumes in ice blue, the middle one last
 under(g,c){const X=princessX(c,28,1.8);
  for(const k of [-1,1])princessHair(g,[X([[8,k*3],[15,k*8.4],[21,k*7],[26,k*11],[29.6,k*9],[28.6,k*6.4]]).map((p,i)=>[...p,[1.6,1.6,1.6,1.5,1.2,.7][i]])],{e:'#d9668f',d:'#d9668f',s:'#ff9cbf',h:'#ffb9d2',l:'#ffe3ee',L:'#ffffff'});
  for(const [s,l,w] of [[-8.4,20,4.2],[8.4,20,4.2],[-4.8,26,4.6],[4.8,26,4.6],[0,31.6,4.7]]){const P=[[4,s*.3-w*.5],[13,s*.8-w*.9],[l-6,s*1.05-w],[l,s*1.2],[l-6,s*1.05+w],[13,s*.8+w*.9],[4,s*.3+w*.5]];princessPoly(g,blob(X(P)),'#7f9fd6','#c3d8f7');princessFill(g,blob(X([[7,s*.45+.4],[l*.6,s*.95+w*.7],[l-4,s*1.1+w*.5],[l-2.4,s*1.16+.4],[l*.6,s*.95-.4]])),'#ffffff')}},
 hair(g,c){rowsG(g,34,34,[
  '.......eeeeeeeeee.......',
  '.....eehhhhhhhhhhee.....',
  '....ehllllhhhhhhhhse....',
  '...ehlllllhhhhhhhhhse...',
  '..ehllllhhhhhhhshhhhse..',
  '..ehlllhhhhhhhseshhhse..',
  '.ehllllhhhhhse..eshhhse.',
  '.ehlllhhhhse......ehhse.',
  '.ehlhhhhse.........ehse.',
  '.ehhhhse............ese.',
  '.ehhhse.............ese.',
  '.ehhse..............ese.',
  '.ehse................ee.',
  '.ehse................e..',
  '..ee....................'].join('/'),princessSWA)},
 over(g,c){g.rect(39,55,3,1,'#d9668f');g.rect(41,56,13,1,'#d9668f');g.rect(53,55,3,1,'#d9668f');g.rect(42,55,11,1,'#ffb9d2');g.rect(44,55,3,1,'#ffe3ee');princessCharm(g,48,59)},
 top(g,c){rowsG(g,33,18,[
  '..............e..............',
  '.............ele.............',
  '............eslle............',
  '..eee.......eslle.......eee..',
  '.ellle.....essllle.....ellle.',
  '.elllse....essllle....esllle.',
  '.ellllse...essllle...eslllle.',
  '..ellllse..essllle..eslllle..',
  '..elllllse.essllle.esllllle..',
  '...ellllsseessllleesslllle...',
  '....ellllsseeslleesslllle....',
  '.....eelllssesllesslllee.....',
  '.......eellssooossllee.......',
  '....GG...eeeoYYYoeee...GG....',
  '....GgGGG...oYYpo...GGGgG....',
  '.....GggGGGGoYppoGGGGggG.....',
  '......GgYYgggoooggggggG......',
  '.......GGgggYYggggggGG.......',
  '.........GGGGGGGGGGG.........'].join('/'),{...princessSWA,e:'#6484c8',s:'#cbdcfa'})}};
// in the dive of a cheer her train gets shorter, so that all of it stays on the sheet; asleep it lies down behind her, not under her
const princessCalm=c=>c.len>1?{...c,len:.9}:c.len<.6&&c.wind<-2.68?{...c,wind:-2.68,wd:cos(2.68),wy:-sin(2.68)}:c;
for(const i of ['p5','p10','p18','p25','p31','p37','p43','p50','pw50','pc50','pm50'])for(const k of ['wings','under'])if(EVO[i][k]){const f=EVO[i][k];EVO[i][k]=(g,c)=>f(g,princessCalm(c))}
// ---- the first page of the fairy tale: a seed that sails in on a dandelion, and a sprout with two leaves for pigtails
const startSEED={e:'#b0702c',s:'#e3a04a',q:'#ffcb74',l:'#ffe8b0',f:'#fff4e4',h:'#ffe0bd'};
EVO.p1={name:'Seed',lv:1,r:5.6,patch:false,pal:{r:'#b0702c',o:'#ffcb74',l:'#ffe8b0',p:'#fff4e4',b:'#ffa58f',m:'#c0603c'},
 under(g,c){const L=21,at=(p,s)=>princessP(c,(p-c.r*.4)/L,s,L,2,3),[hx,hy]=at(17,0),A=Math.atan2(at(18,0)[1]-at(16,0)[1],at(18,0)[0]-at(16,0)[0]),op=.86+.14*min(1.2,c.len)+.05*sin(c.ph*.7),R=12.4;
  const P=[];for(let i=0;i<9;i++){const t=(i-4)/4*1.32*op,a=A+t,d=R-(i%2)*.9;P.push([hx+cos(a)*d,hy+sin(a)*d,i%2?2.7:3.2])}for(let i=0;i<4;i++){const a=A+(i-1.5)/1.5*.82*op;P.push([hx+cos(a)*R*.62,hy+sin(a)*R*.62,2.6])}
  // the fluff: puffs on fine threads
  const m=g.mask();for(const [x,y,r] of P)g.disc(m,x,y,r);g.lay(m,'#dd9dbb','#ffffff');
  for(const [x,y,r] of P){const k=(x-hx)*sin(A)-(y-hy)*cos(A)<-2?'#ffd9e7':'#ffeaf2';g.fill(g.disc(g.mask(),x+.5,y+.7,r-1.5),k)}
  for(const [x,y] of P)for(let t=0;t<.98;t+=.05)g.set(lerp(hx,x,t),lerp(hy,y,t),t>.62?'#f3b9cf':'#d88fae');
  for(const [x,y] of P)g.set(x,y,'#ffffff');
  // the thread down to her
  for(let p=5;p<=17;p+=.5){const [x,y]=at(p,0);g.set(x,y,'#8fbf6a');g.set(x,y+1,'#5f9a58')}g.rect(hx-1,hy-1,3,3,'#b0702c');g.set(hx,hy-1,'#ffcb74')},
 head(g,c){const [fx,fy]=princessF(c);rowsG(g,round(fx)-7,round(fy)-9,[
  '.....ee.........',
  '....elqe........',
  '....ellqe.......',
  '....ellqqee.....',
  '...ellqqqqqee...',
  '..ellqhhhhqqse..',
  '..elqhffffhqqse.',
  '.ellqffffffhqse.',
  '.elqfffffffffqse',
  '.elqfffffffffqse',
  '.elqfffffffffsse',
  '.elqhfffffffhsse',
  '..elqhfffffhsse.',
  '..esqqhhhhhqsse.',
  '...eesqqqssse...',
  '.....eeeeee.....'].join('/'),startSEED)}};
const startSPR={e:'#2f8f5b',s:'#63c983',q:'#8fe0a0',l:'#d2f9c8',f:'#fcfff4',h:'#e4f8d4',v:'#d9588a',b:'#ff8fb4',w:'#ffc4d8',W:'#ffffff'};
const startLeaf=(g,x,y,a,L,H)=>{princessPoly(g,princessLeafP(x,y,a,L,H,.86),startSPR.e,'#63c983');const [ca,sa]=[cos(a),sin(a)],up=ca<0?1:-1;princessFill(g,princessLeafP(x+sa*-up*-.9,y+ca*up*-.9,a,L*.9,H*.62,.86),'#a9eba9');for(let d=L*.1;d<L*.86;d+=.6)g.set(x+ca*d,y+sa*d,'#3fa765');for(const t of [.34,.54,.72])for(let j=1;j<H*.62;j+=.7)g.set(x+ca*(L*t+j*.8)-sa*j*up,y+sa*(L*t+j*.8)+ca*j*up,'#63c983')};
EVO.p2={name:'Sprout',lv:2,r:6.7,patch:false,pal:{r:'#2f8f5b',o:'#8fe0a0',l:'#d2f9c8',p:'#fcfff4',b:'#ffa9b8',m:'#c9507a'},
 under(g,c){const X=princessX(c,20,2),S=startSEED;
  // the open seed is her sleeping bag now: two golden halves, a warm lining, little hearts
  princessPoly(g,blob(X([[-2,-9.4],[5,-10],[12,-8.2],[18,-4.6],[25,-.6],[18,.4],[10,1],[-2,1]])),S.e,'#f0b25a');
  princessPoly(g,blob(X([[-2,9.6],[5,10.8],[12,9.4],[18,6],[23.4,2.4],[27,-1],[20,-1.4],[12,-2],[-2,-2]])),S.e,S.q);
  princessFill(g,blob(X([[-1,8.4],[5,9.4],[11,8],[16,5.2],[20,2.6],[13,3.8],[6,4.6],[-1,4.4]])),S.l);
  for(const [p,q] of [[10.5,2.6],[16.4,.9],[9.4,-5.2],[15.4,-3.6]]){const [[x,y]]=X([[p,q]]);rowsG(g,round(x)-2,round(y)-1,'k.k/kkk/.k.',{k:q<0?'#e0803f':'#ff8f9f'})}},
 head(g,c){const [fx,fy]=princessF(c);rowsG(g,round(fx)-8,round(fy)-8,[
  '......eeeeee......',
  '....eellllqqee....',
  '...ellllqqqqqse...',
  '..ellqqqqqqqqqse..',
  '.ellqqhhhhhhqqqse.',
  '.elqqhffffffhqqse.',
  'elqqhffffffffhqsse',
  'elqqffffffffffqsse',
  'elqqffffffffffqsse',
  'elqqffffffffffqsse',
  'elqqhffffffffhqsse',
  '.elqqhffffffhqsse.',
  '.elqqqhhhhhhqqsse.',
  '..esqqqqqqqqssse..',
  '...eessssssssee...',
  '.....eeeeeeee.....'].join('/'),startSPR)},
 hair(g,c){const [fx,fy]=princessF(c),t=sin(c.ph*.9),x=round(fx),y=round(fy)-7;startLeaf(g,x+3,y+1,-.66-t*.08-(c.len-1)*.3,15,5.4);startLeaf(g,x-2,y+1,-2.3+t*.1,16.5,6)},
 top(g,c){const [fx,fy]=princessF(c);rowsG(g,round(fx)-5,round(fy)-11,[
  '.vvv...vvv.',
  'vWwbv.vWwbv',
  'vwbbvvvwbbv',
  'vbbvbwbvbbv',
  '.vvvvbvvvv.',
  '..vbv.vbv..',
  '..vv...vv..'].join('/'),startSPR)}};
// ---- the wild line of the fairy tale: a foundling of the forest grows up to be the blossom queen
// colours. A material is a list of tones: 0 outline, 1 line where things touch, 2 shade, 3 base, 4 light, 5 highlight. wildE remembers which outline belongs to a tone (0: none)
const wildE=new Map(),wildC=(...C)=>{C.forEach((k,i)=>{if(i)wildE.set(k,C[0])});return C},wildAn=(o,L)=>{for(const k in L)wildE.set(L[k],o[k]===undefined?o._:o[k]);return L};
const wildGn=wildC('#2f8558','#46a56a','#62c47f','#8cdd97','#b8f0b0','#e4fbd4'),wildMs=wildC('#3f8a5c','#5cab76','#7cc68e','#a2dfa6','#c9f2c2','#ecfce0'),wildAc=wildC('#7a4326','#96593a','#b0713f','#c98f58','#e3b47e','#f8dcb0'),
 wildRb=wildC('#a82458','#c93a70','#e0508a','#f57aa8','#ffa6c6','#ffe3ee'),wildDw=wildC('#d58aa6','#efb3c8','#fbdbe5','#fff6f6','#fffefa','#fffffe'),wildGo=wildC('#bf7a22','#e39a2e','#ffbd3f','#ffd766','#ffea99','#fffbe2'),
 wildRe=wildC('#951a32','#b3233c','#cc2f47','#ea4a58','#ff7a7c','#ffb1ab'),wildLa=wildC('#d98a98','#eeb9c2','#f8d9dd','#fff6f2','#fffdf9','#fffffd'),wildHb=wildC('#85492a','#a9673a','#bd7b45','#d79653','#efbb7e','#fde3b4'),
 wildHo=wildC('#b0742a','#cf9238','#e6ad4a','#ffcb68','#ffe197','#fff6d0'),wildCa=wildC('#8f5230','#b06f42','#c98a56','#e2a971','#f4cb9a','#ffecd0'),
 wildBl=wildC('#c95587','#ee7ea9','#ffb3cd','#ffc9dc','#ffe0ea','#fff4f8'),wildPk=wildC('#c9487f','#ea6596','#ff8fb8','#ffafcb','#ffd0e0','#fff3f8'),wildLg=wildC('#6c9a2f','#8fbb45','#a9d160','#c6e680','#dff5a8','#f4fdd6'),wildPy=wildC('#c0343e','#dc4a4d','#f0625d','#ff7f74','#ffa598','#ffd0c6'),wildCn=wildC('#3f62cf','#5679e0','#6d92f0','#8fb1ff','#b9d0ff','#e2ecff'),wildFu=wildC('#cfa68a','#e6cdb8','#f3e3d3','#fffaf1','#fffdf7','#fffffc'),wildCh=wildC('#7a4326','#9a5c36','#b87745','#d8975e','#f0bf8a','#ffe6c4'),wildPh=wildC('#6a2455','#843370','#a04a88','#bd63a2','#de93c3','#fcd3e8'),wildMk=wildC('#b02a58','#cf4270','#ea5f88','#ff7fa2','#ffa9bf','#ffdbe4'),wildBf=wildC('#5a2347','#e76a6c','#ff9088','#ffc190','#ffb7d0','#ffd9e6'),wildRm=wildC('#5a2349','#6d2c56','#843c69','#9a4d7d'),wildHk=wildC('#ad3a72','#dd6398','#ef7fae','#ff9dc4','#ffbcd7','#ffdfeb'),wildTr=wildC('#bf4d82','#e788af','#f798bb','#ffaecb','#ffc8db','#ffe5ee'),wildCb=wildC('#d2709c','#eda0bf','#ffd5e2','#ffe9f0','#fff7fa','#fffcfd'),wildRo=wildC('#b03f74','#cc5788','#e673a0','#fb92b9','#ffb1cc','#ffdce9'),wildRw=wildC('#8c4a49','#a9645b','#c07f70','#d59a86','#eab9a4','#f9dacb'),wildAt=wildC('#99623e','#b57c50','#cf9a68','#e8bd8c','#f8dcb4','#fff3df');
// ---- layers. Everything is painted on a sheet of its own first; it remembers its box, and gets used again
const wildNb=()=>[BW,BW,-1,-1],wildAd=(b,m)=>{b[0]=min(b[0],m[0]);b[1]=min(b[1],m[1]);b[2]=max(b[2],m[2]);b[3]=max(b[3],m[3])},wildSf=[];
class WildLayer extends G{constructor(){super(BW);this.b=wildNb()}set(x,y,k){x=floor(x);y=floor(y);if(x<0||y<0||x>=BW||y>=BW)return;this.c[y*BW+x]=k;wildAd(this.b,[x,y,x,y])}fill(m,k){super.fill(m,k);wildAd(this.b,m.b)}}
const wildL=()=>wildSf.pop()||new WildLayer;
// a layer merges with a soft outline around it: darker on the shadow side, lighter where the light falls (no outline above y0 and left of x0: there it continues what lies below)
const wildPut=(g,q,y0=1,x0=1)=>{const c=q.c,D=g.c,[a,b,d,e]=q.b;for(let y=max(1,floor(y0),b-1);y<=min(BW-2,e+1);y++)for(let x=max(1,floor(x0),a-1);x<=min(BW-2,d+1);x++){const i=y*BW+x;if(c[i])continue;const p=c[i-1]||c[i-BW],l=c[i+1]||c[i+BW],k=p||l;if(!k)continue;const o=wildE.get(k);if(o!==0)D[i]=p?o||p:mix(o||l,l,.22)}
 for(let y=b;y<=e;y++)for(let i=y*BW+a,z=y*BW+d;i<=z;i++)if(c[i]){D[i]=c[i];c[i]=null}q.b=wildNb();wildSf.push(q)};
// one mask for all brushes, wiped before each use; a filled polygon and an ellipse on it
const wildQm=new Uint8Array(BW*BW);wildQm.b=wildNb();const wildN0=()=>{const m=wildQm,[a,b,d,e]=m.b;for(let y=b;y<=e;y++)m.fill(0,y*BW+a,y*BW+d+1);m.b=wildNb();return m};
const wildPg=(P,m=wildN0())=>{const n=P.length;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of P){x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}x0=max(0,floor(x0));y0=max(0,floor(y0));x1=min(BW-1,Math.ceil(x1));y1=min(BW-1,Math.ceil(y1));wildAd(m.b,[x0,y0,x1,y1]);
 for(let y=y0;y<=y1;y++){const Y=y+.5,X=[];for(let i=0,j=n-1;i<n;j=i++){const A=P[i],B=P[j];if(A[1]>Y!==B[1]>Y)X.push((B[0]-A[0])*(Y-A[1])/(B[1]-A[1])+A[0])}X.sort((a,b)=>a-b);for(let k=0;k+1<X.length;k+=2)for(let x=max(x0,Math.ceil(X[k]-.5));x<=x1&&x+.5<X[k+1];x++)m[y*BW+x]=1}return m};
const wildDi=(q,x,y,a,b)=>q.disc(wildN0(),x,y,a,b),wildM=(P,n=6)=>wildPg(blob(P,n)),wildX=(m,h)=>{for(let i=0;i<m.length;i++)if(h[i])m[i]=0;return m},wildHy2=(x,y)=>Math.sqrt(x*x+y*y);
// ---- brushes. They paint on a layer q; where a new petal touches something that is already there it gets a line, elsewhere not
const wildLn=(m,c,n)=>(!m[n+1]&&c[n+1])||(!m[n+BW]&&c[n+BW])||(!m[n-1]&&c[n-1])||(!m[n-BW]&&c[n-BW]);
// how wide a petal is along its length
const wildW=L=>{const P=curve(L,8),T=[];for(let i=0;i<=40;i++){const u=i/40;let j=0;while(j<P.length-2&&P[j+1][0]<u)j++;const [a,b]=P[j],[c,d]=P[j+1];T.push(max(0,b+(d-b)*cl((u-a)/(c-a||1))))}return u=>T[round(cl(u)*40)]};
const wildF={round:wildW([[0,.34],[.25,.8],[.55,1],[.8,.9],[.94,.6],[1,.3]]),leaf:wildW([[0,.1],[.2,.7],[.42,1],[.7,.72],[.9,.26],[1,0]]),fern:u=>(1-u*.86)*(.52+.48*abs(sin(u*PI*4)))};
// one petal from x, y towards a: L long, H half as wide, bent by b. t(u,v,l,e,s,w) picks the tone: u along, v across, l how much it faces the light, e lit edge, s edge in the shade, w pixels from the middle line. With D(u,v,x,y) C is a list of materials and D picks one
const wildT=(u,v,l,e,s)=>e?5:s||u<.26?2:l>.35?4:3,wildTl=(u,v,l,e,s,w)=>abs(w)<.55&&u>.06&&u<.88?5:l>0?4:s?2:3;
const wildP=(q,x,y,a,L,H,C,{f=wildF.round,b=0,t=wildT,D}={})=>{const A=cos(a),B=sin(a),U=[],V=[];for(let i=0;i<=16;i++){const u=i/16,w=H*f(u),s=b*L*u*u,X=x+A*L*u-B*s,Y=y+B*L*u+A*s;U.push([X-B*w,Y+A*w]);V.push([X+B*w,Y-A*w])}
 const m=wildPg(U.concat(V.reverse())),[x0,y0,x1,y1]=m.b,k=(B-A)*.71,c=q.c;wildAd(q.b,m.b);if(f===wildF.round)for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(m[n]&&m[n-1]+m[n+1]+m[n-BW]+m[n+BW]<2)m[n]=0}
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(!m[n])continue;const X=i+.5-x,Y=j+.5-y,u=(X*A+Y*B)/L,w=Y*A-X*B-b*L*u*u,v=w/max(.8,H*f(u));c[n]=(D?C[D(u,v,i,j)]:C)[wildLn(m,c,n)?1:t(u,v,v*k,!m[n-1]||!m[n-BW],!m[n+1]||!m[n+BW],w)]}};
const wildLf=(q,x,y,a,L,H,C=wildGn,b=0)=>wildP(q,x,y,a,L,H,C,{f:wildF.leaf,b,t:wildTl});
// a tube along [x, y, half width]: t as above, v runs across from -1 to 1
const wildU=(q,P,C,t)=>{const Q=curve(P,10),n=Q.length-1,m=wildN0(),c=q.c;for(const [x,y,w] of Q)q.disc(m,x,y,max(.7,w));const [x0,y0,x1,y1]=m.b;wildAd(q.b,m.b);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const k=j*BW+i;if(!m[k])continue;let e=1e9,h=0;for(let z=0;z<=n;z++){const g=((Q[z][0]-i-.5)**2+(Q[z][1]-j-.5)**2)/max(.5,Q[z][2]**2);if(g<e){e=g;h=z}}
  const a=Q[max(0,h-1)],b=Q[min(n,h+1)],d=wildHy2(b[0]-a[0],b[1]-a[1])||1,X=(a[1]-b[1])/d,Y=(b[0]-a[0])/d,w=(i+.5-Q[h][0])*X+(j+.5-Q[h][1])*Y,v=w/max(.8,Q[h][2]);c[k]=C[wildLn(m,c,k)?1:t(h/n,v,-v*(X+Y)*.71,!m[k-1]||!m[k-BW],!m[k+1]||!m[k+BW],w)]}};
// cloth stretched between two ways A and B (from her neck to the hem): t(u,v,x,y) picks a tone, or nothing where the cloth has ended; u along, v from A (0) to B (1). hem(v) makes the end longer or shorter, sag lets the middle hang back
const wildH=(q,A,B,C,t,hem=()=>1,sag=0)=>{const P=curve(A,8),R=curve(B,8),n=P.length-1,at=(Q,u)=>{const f=u*n,i=max(0,min(n-1,floor(f))),k=f-i,a=Q[i],b=Q[i+1];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};let L=0,W=0;for(let i=1;i<=n;i++)L=max(L,wildHy2(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])*n,wildHy2(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1])*n);for(let i=0;i<=n;i++)W=max(W,wildHy2(P[i][0]-R[i][0],P[i][1]-R[i][1]));
 const N=Math.ceil(L*2),M=Math.ceil(W*2.4);for(let j=0;j<=M;j++){const v=j/M,h=hem(v),z=sag*4*v*(1-v);for(let i=0;i<=N;i++){const u=i/N*h,a=at(P,u),b=at(R,u),e=min(1.2,u+.02),c=at(P,e),d=at(R,e),X=lerp(c[0],d[0],v)-lerp(a[0],b[0],v),Y=lerp(c[1],d[1],v)-lerp(a[1],b[1],v),k=wildHy2(X,Y)||1,x=lerp(a[0],b[0],v)+X/k*z*u,y=lerp(a[1],b[1],v)+Y/k*z*u,T=t(u/h,v,x,y);if(T!==undefined)q.set(x,y,typeof T==='string'?T:C[T])}}};
// any mask as a soft cushion with light from the top left, a wide light and z wide shade; D(x,y) picks from a list of materials
const wildS=(q,m,C,a=1,z=1,D)=>{const [x0,y0,x1,y1]=m.b,c=q.c;wildAd(q.b,m.b);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(m[n])c[n]=(D?C[D(i,j)]:C)[wildLn(m,c,n)?1:z&&(!m[n+1+z*BW]||!m[n+z+BW])?2:a&&(!m[n-1-a*BW]||!m[n-a-BW])?4:3]}};
// a stem along points [x, y, width]; a line of single pixels
const wildV=(q,P,C=wildGn)=>{const m=wildN0();for(const [x,y,w] of curve(P,12))q.disc(m,x,y,w||1.1);wildS(q,m,C)},wildN=(q,P,k)=>{for(const [x,y] of curve(P,14))q.set(x,y,k)};
// a sprite written in digits (tones of a material) or letters, x, y is its middle; the outline is worked out once. fl turns it around, un draws only where nothing is yet
const wildSC=new Map(),wildJ=(g,x,y,rows,C,fl=0,un=0)=>{let M=wildSC.get(C);if(!M)wildSC.set(C,M=[new Map(),new Map()]);let s=M[fl?1:0].get(rows);if(!s){const R=rows.split('/'),w=R[0].length,at=(i,j)=>{const r=R[j];return r?C[r[fl?w-1-i:i]]:undefined},O=[],I=[];for(let j=-1;j<=R.length;j++)for(let i=-1;i<=w;i++){const k=at(i,j);if(k){I.push([i,j,k]);continue}const p=at(i-1,j)||at(i,j-1),l=at(i+1,j)||at(i,j+1),o=wildE.get(p||l);if((p||l)&&o!==0)O.push([i,j,p?o||p:mix(o||l,l,.22)])}s=O.concat(I);s.w=w/2;s.h=R.length/2;M[fl?1:0].set(rows,s)}
 x=round(x-s.w);y=round(y-s.h);for(const [i,j,k] of s)if(!un||!g.get(x+i,y+j))g.set(x+i,y+j,k)};
// ---- movement. Tails stretch and shrink a little less than the wind says, so they stay in the picture and never vanish behind a flower
const wildZ=c=>c.len>1?1+(c.len-1)*.3:.5+.5*c.len;
// a way in pixels around the head, given for the two main poses: A flying (wind to the upper left), B diving (wind straight up). What lies between is blended, the end sways and stretches, away from point k0
const wildI=(c,A,B,amp=1.2,k0=0)=>{const t=cl((c.wind+2.6)/1.03,-.12,1),n=A.length-1,x0=lerp(A[k0][0],B[k0][0],t),y0=lerp(A[k0][1],B[k0][1],t);return A.map((p,i)=>{const u=i/n,w=sin(c.ph*.62-u*3)*amp*u,Z=i<k0?1:wildZ(c);return[c.x+x0+(lerp(p[0],B[i][0],t)-x0)*Z-c.wy*w,c.y+y0+(lerp(p[1],B[i][1],t)-y0)*Z+c.wd*w,p[2]]})};
// the point at u on a way through P, sd pixels to its side, and the direction there
let wildO1,wildO2;const wildO=(P,u,sd=0)=>{if(P!==wildO1){wildO1=P;wildO2=curve(P,8)}const Q=wildO2,n=Q.length-1,i=round(cl(u)*n),a=Q[max(0,i-1)],b=Q[min(n,i+1)],d=Math.atan2(b[1]-a[1],b[0]-a[0]);return[Q[i][0]-sin(d)*sd,Q[i][1]+cos(d)*sd,d]};
// petals fold back into the wind when she dives: takes a point in pixels around the head, gives it on the sheet
const wildK=(c,k=.42)=>{const K=cl((c.len-1)/.35)*k;return([x,y])=>{const r=wildHy2(x,y),a=Math.atan2(y,x),b=a+K*sin(c.wind-a);return[c.x+cos(b)*r,c.y+sin(b)*r]}};

// inside an opening (mask h) the edge of the head becomes skin, so that a hood or a fringe can lie on it (down to y1)
const wildSkin=(g,c,h,y1=BW)=>{for(let i=0;i<min(h.length,floor(y1)*BW);i++)if(h[i]&&(!g.c[i]||g.c[i]===c.P.r))g.c[i]=c.P.o};
// her face looks where she flies: how far it has moved from the resting pose, in whole pixels
const wildFc=c=>[floor(.75-(c.wd+.857)*c.r*.22),round(-(c.wy+.5155)*c.r*.24)],wildFo=(c,F)=>{const [x,y]=wildFc(c);return wildM(F.map(([a,b])=>[c.x+a+x,c.y+b+y])).slice()};
// hair: the shape O without the face F, with arcs of light and dark partings
const wildHr=(g,c,O,F,C,L=[],D=[],z=2)=>{const q=wildL(),h=wildFo(c,F);wildSkin(g,c,h,c.y+3);wildS(q,wildX(wildM(wildAll(c,O)),h),C,1,z);for(const l of L){wildN(q,wildAll(c,l),C[4])}for(const l of L)if(l.length>2){const m=wildAll(c,l),k=curve(m,14);for(let i=floor(k.length*.3);i<k.length*.62;i++)q.set(k[i][0],k[i][1],C[5])}for(const l of D)wildN(q,wildAll(c,l),C[1]);wildPut(g,q)};
// a plait along P, n strands laid over each other left and right, z wide; F flowers woven in at [u, kind]
const wildBr=(q,P,n,C,z=1)=>{for(let i=n;i>=0;i--){const [x,y,a]=wildO(P,i/n);for(const e of [1,-1])wildP(q,x-sin(a)*e*1.5*z+cos(a)*3*z,y+cos(a)*e*1.5*z+sin(a)*3*z,a+PI-e*.5,8*z,3*z,C,{f:wildF.round,t:(u,v,l,e,s)=>e?5:s?2:l>-.1?4:3})}};
// a braid along A (flying) or B (diving): T is the curl at its end, F flowers woven in at [u, kind], a bow of grass holds it
const wildPl=(g,c,A,B,T,F,N=6,z=1)=>{const n=A.length-1,P=wildI(c,A,B,1.3),e=P[n],k=c.wind+2.6,cs=cos(k),sn=sin(k),Z=wildZ(c),q=wildL();
  wildU(q,[[e[0],e[1],2.4],...T.map(([x,y],i)=>{const u=(x-A[n][0])*Z,v=(y-A[n][1])*Z;return[e[0]+u*cs-v*sn,e[1]+u*sn+v*cs,[2.4,2,1.6,1.1][i]]})],wildHo,(u,v,l,e,s)=>s||l<-.5?2:l>.3?5:3);wildBr(q,P,N,wildHo,z);wildPut(g,q);
  const [x,y,a]=wildO(P,1),b=wildL();for(const [o,l] of [[1.4,6],[-1.4,6]])wildLf(b,x,y,a+o,l,2,wildLg);wildS(b,wildDi(b,x,y,1.4,1.4),wildPk);wildPut(g,b);for(const [u,i] of F){const [x,y]=wildO(P,u);i?wildJ(g,x,y,...wildPs):wildJ(g,x,y,wildDs,wildDg)}};
// a round shiny bead; h stays free
const wildBd=(q,x,y,r,C,h)=>{const m=wildDi(q,x,y,r,r),c=q.c,[x0,y0,x1,y1]=m.b;if(h)wildX(m,h);wildAd(q.b,m.b);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(!m[n])continue;const X=(i+.5-x)/r,Y=(j+.5-y)/r,a=(X+.36)**2+(Y+.4)**2;c[n]=C[wildLn(m,c,n)?1:a<.09?5:a<.42?4:X*.7+Y>.62?2:3]}};
// a satin bow with a golden clasp, small flowers for meadows and braids
const wildBw=['.554...44../55444.44433/4443gg43333/4433hg33332/.3322.3322./.332...332.',{...wildPk,g:'#ffd257',h:'#fff3b9'}],wildBs=['.44...33./5444g4433/4443g3332/.33...22.',{...wildPk,g:'#ffd257'}],wildBc=['.444.....443./45444...44433/4444.....4433/4433.....3332/.33.......22.',wildLa],wildPs=['.44.33./4443333/44kk332/.333322/..332..',{...wildPy,k:'#6b2147'}],wildLb=['.Rrr../RkrkK./rrrkKk/.k..k.',{...wildAn({_:'#a81d45'},{r:'#f0465f',R:'#ff97a4'}),...wildAn({_:'#5a1f42'},{k:'#6b2149',K:'#7d2f58'})}],wildCs=['4.4.3/.443./44k33/.433./3.3.2',{...wildCn,k:'#7a4fc0'}];
// her basket with strawberries and flowers
const wildBa=['....hhhhhhh..../..hh.......hh../.h....g......h./.h.rRg.gww.gRh./gRrrrRwwwwRrrRg/bBrrrRwywwrrrBb/BBBBBBBBBBBBBBB/.WxxWxxWxxWxxW./.xWWxWWxWWxWWx./.WxxWxxWxxWxxW./..xWWxWWxWWxx..',{...wildAn({_:'#85492a',r:'#b3123a',R:'#b3123a',g:'#2f8558',w:0},{h:'#c98a4e',b:'#bd7b46',B:'#efbb7f',x:'#bd7b47',W:'#e3b070',r:'#f4476b',R:'#ff8fa0',g:'#63c57f'}),w:'#fffaf5',y:'#ffbd3e'}],wildOk='....44.44../..4454444../.4455.4443./35555544333/.3333533322/..33.33.22.',wildDs='.4.4./44544/.5g5./44544/.4.4.',wildDg={...wildDw,g:'#ffbd3f'};
// a loose petal turns as it falls, near and further away; a strawberry brooch for the queen
const wildFl=[['44.43/44443/.4433/..33.','..443/.4443/4443./.4433/..333','..44./.4443/44433/43.33','344../4443./.4443/4433./333..'],['44.43/.443./..3..','.443/443./.333','..4../.443./43.33','443./.443/333.']];
const wildBr2=['.g.g.g./..gGg../.rRrrr./rRryrrs/ryrrrys/.rrrrs./..ryS../...s...',{...wildAn({_:'#a11d45',g:'#2f8558',G:'#2f8558'},{r:'#f5476d',R:'#ff93a8',s:'#d62f57',S:'#d7305a',g:'#58bd76',G:'#8fdc98'}),y:'#fff0b2'}];
// a toadstool brooch, a golden tiara with a pink stone and a small pink blossom
const wildTo=['..rrr../.rRwrr./rwrrwrs/rrrwrss/.ssssS./..cCc../..cCc..',{...wildAn({_:'#a3203c'},{r:'#ee4a5c',R:'#ff8a90',s:'#d2334a',S:'#c12a41'}),w:'#fffaf6',...wildAn({_:'#c98a6a'},{c:'#ffe6cf',C:'#fff6ea'})}],wildTi=['.....5...../....454..../5...4p4...3/4..45p43..3/44.444433.3/.4p444333p./.444443333.',{...wildGo,p:'#ff7fb0'}],wildPb=['.44.33./4454433/.4gg33./4344322/.33.22.',{...wildPk,g:'#ffd257'}];
// butterfly wings: outline, dots in the rim, scallops and veins, along (0..1) and across (-1..1), first the upper, then the lower pair
const wildWs=[{P:[[0,.05],[.28,.34],[.6,.6],[.86,.66],[1.02,.5],[1,.2],[.93,-.1],[.84,-.38],[.66,-.56],[.4,-.46],[.1,-.16]],D:[[.79,.56],[.94,.42],[.93,.17],[.86,-.09],[.77,-.33],[.62,-.47]],N:[[1.02,.33],[.98,.04],[.9,-.24],[.76,-.49]],h:[.58,.02]},
 {P:[[0,.12],[.22,.55],[.55,.78],[.84,.66],[1,.3],[1,-.12],[.86,-.5],[.6,-.7],[.3,-.56],[.06,-.2]],D:[[.74,.6],[.91,.34],[.93,0],[.82,-.35],[.58,-.55]],N:[[.96,.5],[1.03,.1],[.95,-.33],[.74,-.62]],h:[.6,.04]}],
 wildHe=['.p.p./pWpWp/WWkWW/pWWWp/.pWp./..p..',{p:'#6d2c57',W:'#fff3dc',k:'#f4507f'}],wildHs=['.pp.pp./pWWpWWp/pWkkkWp/pWWkWWp/.pWWWp./..pWp../...p...',{p:'#6d2c57',W:'#fff3dc',k:'#f4507f'}];
const wildWg=(g,x,y,a,L,W,k,S,H)=>{const A=cos(a),B=sin(a),at=([u,v])=>[x+A*L*u-B*W*v*k,y+B*L*u+A*W*v*k],q=wildL(),h=q.mask(),m=wildM(S.P.map(at)),D=wildDp;if(!H){for(const p of S.N){const [X,Y]=at(p);q.disc(h,X,Y,1.5,1.5)}wildX(m,h)}
  // how deep a pixel lies inside (2 at the edge): the rim is two pixels wide and three towards the tip, one less on the small wings
  const [x0,y0,x1,y1]=m.b;let F=[];for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if(m[j*BW+i])F.push(j*BW+i);const all=F;for(let d=2;d<6;d++){const R=[],K=[];for(const n of F)(m[n-1]&&m[n+1]&&m[n-BW]&&m[n+BW]?K:R).push(n);for(const n of R){D[n]=d;m[n]=0}F=K}for(const n of F)D[n]=9;
  for(const n of all){const i=n%BW,j=(n-i)/BW,e=D[n],X=i+.5-x,Y=j+.5-y,u=(X*A+Y*B)/L,v=(Y*A-X*B)/W*k,o=.16+u*.62,z=v/o,b=u+.05*cos(z*10);
   q.set(i,j,u>.24&&e<(H||L<28?3:4)+(u>.6)?(e<3&&v>0?'#9a4d7d':'#843c69'):u>.2&&abs(z-round(z*1.6)/1.6)*o*W<.55?'#e76a6c':b<.44?'#ffb7d0':b<.62?'#ff9088':'#ffc190')}
  for(const p of S.D){const [X,Y]=at(p).map(v=>floor(v-.5));for(const [i,j] of H?[[0,0],[1,0]]:[[0,0],[1,0],[0,1],[1,1]])if(D[(Y+j)*BW+X+i]>2)q.set(X+i,Y+j,'#fff3dd')}
  for(const n of all)D[n]=0;wildPut(g,q);if(!H||L>20){const [X,Y]=at(S.h);wildJ(g,X,Y,...(H?wildHe:wildHs))}};
const wildDp=new Uint8Array(BW*BW);
// cherry blossoms, three sizes; a cherry petal with its notch, L long and H half as wide, in bands from the base to the tip; a paper lantern with a bow
const wildSa=['....W.W..../...WWWWW.../.w.WWWWW.w./WWW.WWW.www/WWWWWkWWwww/.WWWkgkWww./...WWkWw.../..WWW.www../..WWW.www../...W...w...','...W.W.../...WWW.../WW.WWW.ww/WWWWkWWww/.WWkgkWw./..WWkWw../.WWW.www./.WW...ww.','.W.W./WWkWw/.kgk./WWkww/.w.w.'],wildSc={...wildAn({_:'#d8709f'},{W:'#fffafb',w:'#ffe0eb'}),k:'#f0699c',g:'#ffcb4a'};
const wildCp=(q,x,y,a,L,H,C)=>{const A=cos(a),B=sin(a),m=wildM([[0,-.22],[.3,-.6],[.6,-1],[.84,-.98],[1,-.56],[.99,-.28],[.86,0],[.99,.28],[1,.56],[.84,.98],[.6,1],[.3,.6],[0,.22]].map(([u,v])=>[x+A*L*u-B*H*v,y+B*L*u+A*H*v]),4),[x0,y0,x1,y1]=m.b,c=q.c;wildAd(q.b,m.b);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(!m[n])continue;const X=i+.5-x,Y=j+.5-y,u=(X*A+Y*B)/L,v=(Y*A-X*B)/H,b=u+.13*v*v;c[n]=wildLn(m,c,n)?C[1]:!m[n-1]||!m[n-BW]?C[5]:abs(v*H)<.55&&u<.66||!m[n+1]||!m[n+BW]?C[2]:b<.5?C[3]:b<.8?C[4]:C[5]}};
const wildLa2=['pp...qq/pPpgpPq/.qq.qq./.rrrrr./Wccccco/ssssssS/Wckckco/Wcgkcco/sssssoS/Wccccco/.rrrrr./...g.../..tTt../..t.t..',{...wildAn({_:'#a8325f'},{p:'#f0598f',P:'#ff9dbd',q:'#d8447c'}),...wildAn({_:'#8f2b55'},{r:'#d8507f'}),...wildAn({_:'#c27a45'},{W:'#fffbe3',c:'#fff1c6',s:'#ffdc9c',S:'#f7bd78',o:'#ffcb88',k:'#ff8fb2',g:'#ffce50'}),...wildAn({_:'#a8386d'},{t:'#ee6a9c',T:'#ff94b9'})}];
const wildAll=(c,L)=>L.map(([x,y,w])=>[c.x+x,c.y+y,w]);
Object.assign(EVO,{
w5:{name:'Acorn baby',lv:5,r:7.4,pal:{r:'#c98a6a',o:'#ffdcc8',l:'#ffe9da',p:'#fff5ec',b:'#ffab9f',m:'#b8604f'},
 under(g,c){const q=wildL(),P=wildI(c,[[2,3,10.4],[-8,5,8.6],[-16,2.4,6],[-22,-4,4],[-22.6,-11,2.8],[-17.6,-14.6,2.2],[-13.6,-11.4,1.8],[-16,-8.4,1.3]],[[2,3,10.4],[-2,-6,8.6],[-5,-13,6],[-9,-19,4],[-8,-25,2.8],[-2,-27,2.2],[.6,-23,1.8],[-3,-21,1.3]],1);
  // the blanket is one big leaf: its tip rolls up behind her
  wildU(q,P,wildMs,(u,v,l,e,s)=>s||l<-.6?2:l>.25?4:3);const k=u=>wildO(P,u);wildN(q,[.26,.36,.46,.56,.66,.74,.82].map(k),'#ecfce0');
  for(const [u,z] of [[.3,5],[.42,3.6],[.54,2.6]])for(const o of [1,-1]){const [x,y,a]=k(u);wildN(q,[[x,y],[x+cos(a+o*.9)*z,y+sin(a+o*.9)*z]],o>0?'#7cc68e':'#dcf6d4')}wildPut(g,q)},
 hair(g,c){const q=wildL(),h=q.disc(q.mask(),c.x+1.5,c.y+1.7,7.2,6.2);wildSkin(g,c,h);
  wildS(q,wildX(wildM(wildAll(c,[[-10.6,-1],[-9,-7],[0,-10],[9.4,-7],[11.6,0],[10.6,7],[6,12],[-3,12.6],[-9,8.6]])),h),wildMs,1,2);wildS(q,wildX(wildM(wildAll(c,[[11.6,-1],[11,7],[6.4,12],[-2.6,12.8],[-6,11],[1,9.4],[6.4,6],[8,1]])),h),wildMs,1,1);wildPut(g,q);wildJ(g,c.x-5.4,c.y+9.6,wildDs,wildDg)},
 top(g,c){const q=wildL(),X=c.x+.6,Y=c.y;wildV(q,wildAll(c,[[.6,-15,1.5],[-.2,-19,1.3],[-2.6,-21,1.1]]),wildAc);
  // the cup with its little scales, and a smooth rim
  const m=wildM(wildAll(c,[[-12,-5.6],[-11.4,-10.4],[-6,-15.4],[1,-16.8],[8,-15],[12.6,-10],[13.2,-5],[7,-4],[-6,-4]]));wildS(q,m,wildAc,1,2);const [x0,y0,x1,y1]=m.b;
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(!m[n])continue;const a=i-floor(X),y=j-floor(Y)+40-round(a*a*.018),p=(a+y+200)%5,r=(a-y+200)%5,l=-(a/13+(j-Y+10)/8);q.c[n]=wildAc[!p||!r?(l>.55?2:1):p===1&&r===1||p===1&&r===4?(l>-.3?5:4):l<-1?2:l>.5?4:3]}
  wildS(q,wildM(wildAll(c,[[-13.4,-6.8],[-12.6,-8.2],[-6,-6.8],[1,-6.2],[8,-6.6],[13,-7.8],[14,-6],[12.6,-4],[7,-3],[0,-2.6],[-7,-3],[-12.4,-4.4]])),wildAc,1,1);wildPut(g,q);wildJ(g,c.x+5.6,c.y-21.4+(sin(c.ph*.7)>.4?-1:0),wildOk,wildGn);wildJ(g,c.x+9.4,c.y-6.4,...wildBs)}},
w10:{name:'Raspberry girl',lv:10,r:8.6,pal:{r:'#d9808f',o:'#ffd3d2',l:'#ffe5e1',p:'#fff5f0',b:'#ff9db0',m:'#c23a66'},
 under(g,c){const q=wildL(),Z=wildZ(c),D=13.2*min(1,Z+.12),X=c.x+c.wd*D,Y=c.y+c.wy*D,sp=c.len>1?.33:.43,t=(u,v,l,e,s,d)=>u<.46||s||l<-.62?2:abs(d)<.5&&u<.66?2:e?5:4;
  // her skirt is one big daisy with a golden waist
  for(const o of [.5,0])for(const j of [3,-3,2,-2,1,-1,0].map(j=>j+(j>0?-o:o)*(j?1:0)).filter(j=>!o||j))wildP(q,X,Y,c.wind+j*sp+sin(c.ph*.6+j*2)*.035,(o?17.4:18.8)*(.4+.6*Z)-abs(j)*.2,4.1,wildDw,{t});
  wildS(q,wildDi(q,X,Y,8.2,8.2),wildGo,1,2);for(let i=0;i<30;i++){const a=i*2.4,d=1.44*Math.sqrt(i+.5);q.set(X+cos(a)*d,Y+sin(a)*d,i%2?'#e39a2e':'#fffbe2')}wildPut(g,q)},
 hair(g,c){const q=wildL(),h=q.disc(q.mask(),c.x+1.9,c.y+2.7,7.7,6.9),w=sin(c.ph*.6)*.06,X=c.x+1.7,Y=c.y+2;wildSkin(g,c,h,Y);
  // leaf sprouts for pigtails
  for(const [k,x,L] of [[-1,-11,10.4],[1,11.4,9.4]])for(const o of [-.66,.66,0])wildLf(q,c.x+x,c.y-8.4,(k<0?-2.4:-.76)+o+w*k,o?L*.8:L,3.1);
  // a bob of round shiny beads
  for(let i=0;i<9;i++){const a=PI*1.06+i*PI*.88/8;wildBd(q,X+cos(a)*13.4,Y+sin(a)*14.4,3.5-abs(i-4)*.1,wildRb,h)}
  for(const i of [0,9,1,8,2,7,3,6,4,5]){const a=PI*.8+i*PI*1.4/9;wildBd(q,X+cos(a)*(i<5?11.4:11),Y+sin(a)*10.6,3.5-abs(i-4.5)*.1,wildRb,h)}wildPut(g,q);for(const x of [-10.4,12])wildJ(g,c.x+x,c.y-8.4,wildDs,wildDg)}},
w18:{name:'Little red hood',lv:18,r:9.4,pal:{r:'#d08a74',o:'#ffd9c6',l:'#ffe9dc',p:'#fff6ee',b:'#ffa295',m:'#b8483f'},
 under(g,c){const A=wildI(c,[[-4,-10],[-9.6,-14.6],[-13.2,-21],[-12.4,-29.6]],[[8,-6],[10,-14],[9,-22],[12,-29]],2),B=wildI(c,[[-5,11],[-17,8.6],[-26,1],[-30.6,-12]],[[-8,-6],[-11,-14],[-9,-22],[-13,-29]],2),q=wildL(),wv=(u,v)=>sin(v*9+u*3.4-c.ph*.3)+(v<.5?.5-v:-.9*(v-.5));
  // the cape flies far behind her, with lace along the hem
  wildH(q,A,B,wildRe,(u,v)=>{if(u>.9){const f=(v*7)%1;return u>.985-.07*(1-princessSc(v,7))?undefined:abs(f-.5)<.14&&u>.92&&u<.955?'#f3c0c9':u<.915?'#f8d9dd':'#fff6f2'}const k=wv(u,v);return k>.9?5:k>.45?4:k>-.5?3:k>-1?2:1},v=>1+.05*sin(v*8+c.ph*.5),2);wildPut(g,q)},
 hair(g,c){const X=c.x+1.2,Y=c.y+.9,h=g.disc(g.mask(),X,Y,10.6,10.8);
  // honey-brown bangs, then the hood around them
  wildHr(g,c,[[-9.4,9],[-10.6,2],[-9,-5.6],[-3,-10],[4,-10.2],[10.4,-6],[12.6,1],[11.4,8.6],[2,4]],[[-7,12],[-6.8,5],[-5.6,.4],[-2.8,-2.6],[.8,-4.2],[2.6,-5.8],[4.4,-4],[7.4,-2],[9.4,1.4],[9.8,7],[8,12]],wildHb,[[[-8.2,0],[-6.6,-4],[-3,-6.8]],[[4.4,-7.6],[7.8,-5.4],[10,-1.8]]],[[[2.4,-9.4],[2.6,-6.2]]],1);
  const q=wildL();wildS(q,wildX(wildM(wildAll(c,[[-7.6,12],[-12.8,6.6],[-14,-1],[-12.6,-8],[-9.4,-13.4],[-10.4,-17.6],[-12.4,-21],[-7,-18.6],[-2,-15.6],[4,-14.4],[9.8,-10.6],[13.6,-4],[14,4],[11.4,10],[6,13],[-2,13.4]])),h),wildRe,1,2);wildN(q,wildAll(c,[[-12,-2],[-10.4,-8],[-6,-12.4]]),'#ffb1ab');wildN(q,wildAll(c,[[-10,-14.8],[-7.4,-13.8],[-4,-13.8]]),'#cc2f47');
  // a frill of lace along its edge
  for(let i=0;i<=24;i++){const a=PI*.8+i*PI*1.4/24;q.fill(wildDi(q,X+cos(a)*10.9,Y+sin(a)*11.1,1.05,1.05),'#fff6f2')}for(let i=0;i<24;i++){const a=PI*.83+i*PI*1.4/24;q.set(X+cos(a)*11.5,Y+sin(a)*11.7,'#f3b9c2')}wildPut(g,q)},
 over(g,c){const w=sin(c.ph*.6),q=wildL();for(const i of [0,7,1,6,2,5,3,4]){const a=PI*.2+i*PI*.6/7;q.fill(wildDi(q,c.x+1+cos(a)*11.2,c.y+.6+sin(a)*11.2,2.1,2.1),'#fff6f2');q.set(c.x+1+cos(a)*11.8,c.y+.6+sin(a)*11.8,'#f3b9c2')}wildPut(g,q);
  wildJ(g,c.x+1.6,c.y+12.4,...wildBw);wildJ(g,c.x-18+w*.7,c.y+9+abs(w)*.3,...wildBa)}},
w25:{name:'Meadow maiden',lv:25,r:10,pal:{r:'#cf9468',o:'#ffdfc0',l:'#ffecd6',p:'#fff8ec',b:'#ffab94',m:'#b5653c'},
 under(g,c){const w=sin(c.ph*.6),A=wildI(c,[[2,-8],[-6,-13],[-13,-15.6],[-20,-18]],[[7,-5],[10,-12],[11.6,-17],[13,-22.4]],1.4),B=wildI(c,[[-6,7],[-13,8],[-19.6,6],[-25,3]],[[-7,-5],[-10,-12],[-11.6,-17],[-13,-22.4]],1.4),q=wildL();
  // petals for a hem, pink and cream in turn, then the rolling meadow on top
  const at=(u,v)=>{const a=wildO(A,u),b=wildO(B,u);return[lerp(a[0],b[0],v)+c.wd*14*v*(1-v)*u,lerp(a[1],b[1],v)+c.wy*14*v*(1-v)*u]};
  for(const i of [0,6,1,5,2,4,3]){const v=(i+.5)/7,[x,y]=at(.84,v);wildP(q,x,y,c.wind+(v-.5)*1.1+w*.04,9.6,3.9,i%2?wildPk:wildLa,{t:(u,v,l,e,s)=>e?5:s||l<-.6?2:l>.2?4:3})}wildPut(g,q);
  const m=wildL();wildH(m,A,B,wildGn,(u,v)=>{const h=u+.05*sin(v*7+1.4)+.02*sin(v*16);return h<.5?'#dff5a8':h<.56?'#f4fdd6':h<.75?'#b8f0b0':h<.81?'#e4fbd4':'#8cdd97'},()=>1,3.5);wildPut(g,m);
  for(const [u,v,k] of [[.6,.3,0],[.9,.3,1],[.86,.66,2]]){const [x,y]=at(u,v);k===1?wildJ(g,x,y,...wildPs):k===2?wildJ(g,x,y,...wildCs):wildJ(g,x,y,wildDs,wildDg)}for(const [u,v,k] of [[.76,.48,'#ffd257'],[.78,.12,'#ffd257']]){const [x,y]=at(u,v);g.rect(x,y,2,1,k)}{const [x,y]=at(.56,.68);wildJ(g,x,y,...wildLb)}
  // the far braid flies up behind her
  wildPl(g,c,[[5,-9],[-2,-17],[-10.6,-21.4],[-19,-25]],[[9.6,-7],[12.4,-12],[11.4,-17],[12,-21.6]],[[-23.4,-27.6],[-27.4,-26.2],[-27.4,-22.4],[-24.4,-22.2]],[[.62,0]],6,.86)},
 hair(g,c){wildHr(g,c,[[-11,8],[-12.2,0],[-10.6,-7.6],[-5,-12.6],[3,-13.2],[10,-10],[13,-3],[12.4,5],[10.6,8],[2,5]],[[-7.4,13],[-7.6,5],[-6.8,0],[-3,-3.4],[-.4,-6],[3,-3.6],[7.6,-1.6],[10.2,2],[10.6,8],[8,13]],wildHo,[[[-9.6,1],[-9,-4.4],[-6,-8.4]],[[3.4,-10.8],[8,-8.6],[11,-3.4]]],[[[-1,-12.4],[-.4,-6.6]]],1);
  // the near braid sweeps past her skirt
  wildPl(g,c,[[-10.8,4.4],[-14.6,9],[-20.4,10],[-25.4,7.2]],[[-13,2],[-15.4,-4],[-15.6,-11],[-14.6,-17]],[[-28.6,4.2],[-29.4,.4],[-26.6,-1.2],[-24.8,1]],[[.52,1]],5,.84)},
 over(g,c){const q=wildL();for(const i of [0,5,1,4,2,3]){const a=PI*.27+i*PI*.44/5;q.fill(wildDi(q,c.x+1+cos(a)*10.2,c.y+.8+sin(a)*10.2,1.7,1.7),'#fff6f2');q.set(c.x+1+cos(a)*10.9,c.y+.8+sin(a)*10.9,'#f3b9c2')}wildPut(g,q);wildJ(g,c.x+1.4,c.y+12,'4.3/333/.2.',wildGo)},
 top(g,c){const q=wildL(),R=i=>{const a=-PI/2+.1+(i-2)*.5;return[c.x+.8+cos(a)*10.4,c.y+.4+sin(a)*10.8,a]};
  // a satin band with clover on it, and a bow
  wildV(q,[-.6,.6,1.8,3,4].map(i=>{const [x,y]=R(i);return[x,y,1.3]}),wildPk);wildPut(g,q);for(const i of [-.2,1.05,2.3])wildJ(g,...R(i).slice(0,2),'44.33/44433/.454./43333/33.32',wildGn);wildJ(g,c.x+11.4,c.y-7,...wildBw)}},
w31:{name:'Fawn princess',lv:31,r:10.2,pal:{r:'#c98f6e',o:'#ffddc4',l:'#ffebda',p:'#fff7ee',b:'#ffab9c',m:'#a85a44'},
 under(g,c){const lp=(A,B,z)=>(u,v)=>{const a=wildO(A,u),b=wildO(B,u);return[lerp(a[0],b[0],v)+c.wd*z*4*v*(1-v)*u,lerp(a[1],b[1],v)+c.wy*z*4*v*(1-v)*u]};
  // a pink ball gown with cream lace and a golden seam
  const G1=wildI(c,[[-3,-6],[-12,-8],[-20,-8],[-26,-8]],[[9,-4],[11,-13],[12,-21],[13,-27.4]],1.2),G2=wildI(c,[[-4,10],[-13,12.6],[-20.6,12.2],[-27,10]],[[-7,-4],[-10,-13],[-11.6,-20],[-13,-27.4]],1.2),q=wildL();
  wildH(q,G1,G2,wildPk,(u,v)=>{const n=(v*5)%1,z=1-.06*(1-princessSc(v,5));if(u>z)return undefined;if(u>.79)return u<.825?'#ffd257':u<.93&&abs(n-.5)<.14?'#f8c9d4':'#fff6f2';const f=sin(v*15+u*2);return f>.5?4:f<-.6?2:3},()=>1,4);wildPut(g,q);
  // the cloak: caramel with white spots and a fluffy edge
  const A=wildI(c,[[6,-9],[-4,-19],[-13,-24.6],[-22.6,-27.4]],[[11,-6],[13,-12],[14,-16],[15,-20]],1.2),B=wildI(c,[[-9,3],[-16,1],[-22.4,-2],[-28.6,-7]],[[-9,-4],[-12,-12],[-13.6,-16],[-15,-20]],1.2),k=wildL(),at=lp(A,B,2.5);
  wildH(k,A,B,wildCa,(u,v)=>{const f=sin(v*7+u*2.2-.2);return v<.06?5:f>.8?4:f>-.75?3:2},()=>1,2.5);
  for(const [u,v,n] of [[.5,.14,1],[.44,.4,0],[.66,.36,1],[.56,.62,0],[.74,.62,1],[.78,.13,1],[.86,.42,0],[.84,.84,0],[.62,.86,0]]){const [x,y]=at(u,v);if(n){k.rect(x-1,y-1.5,2,3,'#fffaf1');k.rect(x-1.5,y-1,3,2,'#fffaf1')}else k.rect(x-1,y-1,2,1,'#fffaf1')}wildPut(g,k);
  const e=wildL();for(let i=0;i<=11;i++){const [x,y]=at(1,1-i/11);e.fill(wildDi(e,x,y,1.7,1.7),i%2?'#fffdf7':'#fffaf1')}for(let i=0;i<6;i++){const [x,y]=at(.5+i*.09,1);e.fill(wildDi(e,x,y,1.4,1.4),'#fffaf1')}wildPut(g,e)},
 hair(g,c){const w=sin(c.ph*.5)*.05,q=wildL();
  // soft ears, pink inside
  for(const [x,a,L] of [[-9.6,-3.06,12],[11,-.2,9.6]]){const b=a+(x<0?w:-w);wildP(q,c.x+x,c.y-4.4,b,L,4.7,wildCa,{f:wildF.leaf,t:(u,v,l,e,s)=>e?4:s?2:3});wildP(q,c.x+x+cos(b)*2,c.y-4+sin(b)*2,b,L*.7,2.7,wildPk,{f:wildF.leaf,t:(u,v,l,e,s)=>s?3:4})}wildPut(g,q);
  wildHr(g,c,[[-8.4,11.4],[-12,11.4],[-14.8,8.6],[-12.8,5],[-12.4,-1],[-10.4,-7.6],[-4.6,-12.4],[3,-13],[10,-9.8],[13.6,-3],[14.2,4.6],[16,8.6],[13,11.4],[9.6,11.4],[2,5]],[[-7,13],[-7,5],[-6.4,-.4],[-3.4,-3.4],[1.4,-4.4],[4.4,-6.2],[7.4,-2.8],[11,1.4],[11,7],[8.6,13]],wildCh,[[[-11,3],[-10,-2.6],[-6.4,-7]],[[6.6,-7.6],[10,-4.6],[11.8,1]]],[[[4.6,-10.6],[4.4,-6.8]],[[-9.6,9.4],[-9.8,5],[-8.8,1]],[[12.4,9.4],[12.4,6],[12,3]]],1)},
 over(g,c){const q=wildL(),w=sin(c.ph*.6)*.04;
  // a collar of fern, a pink bow and a toadstool for a brooch
  for(const k of [-1,1])for(const [a,L] of [[.78,8.6],[.28,9.6]])wildP(q,c.x+1+k*4.6,c.y+10.2,k<0?PI-a+w:a-w,L,3.1,wildGn,{f:wildF.fern,b:-k*.03,t:(u,v,l,e,s,z)=>abs(z)<.6?5:l>0?4:3});wildPut(g,q);
  wildJ(g,c.x+1.4,c.y+12.4,'.4444.......4443./455444.....444433/554443.....443332/444433.....433322/.3332.......3322./..32.........22..',wildPk);wildJ(g,c.x+1.6,c.y+12.2,...wildTo)},
 top(g,c){const q=wildL(),X=c.x+1.4,Y=c.y;
  // two velvet antler buds and a golden tiara between them
  for(const k of [-1,1]){wildV(q,[[X+k*7,Y-10,1.9],[X+k*8,Y-15,1.8],[X+k*7.6,Y-19.6,1.5]],wildAt);wildV(q,[[X+k*8,Y-14.6,1.5],[X+k*10.8,Y-16,1.4],[X+k*11.6,Y-18,1.2]],wildAt)}wildPut(g,q);wildJ(g,X,Y-17,...wildTi);
  // a wreath of small flowers
  const l=wildL();for(const [t,o,L] of [[1.1,-1.3,5],[1.13,.5,5],[1.25,.9,4.6],[1.42,-.9,4.6],[1.58,.9,4.6],[1.75,-.9,4.6],[1.87,-.5,5],[1.9,1.3,5]]){const a=PI*t;wildLf(l,X+cos(a)*11,Y+.6+sin(a)*11.4,a+o,L,1.7)}wildPut(g,l);for(const i of [1,3,0,4,2]){const a=PI*1.17+i*PI*.66/4,x=X+cos(a)*11.6,y=Y+.6+sin(a)*12;i%2?wildJ(g,x,y,...wildPb):wildJ(g,x,y,wildDs,wildDg)}}},
w37:{name:'Butterfly fairy',lv:37,r:10.4,pal:{r:'#c9809a',o:'#ffd8d6',l:'#ffe8e4',p:'#fff6f1',b:'#ff9fae',m:'#a8325f'},
 wings(g,c){const t=cl((c.wind+2.6)/1.03,-.12,1),f=sin(c.ph*.6),Z=min(1,wildZ(c))*.4+.6-.17*max(0,t);
  for(const [x,y,a,b,L,W,k,n] of [[7,4,.36,-.5,11.6,9.2,-1,1],[5.4,-2,-1.06,-1.25,25.4,11.6,-1,0],[-5,1,3.08,3.9,25,13.4,1,1],[-3,-2,-2.56,-2.05,31,17.4,1,0]])wildWg(g,c.x+x,c.y+y,lerp(a,b,t)+f*.03*k,L*Z,W*Z*(1+f*.05),k,wildWs[n],k<0)},
 under(g,c){const q=wildL(),w=sin(c.ph*.6),K=wildK(c),z=1-.2*cl((c.wind+2.6)/1.03);
  // a gown of frilly poppy petals
  for(const [a,L,H] of [[.5,12.8,5],[2.78,18,5.8],[1,12.6,5.6],[2.24,12.6,5.6],[1.6,12.6,6.4]]){const [x,y]=K([cos(a)*3,1+sin(a)*3]),[X,Y]=K([cos(a)*L*z,1+sin(a)*L*z]);wildP(q,x,y,Math.atan2(Y-y,X-x)+w*.03,L*z,H,wildMk,{t:(u,v,l,e,s)=>e||u>.9?5:s||l<-.6?2:l>.3?4:3})}for(const a of [.62,1.1,1.62,2.12,2.6])for(const r of [11.6,12.6]){const [x,y]=K([cos(a)*r*z,1+sin(a)*r*z]);q.set(x,y,'#a02a5c')}wildPut(g,q)},
 hair(g,c){
  // a short curly bob
  wildHr(g,c,[[-7.6,5.6],[-10.6,8],[-14.4,6.6],[-15,2.8],[-13,-1],[-12.6,-6],[-8.4,-11],[-2,-13.4],[4,-13.4],[10,-10.6],[13.6,-5.4],[13.8,-1],[16,2.6],[15.4,6.6],[11.6,8],[9.6,5],[2,5]],[[-7,13],[-7.4,5],[-6,.4],[-2,-2.4],[3,-4],[6.4,-6],[8.8,-1.8],[10.6,3],[10.6,8],[8.6,13]],wildPh,[[[-12.4,3],[-10.8,-3],[-6.4,-8.6]],[[8,-8.4],[11,-5],[12.6,1]]],[[[6.8,-11],[6.4,-6.6]],[[-9.4,6],[-11.6,4.6],[-11,2]],[[11.4,6],[13.2,4.4],[12.6,2]]],1)},
 over(g,c){wildJ(g,c.x+1.4,c.y+12.6,...wildBc);wildJ(g,c.x+1.4,c.y+12.6,'4.3/333/.2.',wildGo)},
 top(g,c){const w=sin(c.ph*.6)*.6,X=c.x+1.4,Y=c.y,q=wildL();
  // curled feelers with golden beads
  for(const k of [-1,1])wildV(q,[[X+k*2,Y-12,1],[X+k*2.2,Y-18,1],[X+k*3.6+w,Y-23,1],[X+k*6.4+w,Y-24.4,1],[X+k*7.6+w,Y-22,1]],wildRm);wildPut(g,q);for(const k of [-1,1])wildJ(g,X+k*7+w,Y-21.4,'.4./433/.3.',wildGo);
  const l=wildL();for(const [x,y,a] of [[-8.6,-5,2.5],[-7.6,-8.6,-2.4],[1.2,-10,-.5]])wildLf(l,c.x+x,c.y+y,a,5.4,1.8);wildPut(g,l);wildJ(g,c.x-6.6,c.y-6.8,...wildPs);wildJ(g,c.x-1.4,c.y-10,wildDs,wildDg)}},
w43:{name:'Blossom queen',lv:43,r:10.6,pal:{r:'#d98aa6',o:'#ffdbe4',l:'#ffeaef',p:'#fff8f6',b:'#ffa5bd',m:'#b8456f'},
 under(g,c){const w=sin(c.ph*.6),q=wildL(),t=cl((c.wind+2.6)/1.03,-.12,1),Z=wildZ(c),V=wildI(c,[[-25.6,-11],[-27,-18],[-23,-25],[-14,-28.4]],[[-12,-20],[-13,-24],[-10,-28],[-3,-30]],1);
  // petals let go of her train and drift away
  for(const i of [0,1,2,3]){const u=fr(i/4+c.ph*.005),[x,y]=wildO(V,u,sin(c.ph*.2+i*2)*1.4),n=floor(c.ph*.16+i*1.4)%4;wildJ(g,x,y,wildFl[u<.6?0:1][n],i%2?wildPk:wildBl)}
  // the train: long cherry petals, pale behind and rose in front
  const F=(a,L,H,C)=>{const b=lerp(a,4.71+(a-3.1)*.5,t)+w*.02;wildCp(q,c.x-3+cos(b)*4,c.y+1+sin(b)*4,b,L*Z,H,C)};
  for(const [a,L] of [[3.6,24],[2.68,18.6],[3.28,25.4],[2.94,24.6]])F(a,L,6,wildTr);for(const [a,L] of [[3.46,17.4],[2.72,15],[3.08,19]])F(a,L,5.4,wildRo);wildPut(g,q);
  // the back of the cloud
  const f=wildL();for(const [x,y,r] of [[-15,-3,4.6],[-15.4,-10.6,5.4],[-9.6,-17,5.4],[-8,-8,8]])wildS(f,wildDi(f,c.x+x,c.y+y+w*.4,r,r),wildHk,1,2);wildPut(g,f)},
 hair(g,c){const q=wildL(),h=wildFo(c,[[-6,13],[-7.6,6],[-7,1],[-5,-3],[-1.6,-4.6],[.8,-3.4],[3.6,-5.4],[7.6,-4],[10.6,.6],[11,6],[9,13]]);wildSkin(g,c,h,c.y+4);
  // hair like a cloud of cherry blossom
  for(const [x,y,r] of [[-10.4,-6.4,7],[11.6,-6,6.4],[1,-10.4,8],[-11.6,4.4,4.8],[13,4.4,4.2]])wildS(q,wildX(wildDi(q,c.x+x,c.y+y,r,r),h),wildHk,2,2);wildPut(g,q);
  for(const [x,y,z] of [[-10.4,-5,0],[11,-5.6,1]])wildJ(g,c.x+x,c.y+y,wildSa[z],wildSc)},
 over(g,c){const q=wildL();for(const i of [0,5,1,4,2,3]){const a=PI*.2+i*PI*.6/5;wildP(q,c.x+1+cos(a)*8.8,c.y+.8+sin(a)*8.8,a,5.8,2.7,wildCb)}wildPut(g,q);wildJ(g,c.x+1.4,c.y+12,...wildBr2)},
 top(g,c){const w=sin(c.ph*.6),q=wildL(),X=c.x+1,Y=c.y,T=[[-9.6,-12,-13.4,-19.6],[9.4,-12,12.4,-20],[-5,-15,-7.6,-23.4],[5,-15,7.4,-23.4],[0,-16,0,-26]];
  // a crown of thin rosewood twigs with a bud on every point, and a branch for her lantern
  for(const [x,y,X1,Y1] of T){const P=[[X+x,Y+y],[X+x+(X1-x)*.8,Y+y+(Y1-y)*.45],[X+X1*.94,Y+Y1]];wildN(q,P,'#d59a86');wildN(q,P.map(([a,b])=>[a+1,b]),'#c07f70')}
  wildV(q,[[X-11,Y-11.4,1.3],[X-5.4,Y-15,1.4],[X,Y-16.2,1.4],[X+5.4,Y-15,1.4],[X+11,Y-11.8,1.3]],wildRw);wildV(q,[[X+10,Y-12.6,1.1],[X+14,Y-14,1.1],[X+17,Y-16.4,1]],wildRw);wildPut(g,q);
  for(const [,,x,y] of T)wildJ(g,X+x*.94+.5,Y+y-1,x?'.44./4443/3332/.32.':'..4../.443./44433/43332/.332.',wildPk);wildJ(g,X,Y-15.8,wildSa[1],wildSc);for(const x of [-8,8])wildJ(g,X+x,Y-13.4,wildSa[2],wildSc);
  g.rect(X+15,Y-13,1,8,'#a9645c');wildJ(g,X+15+w*.6,Y+2.6,...wildLa2)}}
});
// ======== the choco line: from a cupcake baby to the chocolate queen. Tools of the fairy tale (kit_princess.js) do the cloth and the hair ========
// tones: e line, d line inside, s shade, h colour, l light, L glint
const chocoBRO={e:'#6b3722',d:'#84482c',s:'#8f4f31',h:'#aa6a45',l:'#cf9168',L:'#f8dcbc'},
 chocoCRE={e:'#d99c86',d:'#efc4ae',s:'#ffe2cd',h:'#fff5e8',l:'#ffffff',L:'#ffffff'},
 chocoMIN={e:'#3f9f86',d:'#6cc7ad',s:'#93dfc6',h:'#bdf0de',l:'#e2fff5',w:'#ffffff'},
 chocoSKI={r:'#d98a7c',o:'#ffd9cb',l:'#ffe8dd',p:'#fff4ec',b:'#ffa3a6',m:'#c85a66'};
// no single pixels that stick out, no single holes, no square corners
const chocoTidy=(g,m)=>{const b=m.b,w=BW,y0=max(2,b[1]),y1=min(w-3,b[3]),x0=max(2,b[0]),x1=min(w-3,b[2]),R=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const n=y*w+x,k=m[n-1]+m[n+1]+m[n-w]+m[n+w];if(m[n]?k<2:k>3)m[n]=m[n]?0:1}
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const n=y*w+x;if(!m[n]||m[n-1]+m[n+1]!==1||m[n-w]+m[n+w]!==1)continue;const h=m[n+1]?1:-1,v=m[n+w]?w:-w;if(!m[n+h-v]&&!m[n+v-h]&&m[n+h+v]&&m[n+2*h]&&m[n+2*v])R.push(n)}for(const n of R)m[n]=0;return m};
// 0 when she flies along, 1 when she dives and everything streams up
const chocoU=c=>cl((c.wind+2.6)/1.03),
// a heap of puffs from back to front, [x, y, r, tones]: every puff has its own shade, one line runs around the heap, thin threads run through it
chocoPuffs=(g,L)=>{const w=BW,A=g.mask(),O=new Uint8Array(w*w),N=L.map(([x,y,r,C],i)=>[floor(x)+.5,floor(y)+.5,max(1.5,floor(r)+.5),C]);N.forEach(([x,y,r],k)=>{g.disc(A,x,y,r);for(let j=floor(y-r);j<=y+r;j++)for(let i=floor(x-r);i<=x+r;i++)if(i>=0&&j>=0&&i<w&&j<w&&(i+.5-x)**2+(j+.5-y)**2<=r*r)O[j*w+i]=k+1});
 const d=g.dist(A),b=A.b;for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const n=j*w+i,k=O[n];if(!k)continue;const [x,y,r,C]=N[k-1],a=i+.5-x,q=j+.5-y,R=r*r;if(d[n]<=1){g.c[n]=C.e;continue}
  const z=a*a+q*q,o=r>4?1.7:1.1;g.c[n]=(a+o)**2+(q+o)**2>R?(z>(r-1.1)**2&&(O[n+1]!==k||O[n+w]!==k)?C.d:C.s):r>3&&(a-1.4)**2+(q-1.4)**2>R?C.l:C.h}
 for(const [x,y,r,C] of N)if(r>4)for(const [f,s,e,k] of [[.52,-2.7,-1.1,C.l],[.24,-.4,1.6,C.s]])for(let t=s;t<e;t+=.16){const X=x+cos(t)*r*f,Y=y+sin(t)*r*f,n=floor(Y)*w+floor(X);if(O[n]&&N[O[n]-1][0]===x&&d[n]>1)g.c[n]=k}};
// a sprite whose lower rows, from row y0 on, sway from side to side
const chocoSway=(g,c,x,y,rows,C,y0,amp=1)=>rows.split('/').forEach((r,j)=>rowsG(g,x+(j>y0?round(sin(c.ph*.9-(j-y0)*.22)*amp*cl((j-y0)/7)):0),y+j,r,C));
// a satin ribbon along points: it turns over between the shares b, shows its other side there, and ends in a swallow's tail. C = [line, back, colour, light]
const chocoRib=(g,P,w,C,b=[.34,.56],cut=.1)=>{const V=curve(P,14),N=V.length-1,m=g.mask(),n=BW*BW,U=new Float32Array(n),S=new Float32Array(n);for(let i=0;i<=N;i++){const a=V[max(0,i-1)],e=V[min(N,i+1)],dx=e[0]-a[0],dy=e[1]-a[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l,sg=nx*-.45+ny*-.9>=0?1:-1,u=i/N,z=u+.02,k=min(abs(z-b[0]),abs(z-b[1])),W0=w*(k<.05?.5+k*10:1)*(u<.1?.6+u*4:1);
  for(let j=-W0;j<=W0;j+=.4){if(u>1-cut&&abs(j)<W0*(u-1+cut)/cut)continue;const X=floor(V[i][0]+nx*j),Y=floor(V[i][1]+ny*j);if(X<1||Y<1||X>BW-2||Y>BW-2)continue;const q=Y*BW+X;m[q]=1;U[q]=u;S[q]=j/w*sg;g.grow(m,X,Y,X,Y)}}
 chocoTidy(g,m);const d=g.dist(m),B=m.b;for(let y=B[1];y<=B[3];y++)for(let x=B[0];x<=B[2];x++){const q=y*BW+x;if(m[q])g.c[q]=d[q]<=1?C[0]:U[q]>b[0]&&U[q]<b[1]?C[1]:S[q]>.3?C[3]:S[q]<-.45?C[1]:C[2]}};
// a dot of k by k pixels, only where there is something already
const chocoDot=(g,x,y,k,n=2)=>{x=floor(x);y=floor(y);for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(g.get(x+i,y+j))g.set(x+i,y+j,k)};
// a sprite whose peak nods: the first rows move, the last ones stand still
const chocoTop=(g,c,x,y,rows,C,k=1)=>{const R=rows.split('/'),n=R.length;R.forEach((r,j)=>rowsG(g,x+round(sin(c.ph*.8)*k*cl(1-j/(n*.55))),y+j,r,C))};
// 5: a baby in a pleated paper cup, a swirl of cream is her bonnet
EVO.c5={name:'Cupcake baby',lv:5,r:7.4,pal:chocoSKI,
 under(g,c){const C=chocoMIN,o={L:21,A:1.7,M:15},z=v=>abs(((v*3+99.6)%1)*2-1),mid=u=>u*(u*4.4-3.4),W0=u=>10-2.2*max(0,u)**1.6,at=(u,s)=>(s-mid(u))/W0(u);
  // one corner of the paper has come loose and flies behind her
  princessCloth(g,c,{...o,e:C.e},(u,s)=>{const v=at(u,s);return u>-.1&&abs(v)<=1&&u<=1.1-.5*abs(v-.3)**1.4-.08*z(v)},(u,s,d)=>{const v=at(u,s),f=(v*3+99.1)%1;return f<.2?C.s:v<-.5?f<.6?C.h:C.s:f<.66?C.l:C.h});
  const X=princessX(c,21,1.7);for(const [p,s] of [[21.4,3.6],[17,.4],[17.6,6.4],[13,4.4],[16.6,-6],[12,-3.4]]){const [x,y]=X([[p,s]])[0];chocoDot(g,x-1,y-1,C.w)}
  // the back of the cup
  princessPoly(g,[[32,50],[33.4,47.4],[36,46],[40,44.6],[47,44],[54,44.6],[58,46],[60,47.6],[61,50],[54,55],[40,55]],C.e,C.d)},
 hair(g,c){rowsG(g,31,33,[
  '...........eeeeeeeeee..........',
  '........eeehhhshhhhhheee.......',
  '......eelllhhshhhhhhshhhee.....',
  '.....ellllhhshhhhhhhhshhhhe....',
  '....ellllhhshhhhhhhhhhshhhse...',
  '...elllLlhshhhhhhhhhhhhshhsse..',
  '...ellLlhhshhhhssssshhhshhsse..',
  '..ellLlhhshhssddeeeddsshshhsse.',
  '..elllhhhshsdee.....eedshhhsse.',
  '.elllhhhhssde.........edshhsse.',
  '.elllhhhhsse..........esshhhsse',
  '.ellhhhhhse............esshhsse',
  '.elhhhhhsse............eshhhsse',
  '.elhhhhhse.............eshhhsse',
  '.eshhhhsse.............eshhssse',
  '..eesssee...............eessse.'].join('/'),chocoCRE)},
 over(g,c){rowsG(g,31,46,[
  '...............................',
  '...............................',
  '...............................',
  '...............................',
  '...............................',
  '...ee.....................ee...',
  '...ele...................ewe...',
  '...elheeee..ee..ee..eee.ewwe...',
  '...elwwswweelleehweehlheshse...',
  '...ehwwshlhshwwsllhswwhdhhe....',
  '....elhhhlhshwwsllhswwsdhse....',
  '....elhhswwhhlhsllhslhsdwwe....',
  '....ehlhswwhhlhswwhslhsswe.....',
  '.....elhslhhhlhswwhslhdhse.....',
  '......eehhlhslhslhhhlheee......',
  '........eeeeeeeeeeeeee.........'].join('/'),chocoMIN);rowsG(g,44,54,'.DGD./RPrrR/RryrR/.RrR./..R..',{D:'#2f8f5b',G:'#8adf9c',R:'#c42a58',P:'#ff9aa8',r:'#f4476b',y:'#ffe9a0'})},
 top(g,c){chocoTop(g,c,34,20,[
  '..............ee.........',
  '............eehe.........',
  '...........elhse.........',
  '..........ellhse.........',
  '.........ellhhhse........',
  '........ellhhhhsse.......',
  '.......eshhhhhssse.......',
  '......eehsssssddhhe......',
  '.....elllddddhhhhhse.....',
  '....elllLhhhhhhhhsshe....',
  '....elllhhhhhhshhhsse....',
  '....eslhhhhhsshhhssdhe...',
  '...eehssssssssssddhhhse..',
  '..elllddddddddddhhhhhsse.',
  '.ellLLhhhhhhshhhhhhhhsse.',
  '.elllhhhhhsshhhhhhshssse.',
  '..dsshhhhsshhhhhssssssd..',
  '...dddddddddddddddddddd..'].join('/'),chocoCRE);g.rect(42,33,3,1,'#ff5c93')}};
// 10: a strawberry girl, dipped in chocolate. Her skirt is two heart-shaped waffles with cream in between
const chocoWAF=['#a45f28','#d08a3c','#eeb158','#fbd58c','#fff0c2'],chocoSPR=['#ff86b0','#ffd257','#8fe0ac','#8fc4ff','#cdb0ff'],
 // is a point inside a shape made of points
 chocoIn=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c},
 chocoHEA=(L=>[...L,...L.slice(1,-1).reverse().map(([x,y])=>[-x,y])])([[0,-1.04],[.6,-.5],[.94,-.02],[1.02,.34],[.86,.68],[.52,.84],[.24,.7],[0,.34]]), // a heart, 2 wide, lobes at y above 0
 // something flat, painted pixel by pixel: middle x, y, z big, a where its top points; inn(u, v) says where it is, col(u, v, d, x, y) its tone
 chocoStamp=(g,x,y,z,a,e,inn,col)=>{const m=g.mask(),R=z*1.5,ca=cos(a),sa=sin(a),at=(i,j)=>{const X=i+.5-x,Y=j+.5-y;return[(Y*ca-X*sa)/z,(X*ca+Y*sa)/z]},x0=max(0,floor(x-R)),x1=min(BW-1,floor(x+R)),y0=max(0,floor(y-R)),y1=min(BW-1,floor(y+R));for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if(inn(...at(i,j)))m[j*BW+i]=1;
  m.b=[x0,y0,x1,y1];chocoTidy(g,m);const d=g.dist(m);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const n=j*BW+i;if(m[n])g.c[n]=d[n]<=1.1?e:col(...at(i,j),d[n],i,j)}return(u,v)=>[x+(v*ca-u*sa)*z,y+(v*sa+u*ca)*z]},
 // puffs of cream along the wind: L = [p, s, radius]
 chocoCream=(g,L,X,C=['#dba48a','#fff8ec','#ffe2c8'])=>{const m=g.mask(),Q=L.map(([p,s,r])=>[...X([[p,s]])[0],r]);for(const [x,y,r] of Q)g.disc(m,floor(x)+.5,floor(y)+.5,r);g.lay(m,C[0],C[1]);for(const [x,y,r] of Q)for(let a=.2;a<1.7;a+=.3)g.set(floor(x)+.5+cos(a)*(r-1.5),floor(y)+.5+sin(a)*(r-1.5),C[2])};
EVO.c10={name:'Dipped berry',lv:10,r:8.6,patch:false,pal:EVO.p10.pal,
 under(g,c){const F=chocoWAF,X=princessX(c,22,1.5),w=c.wind+PI/2;
  chocoCream(g,[[9,2,3.5],[10,-3,3.5],[15.4,-.6,4.5],[20,1.6,3.5],[20,-2.6,3.5]],X);
  for(const k of [1,-1]){const [x,y]=X([[15.6,k*12.4]])[0],a=-PI/2+w*.52+k*.2,mx=round(x),my=round(y),ca=cos(a),sa=sin(a),at=(u,v)=>[x+(v*ca-u*sa)*9.4,y+(v*sa+u*ca)*9.4];
   {const m=g.mask();for(const [u,v] of [[-.8,-.1],[-.62,-.44],[-.3,-.76],[.8,-.1],[.62,-.44],[.3,-.76]]){const [p,q]=at(u,v);g.disc(m,floor(p)+.5,floor(q)+.5,3.5)}g.lay(m,'#dba48a','#fff8ec')}
   chocoStamp(g,x,y,9.4,a,F[0],(u,v)=>chocoIn(chocoHEA,u,v),(u,v,d,i,j)=>{const p=(i-mx+80)%4,q=(j-my+80)%4;return d<2.2?F[2]:!p||!q?F[1]:p<2||q<2?F[4]:F[3]})}
  const [x,y]=X([[22,-.4]])[0];g.lay(g.disc(g.mask(),floor(x)+.5,floor(y)-.5,2.5),'#9c1238','#f0365e');g.set(x-1,y-2,'#ffc0cc')},
 head(g,c){EVO.p10.head(g,c)},
 hair(g,c){chocoSway(g,c,32,31,[
  '............................',
  '........eeeeeeeeeee.........',
  '......eehhhhhhhhhhheee......',
  '....eehhhhlllllhhhhhhse.....',
  '...ehhhhlllllllhhhhhhsse....',
  '..ehhhhlLLlllllhhhhhhssse...',
  '..ehhhlLLLlllhhhhhhhhhssse..',
  '.ehhhlLLllhhhhhhhhhhhhhsse..',
  '.ehhlLLllhshhhshhhhhhhllsse.',
  '.ehhlLLlhhehhhehhhhhhhshsse.',
  '.ehlLLlhhe.ehe.ehhhshhehhse.',
  '.ehllllhhe.ese.ehhhese.ehse.',
  'ehhlllhhhe..e..elhe.ee..ele.',
  'ehhhhhhhhe.....else.....ele.',
  'ehlldhshhe......ee.....edse.',
  'ehlldhesse.............edde.',
  '.ellde.ee..............edde.',
  '.ellde.................edse.',
  '.ellde.................edse.',
  '.ehhde................eldse.',
  '.eshde................else..',
  '..esse.................ee...',
  '...ee.......................'].join('/'),chocoBRO,16,.7);[[41,36,1],[50,34,0],[53,38,1],[45,40,0],[36,43,1],[48,38,1],[57,43,0]].forEach(([x,y,v],i)=>g.rect(x,y,v?2:1,v?1:2,chocoSPR[i%5]))},
 top(g,c){const t=sin(c.ph*.9)*.09;princessLeaf(g,46,34,-2.5+t,9,3.2);princessLeaf(g,46.4,34,-.62+t,9,3.2);g.rect(45,31,2,3,'#2f8f5b');g.set(45,31,'#8adf9c')}};
// 18: the little baker. Gingham and an apron whose bow ends never stop, spoon and whisk crossed at her back
const chocoGIN={E:'#4a80c8',W:'#ffffff',a:'#c3e1fc',b:'#86bcf2',w:'#e3edfb',A:'#a5cef5',B:'#6aa3e4',H:'#f7fbff',d:'#5f98dc',e:'#ad5230',D:'#cf6a35',s:'#ee8a4c',h:'#ffae6e',l:'#ffcf9c',L:'#fff2dc'};
EVO.c18={name:'Little baker',lv:18,r:9.4,pal:chocoSKI,
 // spoon and whisk are what she carries on her back
 wings(g,c){const A=-1.41+(c.wind+PI/2)*.1+sin(c.ph*.7)*.03,at=(a,d,s=0)=>[c.x+cos(a)*d-sin(a)*s,c.y+sin(a)*d+cos(a)*s];
  {const a=A+.52,m=g.mask();for(let d=6;d<20;d+=.5)g.disc(m,...at(a,d),1.6);g.disc(m,...at(a,23),4.2);g.disc(m,...at(a,25),3.8);chocoTidy(g,m);g.lay(m,'#9a5c34','#dba46c');for(let d=8;d<19;d+=.5)g.set(...at(a,d,-.6),'#f3cd9a');g.lay(g.disc(g.mask(),...at(a,24.2),2.8),'#c98a54','#ffb3cf',.8);g.set(...at(a,25.2,-1),'#ffe3ee')}
  const m=g.mask();for(let d=4;d<18;d+=.5)g.disc(m,c.x-d*.45,c.y-d*.9,1.6);g.lay(m,'#9a5c34','#dba46c');
  rowsG(g,28,17+(sin(c.ph*.7)>.5?-1:0),['..eeeee......','.ewwwWwee....','eeWwWWwWwee..','ewWwWWwWWwee.','ewWWwWWwWWwe.','ewWWwWWwWWwee','ewWWwWWWwWWwe','ewwWWwWWwWWwe','eeWwWwWWwWWwe','.eWwWWwWWwWwe','.eewWwWWwWwee','..eewWwWwWwe.','...eewwwwwee.','.....eeeee...'].join('/'),{e:'#6f7fc6',w:'#aab6ea',W:'#ffffff'})},
 under(g,c){// little puffs of flour come and go
  for(const [x,y,i] of [[-29,-24,0],[12,-27,2.1],[-20,13,4.3],[14.4,-5,5.6]]){const t=(c.ph*.45+i)%7,q=c.wd*t*.5;if(t<5.4)rowsG(g,c.x+x+q,c.y+y-t*.4,t<1.2||t>4.4?'.ee./eWWe/eWse/.ee.':'..eee../.eWWWee/eWWWWWe/eWWWsse/.eeeee.',{e:'#cbb9e2',s:'#ece2f6',W:'#ffffff'})}
  const o={L:24,A:1.3,M:16},W0=u=>6+6*Math.pow(max(0,u),.7),V=(u,s)=>(s+1.6)/W0(u);
  // the hem of the gingham dress, the apron with its lace on it
  princessCloth(g,c,{...o,e:'#4a80c8'},(u,s)=>{const v=V(u,s)*.94;return u>-.1&&abs(v)<=1&&u<=1+.09*princessSc(v,2.5)-.2*v*v},(u,s,d,x,y)=>['#ffffff','#c3e1fc','#86bcf2'][((x+1>>1)&1)+((y>>1)&1)]);
  princessCloth(g,c,{...o,e:'#d9709a'},(u,s)=>{const v=V(u,s);return u>-.1&&abs(v)<=1&&u<=.74+.09*princessSc(v,2.5)-.2*v*v},(u,s,d)=>{const v=V(u,s),f=(v*2.5+99.5)%1;return d<2.2?'#ffc4d9':v<-.6||f<.16?'#ffe0eb':'#ffffff'});
  // the endless ends of its bow, then the bow
  const X=princessX(c,28,2.4,4.4),C=['#d9709a','#ffc4d9','#fff6fa','#ffffff'];
  chocoRib(g,X([[14,1],[18,6.6],[23.4,6],[27.4,.6],[31.6,-1.4],[36,4]]),2.5,C,[.4,.6]);chocoRib(g,X([[8,-9],[11.4,-15.4],[15,-18],[18.8,-16.4],[21.8,-18.4],[22,-23.4]]),2.5,C,[.44,.64]);
  const [x,y]=X([[18,-3.4]])[0];rowsG(g,round(x)-7,round(y)-4,['.eeee...eeee.','elllhe.ehllhe','ellhhsesshlhe','ehhhsdedshhhe','ehhsdepedshhe','ehhhsdedshhse','eshhseeeshhse','.eese...esee.','..ee.....ee..'].join('/'),{e:'#d9709a',d:'#ee8fb4',s:'#ffb6cf',h:'#ffd9e6',l:'#ffffff',p:'#ffffff'})},
 hair(g,c){chocoSway(g,c,29,31,[
  '...................................',
  '..............EEEEEEE..............',
  '...........EEEaWWaaWWEE............',
  '..........EaabbaabbaabbE...........',
  '........EEbaabbaabbaabbAEE.........',
  '.......EWaaWWaaWWaaWWaaWwAE........',
  '.......EWaaWWaaWWaaWWaaWwAE........',
  '......EaabbaabbHHHHHabbaABBE.......',
  '.....EbaabbHHHEEEEEEHHHabABBE......',
  '.....EaWWHHEEEhLLhhsEEEHHaAwE......',
  '.....EaHHEEhLhDhLhhsDhLhEEHHwE.....',
  '....EbHEEhLLhhDhhDDsDhLLhsEEHE.....',
  '....EHEehLlhhse.essse.ehlhseEHE....',
  '....EEehlhDDhse..eee...ehhDseEE....',
  '...eeeehhhDhhse..........ehDseeee..',
  '..ehhhheesssee............eseehhhe.',
  '.ehLLhhheeee..............eehLLhhe.',
  '.ehLhhhhse.................ehLhhhse',
  '.ehhhDDhse.................ehhDDhse',
  '.ehhDhhsse.................ehDhhhse',
  '..ehDDsse...................ehDDse.',
  '...eeeeee..................eeeeee..',
  '...ehLLhhe................ehLLhe...',
  '...ehLhhhse..............ehLhhse...',
  '...ehhDDhse..............ehhDDse...',
  '...eshDhsse..............eshDhse...',
  '....esssse................essse....',
  '.....eeee..................eee.....'].join('/'),chocoGIN,20);princessCheek(g,c)},
 over(g,c){const m=g.mask();for(let i=0;i<6;i++){const a=.5+i*.43;g.disc(m,floor(c.x+cos(a)*c.r*1.06)+.5,floor(c.y+sin(a)*c.r*1.06)+.5,2.5)}for(let y=36;y<62;y++)for(let x=32;x<61;x++)if(m[y*BW+x]&&(x+.5-c.x)**2+(y+.5-c.y)**2<(c.r-.6)**2)m[y*BW+x]=0;g.lay(m,'#d9709a','#ffffff');princessCharm(g,46.5,59)},
 top(g,c){rowsG(g,36,24,[
  '.......................',
  '.......................',
  '.......................',
  '.EEEEE...........EE....',
  '.EAaWWEE.......EEwAE...',
  '..EAwWaaE.....EAwwaE...',
  '..EBAAddaE...EBdaabE...',
  '...EEABddEEEEddbaaE....',
  '.....EEEEWWaBEaaEE.....',
  '........EaaaBEEE.......',
  '.........EEEE..........'].join('/'),chocoGIN)}};
// 25: candyfloss. Two enormous pigtails run from pink over lilac to the blue of the sky, a strawberry bonbon is her brooch
const chocoFLO=[{e:'#d9608f',d:'#f08fb6',s:'#ffa6c8',h:'#ffc3da',l:'#ffe0ec',L:'#ffffff'},{e:'#9a78e0',d:'#b99cf0',s:'#cdb4fb',h:'#e0cffe',l:'#f1e8ff',L:'#ffffff'},{e:'#5a94d8',d:'#86bcf0',s:'#a5d2fa',h:'#c6e5fe',l:'#e6f5ff',L:'#ffffff'}],
 // a pigtail on side k: rests in the wind (A) or streams up in a dive (B), [x, y, r, tone]
 chocoTail=(g,c,A,B,k)=>{const u=chocoU(c),z=lerp(lerp(1,c.len,.5),lerp(.4,1,cl((c.len-.6)/.7)),u),[ax,ay]=A[0];chocoPuffs(g,A.map(([x,y,r,t],i)=>{const [p,q]=B[i],s=sin(c.ph*.9-i*.75+(k>0?.6:0))*i*.34;return[c.x+lerp(ax+(x-ax)*z,p,u)+s*u,c.y+lerp(ay+(y-ay)*z,-8+(q+8)*z,u)+s*(1-u),r,chocoFLO[t]]}).reverse())};
EVO.c25={name:'Candyfloss maiden',lv:25,r:10,pal:{...chocoSKI,r:'#dc8a98',o:'#ffd9dc',l:'#ffe9ea',p:'#fff5f2',b:'#ffa0b8',m:'#cc5078'},
 under(g,c){
  chocoTail(g,c,[[9,-10,4.5,0],[11,-16,5.5,0],[6,-22,6.5,0],[-3,-24.4,6.5,1],[-12,-23,6.5,1],[-19.6,-18.6,5.5,2],[-25,-13.4,4.5,2],[-28,-8.6,2.5,2]],[[9,-9],[12,-14],[14,-18.6],[13,-23],[11,-27],[12,-30.6],[10.4,-33.6],[11.4,-36]],1);
  chocoTail(g,c,[[-9,-6,4.5,0],[-14.6,-4,5.5,0],[-20.4,-.6,6.5,0],[-25,3.6,6.5,1],[-22.6,8.8,5.5,1],[-16.8,11,4.5,2],[-11.6,11.6,2.5,2]],[[-9,-9],[-12,-14],[-14,-18.6],[-13,-23.4],[-11,-27.8],[-12,-31.4],[-10.6,-34.4]],-1)},
 hair(g,c){const C=chocoFLO[0],w=sin(c.ph*.8)*.5;chocoPuffs(g,[[-10.6,8+w*.6,3.5],[10.8,7.4-w*.6,3.5],[-11.8,2.6+w*.4,4.5],[12,2.2-w*.4,4.5],[-10.4,-4.4,5.5],[10.6,-4.4,5.5],[-6.4,-9.4,5.5],[6.8,-9.4,5.5],[.4,-10.8,5.5],[7.4,-4.8,3.5],[-6.4,-3.8,3.5],[.6,-5.4,3.5]].map(([x,y,r])=>[c.x+x,c.y+y,r,C]));for(const [x,y] of [[37,35],[38,34],[39,34],[43,32],[44,31],[45,31],[50,33],[51,33]])g.set(x,y,W);princessCheek(g,c)},
 over(g,c){const at=(a,R)=>[c.x+cos(a)*R,c.y+sin(a)*R],P=[];for(let i=0;i<=16;i++)P.push(at(.3+i*.16,c.r*1.34));for(let i=16;i>=0;i--)P.push(at(.3+i*.16,c.r*.94));const m=chocoTidy(g,g.poly(g.mask(),P)),d=g.dist(m),b=m.b;for(let y=b[1];y<=b[3];y++)for(let x=b[0];x<=b[2];x++){const n=y*BW+x;if(m[n])g.c[n]=d[n]<=1?'#d9486f':((x-y+80)%5)<2.5?'#ff6f94':'#ffffff'}
  rowsG(g,c.x-6,c.y+c.r-.6,'g...eeeee...g/gGgerRrryegGg/.GGeRrryreGG./gGgeryrrsegGg/g...eeeee...g',{e:'#b81f4a',r:'#f4476b',R:'#ff9aa8',s:'#d92f58',y:'#ffe9a0',g:'#2f8f5b',G:'#7ad494'})},
 top(g,c){for(const [x,y,k,e,p] of [[33,34,-1,'#d9486f','#ff86a8'],[59,33,1,'#8a68d4','#c4a6fb']]){for(let i=0;i<7;i++)g.rect(x-k*(i*.7),y+2+i,1,1,'#fffaf0');g.lay(g.disc(g.mask(),x+.5,y+.5,4.5),e,'#ffffff');for(let a=0;a<8.6;a+=.2){const R=3.4*(1-a/9.4);g.set(x+.5+cos(a+c.ph*.1)*R,y+.5+sin(a+c.ph*.1)*R,p)}g.set(x-2,y-2,W)}}};
// 31: her first ball. The gown is three rows of macarons with cream in between, the tiara is spun from sugar
const chocoBLO={e:'#b0702c',d:'#e2a04c',s:'#f2ba66',h:'#ffd486',l:'#ffe9b4',L:'#fffbe6'},
 chocoMC=[{e:'#5d9f58',s:'#93cd80',h:'#bfe6a8',l:'#e4f8d6'},{e:'#d0952a',s:'#f6c64a',h:'#ffe07c',l:'#fff5c6'},{e:'#c73a70',s:'#ee5f90',h:'#ff8cb2',l:'#ffc9da'},{e:'#8464cf',s:'#aa8cec',h:'#ccb5fa',l:'#eee4ff'}],
 // a macaron: shell, frilly feet, cream, feet, shell. n 0 big, 1 small
 chocoMac=(g,x,y,k,n=0)=>rowsG(g,x-(n?3.5:4.5),y-(n?3:4),n?'..eee../.ellhe./ellhhse/sWWWWWs/ehhhsse/.eeeee.':'..eeeee../.ellhhhe./ellhhhhse/ehhhhhsse/shshshshs/.WWWWWWW./shshshshs/ehhhhssse/.eeeeeee.',{...chocoMC[k%4],W:'#fffaf0'});
EVO.c31={name:'Macaron princess',lv:31,r:10.2,pal:chocoSKI,
 under(g,c){const L=28,A=1.2,o={L,A},at=(R,a)=>princessP(c,(cos(a)*R-c.r*.4)/L,sin(a)*R,L,A),pol=(u,s)=>{const p=c.r*.4+u*L;return[Math.hypot(p,s),Math.atan2(s,p)]};
  // cream first, then the macarons row by row from the hem to her waist; at rest the gown keeps clear of her crown, asleep it stays off the grass
  const lo=.96-.4*cl((.62-c.len)*6),hi=lerp(.76,.96,chocoU(c));
  for(const [R,n,z,sh] of [[25.6,6,1,0],[19,5,.98,2],[12.4,3,.8,1]]){
   const v=t=>t<0?t/lo/z:t/hi/z;
   princessCloth(g,c,{...o,e:'#dba48a',M:30},(u,s)=>{const [q,t]=pol(u,s),w=v(t);return q>4&&abs(w)<1.16&&q<R+3.4+1.3*princessSc(w*(n-1)/(n-1+.6),(n-1)/2+.3)},(u,s,d)=>d<2?'#ffe6d2':'#fffaf2');
   for(let i=0;i<n;i++){const w=i/(n-1)*2-1,[x,y]=at(R,w*z*(w<0?lo:hi));chocoMac(g,round(x),round(y),i*3+sh)}}},
 hair(g,c){chocoSway(g,c,32,32,[
  '...........eeeeeee...........',
  '........eeehhhhhhheee........',
  '......eehhhhhhdhhhhhhee......',
  '.....ehhhhhhhdhhhdhhhhhse....',
  '....ehhhhhhhdhhhhhdhhhhhse...',
  '...ehhhllhhhdhhllhdhhllhhse..',
  '..ehhllLLlhhdhlLLLdhlLLlhhse.',
  '.ehhhlLLLlhdhhlLLLldhlLLlhse.',
  '.ehhllLLlhhdhhhllhhdhhllhdse.',
  '.ehhlhhhhhhdhhhhhhhdhhhhhdsse',
  '.ehllhhhhhsdshhhhhsdshhhsdsse',
  'ehhlhsssssedsssssssedssssedse',
  'ehllheeeee.eeeeeeee.eeeee.ese',
  'ehlhe....................esse',
  'ehlhe....................esse',
  'ehlhe....................esse',
  'ehlhe....................esse',
  'ehhhe....................esse',
  '.ehhe....................ese.',
  '.ehse....................ese.',
  '.ehse....................ese.',
  '..ee.....................ee..'].join('/'),chocoBLO,14);princessCheek(g,c)},
 // a string of sugar pearls with a strawberry
 over(g,c){const m=g.mask(),P=[];for(let i=0;i<7;i++){const a=.66+i*.304;P.push([floor(c.x+cos(a)*c.r*1.13)+.5,floor(c.y+sin(a)*c.r*1.1)+.5])}for(const [x,y] of P)g.disc(m,x,y,1.9);g.lay(m,'#d58fb4','#ffffff');P.forEach(([x,y],i)=>g.set(x,y,['#ffb3cf','#cfc0ff','#ffe08a','#b5e8c8'][i%4]));princessCharm(g,46.5,60+round(sin(c.ph*.8)*.6))},
 top(g,c){const B='...eeeee.../..elllhhe../.ellLLhhse./elLLdddhhse/ellhdlhdhse/elhhhhhdhse/ehhhdddhhse/ehhhhhhhsse/.eshhhhsse./..essssse../...eeeee...',b='.rr..rr./rpPrrPpr/rpprrppr/.rr..rr.',R={r:'#c73a70',p:'#ff8cb2',P:'#ffd3e2'};
  spr(g,33,24,B,chocoBLO);spr(g,50,24,B,chocoBLO,0,1);rowsG(g,34,32,b,R);rowsG(g,51,32,b,R);
  rowsG(g,41,27,'.....w...../....wWw..../.w..wPw..w./wWw.wWw.wWw/wPwwWpWwwPw/.wWWWWWWWw./.wpWpWpWpw./..wwwwwww..',{w:'#b586cc',W:'#ffffff',P:'#ff7fb0',p:'#ffd0e4'});princessGlit(g,c,46,28,2.2);princessGlit(g,c,51,30,5)}};
// 37: the honey fairy. Wings of clear golden sugar with a honeycomb in them, waves of amber hair, caramel runs down her gown
const chocoAMB={e:'#a8562a',d:'#d57a32',s:'#ee9a44',h:'#ffb95e',l:'#ffd78e',L:'#fffbe2'},
 // honeycomb: is this pixel on a line? cells about 6 wide
 chocoHEX=(()=>{const o=new Uint8Array(60);for(let y=0;y<6;y++)for(let x=0;x<10;x++){const D=[];for(let j=-1;j<3;j++)for(let i=-1;i<2;i++){D.push(Math.hypot(x+.5-i*10,y+.5-j*6),Math.hypot(x+.5-i*10-5,y+.5-j*6-3))}D.sort((a,b)=>a-b);o[y*10+x]=D[1]-D[0]<.95?1:0}return o})(),
 chocoHx=(x,y)=>chocoHEX[((y%6)+6)%6*10+((x%10)+10)%10];
EVO.c37={name:'Honey fairy',lv:37,r:10.4,pal:{...chocoSKI,r:'#d98f66',o:'#ffdfc4',l:'#ffecd9',p:'#fff7ea',b:'#ffa98f',m:'#bf5a44'},
 wings(g,c){const f=.1*sin(c.ph*1.3),A='#ffe49a',B='#fff6cc',z=chocoU(c);
  for(const [k,a,L,W0] of [[-1,lerp(1.94,1.74,z)-f,lerp(16,20,z),7.4],[1,lerp(1.58,1.74,z)-f,29,9.6],[-1,lerp(1.02,.86,z)+f,29,10.4],[1,lerp(.7,.86,z)+f,32,10.2]])princessWing(g,c,k*a,L,W0,1.7,-.14,'#d08a24',(t,q,d)=>d<2.1?'#ffd25e':t>.72&&q<-.1||t<.5&&q>.3?B:A,{p:.62,t0:.18});
  for(let y=10;y<68;y++)for(let x=10;x<70;x++){const k=g.c[y*BW+x];if((k===A||k===B)&&chocoHx(x,y))g.c[y*BW+x]='#f2b43e'}},
 under(g,c){const L=26,A=1.3,o={L,A,M:17},px=u=>c.r*.4+u*L,W0=u=>7+6.4*Math.pow(max(0,u),.62),D=[[-.74,20.4,2.7],[-.24,25.6,3],[.3,21.4,2.6],[.76,24,2.8]];
  // strawberry milk, and caramel that runs down over it in long drops
  princessCloth(g,c,{...o,e:'#d9789a'},(u,s)=>{const v=s/W0(u);return u>-.1&&abs(v)<=1&&u<=1.02+.07*princessSc(v,2.5)-.16*v*v},(u,s,d)=>{const v=s/W0(u);return d<2.2&&u>.5?'#ffffff':v<-.55?'#ffc6d6':(v*2.5+9.6)%1<.14?'#ffc6d6':v>.3?'#fff0f4':'#ffdde6'});
  const glaze=(u,s)=>{const p=px(u),W1=W0(u)+.5;if(u<-.1||abs(s)>W1)return 0;for(const [v,e,h] of D){const x=s-v*W0(u),z=(p-e+h)/h;if(p>16&&p<=e&&abs(x)<=h*Math.sqrt(1-cl(z)**2)*(p<18.4?1.2:1))return 2+x/h*.4}return p<17-1.8*(s/W1)**2?1:0};
  princessCloth(g,c,{...o,e:'#a85a1e'},(u,s)=>glaze(u,s)>0,(u,s,d)=>{const k=glaze(u,s),v=s/W0(u);return k>=2?(k>2.06&&k<2.26?'#ffeec6':k<1.84?'#d9822a':'#f5a540'):v>.22&&v<.46?'#ffeec6':v>.02&&v<.66?'#ffbe5a':v<-.5?'#d9822a':'#f5a540'})},
 hair(g,c){chocoSway(g,c,29,31,[
  '.............eeeeeeee............',
  '..........eeehhhhhdhheee.........',
  '........eehhllhhhddhhhhhee.......',
  '.......ehhlLLlhhdhhdhhllhse......',
  '......ehhlLLlhhdhhhhdhhlLlse.....',
  '.....ehhlLLlhhdhhhhhhdhhlLlse....',
  '....ehhlLLlhhdhhhsshhhdhhlLhse...',
  '....ehlLLlhhdhhsseessshdhhllse...',
  '...ehhlLlhhdhhseeeeeesshdhhlhse..',
  '..ehhhllhhdhsse......eeshdhhhse..',
  '..ehhhlhhdhsse.........eshdhhhse.',
  '.ehhldhhdhsse...........eshdhhse.',
  '.ehlldhhhsse.............eshdhse.',
  '.ellLdhhhse..............eshdhse.',
  '.elLLdhhse................eshhse.',
  '.elLlhhhse................ehhlhse',
  '.ehLlhhhse................ehlLhse',
  '..ehlhhhhse...............ehlLhse',
  '..ehhlhhhse...............ehllhse',
  '..eshhlhhhse..............eshlhe.',
  '.ehhshhlhhse...............eshhe.',
  '.ehlhshhlhse...............ehshe.',
  'ehlLhhshhhse...............ehhse.',
  'ehlLlhhhhse...............ehlhhse',
  'ehhLlhhhhse...............ehLlhse',
  '.ehhllhhhhse..............ehLlhse',
  '.eshhhlhhhse..............ehhlhse',
  '..esshhhhhse...............eshhse',
  '...eesshhse................eesse.',
  '.....eeeee...................ee..'].join('/'),chocoAMB,20);princessCheek(g,c)},
 // a round little bee hovers over her wreath
 over(g,c){const x=round(sin(c.ph*.35)*2),y=round(sin(c.ph*.7)*1.2),f=floor(c.ph*2)%2;
  rowsG(g,43+x,13+y,(f?'...www.ww../..wWWWwWWw./..wWWwWWw../...wwwww...':'.www...ww../wWWWw.wWWw./.wWWWwWWw../..wwwwww...')+'/...kkkkkk../.kkyybyybkk/kyyyybyybyk/kKyyybyybbk/kryyybyybyk/.kkyybyybk./...kkkkkk..',{k:'#a8621e',y:'#ffd34e',b:'#8a4a22',K,r:'#ff8f7a',w:'#8fa3de',W:'#f4f8ff'})},
 top(g,c){princessLeaf(g,38,34,2.9,6.4,2.2);princessLeaf(g,55,34,.24,6.4,2.2);princessLeaf(g,44,31,-2,6,2);princessBlossom(g,39,34,3.6,1);princessBlossom(g,54,34,3.6,1);princessBlossom(g,46.5,32,4.5,0)}};
// 43: the chocolate queen. A tower of dark chocolate with gold leaf, a gown like an opened box of pralines, its paper for a collar
const chocoDAR={e:'#43201a',d:'#5a2e20',s:'#6d3a28',h:'#884b32',l:'#b4744e',L:'#f3d0aa'},
 // pralines: round with white stripes, dark cube with a pink one, pink heart, white one with a nut, golden ball
 chocoPR=[['..eee../.ehlhe./ehWhhse/ehhWhse/eshhWse/.essse./..eee..',{e:'#5a2e20',s:'#8f5434',h:'#b9774a',l:'#e6b88c',W:'#fff6e6'}],['.eeeee./ehllhhe/ehhhpse/ehhphse/ehphhse/epssshe/.eeeee.',{e:'#43201a',s:'#5a2e20',h:'#7a4530',l:'#b4744e',p:'#ff8cb2'}],['.ee.ee./elhehhe/elhhhse/ehhhhse/.ehhse./..ese../...e...',{e:'#c73a70',s:'#ee5f90',h:'#ff8cb2',l:'#ffe0ea'}],['..eee../.ewwwe./ewwnwse/ewnmnse/ewwnsse/.essse./..eee..',{e:'#b98a5a',s:'#f0d6b0',w:'#fffaf0',n:'#a5623f',m:'#d99a66'}],['..eee../.ehlle./ehlhhse/ehhhsse/eshhsoe/.esooe./..eee..',{e:'#b9761f',s:'#f5b63e',o:'#e0982a',h:'#ffd257',l:'#fff3b0'}]],
 chocoPra=(g,x,y,i)=>{const [q,C]=chocoPR[((i%5)+5)%5];rowsG(g,round(x)-3,round(y)-3,q,C)};
EVO.c43={name:'Chocolate queen',lv:43,r:10.6,pal:{...chocoSKI,r:'#cf8468',o:'#ffddc6',l:'#ffebdb',p:'#fff7ec',b:'#ffa695',m:'#a8483f'},
 under(g,c){const L=28,A=1.1,o={L,A,M:32},up=chocoU(c),pol=(u,s)=>{const p=c.r*.4+u*L;return[Math.hypot(p,s),Math.atan2(s,p)-.06*(1-up)]},at=(R,t)=>{const a=t+.06*(1-up);return princessP(c,(cos(a)*R-c.r*.4)/L,sin(a)*R,L,A)},O=R=>(.62+.46*cl((R-9)/20))*min(1,.72+.28*c.len);
  // lace of white chocolate, cocoa in deep folds, a golden ribbon
  princessCloth(g,c,{...o,e:'#bd8a5c'},(u,s)=>{const [R,t]=pol(u,s),v=t/O(R);return R>6&&abs(v)<=1&&R<=27.4+3.2*princessSc(v,4)},(u,s,d)=>{const [R,t]=pol(u,s),v=t/O(R),f=(v*4+99.5)%1;return R>27.2&&R<29&&abs(f-.5)<.14?'#e9c79c':d<2.1?'#ffeccc':'#fffaf0'});
  princessCloth(g,c,{...o,e:'#5a2e20'},(u,s)=>{const [R,t]=pol(u,s),v=t/O(R);return R>6&&abs(v)<=1&&R<=26.4},(u,s,d)=>{const [R,t]=pol(u,s),v=t/O(R),k=cos(v*PI*5)+v*.6;if(R>18.6&&R<20.6)return v>.1&&v<.5?'#fff3b0':'#ffd257';if((R>17.6&&R<18.6)||(R>20.6&&R<21.6))return'#c98a2b';return k>.72?'#c08a60':k>-.1?'#a3673f':k>-.75?'#8a5236':'#744029'});
  for(const [R,n,sh] of [[24.4,6,0],[14.8,4,3]])for(let i=0;i<n;i++){const [x,y]=at(R,((i+.5)/n*2-1)*O(R)*.96);chocoPra(g,x,y,i*2+sh)}
  // the paper of the praline is her collar, opened in flutes
  const m=g.mask(),n=15,R0=16.2,cy=c.y+.6,fl=(X,Y)=>((Math.atan2(Y,X)/tau*n+n*3+.25)%1);for(let y=28;y<66;y++)for(let x=28;x<65;x++){const X=x+.5-c.x,Y=y+.5-cy,q=Math.hypot(X,Y);if(q<8||q>R0+1)continue;const f=2*fl(X,Y)-1;if(q>8&&q<=R0-1.8+2.2*Math.sqrt(1-f*f))m[y*BW+x]=1}g.grow(m,c.x-18,cy-18,c.x+18,cy+18);chocoTidy(g,m);const d=g.dist(m);
  for(let y=28;y<66;y++)for(let x=28;x<65;x++)if(m[y*BW+x]){const f=fl(x+.5-c.x,y+.5-cy);g.c[y*BW+x]=d[y*BW+x]<=1?'#b9804a':d[y*BW+x]<2.2?'#ffd98a':f<.2||f>.86?'#dcb27e':f<.62?'#fffaf0':'#f8dfba'}},
 hair(g,c){rowsG(g,29,32,[
  '.............eeeeeeee..............',
  '..........eeehhhhhhhheee...........',
  '........eehhhhhdhhhhhhhhee.........',
  '.......ehhlllhhdhhhhdhhhhhe........',
  '......ehhlLLlhdhhhhhhdhhlhhe.......',
  '.....ehhlLLlhhdhhhhhhhdhhlhse......',
  '.....ehlLLlhhdhhhhhhhhdhhhlhse.....',
  '....ehhlLlhhhdhhssshhhhdhhlhse.....',
  '....ehhllhhhsdhsseeesshsdhhhsse....',
  '....ehhlhhsseeeee...eeeeesshhse....',
  '....ehhlhse..............eshhse....',
  '....ehhhhse..............eshhse....',
  '....eshhse................eshse....',
  '..eeeeeee..................eeeeee..',
  '.eLLlhhse.................eLLhhhse.',
  'ellhhhdhse................elhhdhhse',
  'ehhhdhdhse................ehhdhdhse',
  'ehhhddhhse................ehhddhhse',
  '.ehhhhhse..................ehhhhse.',
  '..essssee..................eesssee.',
  '...eeeeee.................eeeeee...',
  '..eLLlhhse................eLLhhse..',
  '..elhhdhse................elhdhse..',
  '..ehhdhhse................ehdhhse..',
  '..eshhhse..................eshhse..',
  '...eeeee....................eeee...'].join('/'),chocoDAR);princessCheek(g,c)},
 over(g,c){rowsG(g,42,55,'..eeeee../.eYhghse./ehGgGghse/ehrRrrhse/ehryrrhse/.ehrrhse./..ehhse../...eee...',{e:'#b9761f',h:'#ffd257',Y:'#fff3b0',s:'#eda436',r:'#f0365e',R:'#ffc0cc',y:'#ffe9a0',g:'#3f9f68',G:'#6fd08c'})},
 top(g,c){rowsG(g,33,12,[
  '............................',
  '............................',
  '..........eeeeeee...........',
  '........eehlhhhssee.........',
  '.......ehlllhhhsssse........',
  '......ehllllhhhhsssse.......',
  '.....ehlLLLlhhhhhhssse......',
  '.....elLLLlhhhhdddddsse.....',
  '....elLLLlhhhddlssssdde.....',
  '....elLLlhhhdlllssssdsde....',
  '...ellLlhhhdlLLLhhhhddse....',
  '...ellllhhdlLLllhhhhhdse....',
  '...ellllddlLLlhhhhhhhdse....',
  '...eldddlldddhhhhhhhhdsse...',
  '...edlLLllllhdhhhhddhhdse...',
  '...elLllhhllhdhhhhdhhddse...',
  '..elllhhhhhlhhdhhhdhhdsse...',
  '..ellhhhhhhhhhdhhddhhdse....',
  '..ellhhhhhhhhhdhhdhhhdse....',
  '..ellhhhhhhhhhdhdhhhhdse....',
  '..ehhhhhhhhhhhddhhhhhse.....',
  '..ehhhhsssssssdsssshsse.....',
  '..ehsssseeeeeeeeeessse......',
  '...eeeee..........eee.......'].join('/'),chocoDAR);for(let x=-9;x<=9;x++){const y=35-(1-(x/9.6)**2)*2.4;g.rect(46+x,y,1,2,x>-6&&x<0?'#fff3b0':'#ffd257');g.set(46+x,y+2,'#b9761f')}
  for(const [x,y,q] of [[40,27,'yY./Yyo/.o.'],[49,20,'Yy/oy'],[53,27,'.y/yo'],[47,30,'yY/.o'],[43,18,'Yy']])rowsG(g,x,y,q,{y:'#ffd257',Y:'#fffbe0',o:'#e0982a'});
  princessGlit(g,c,41,21,1);princessGlit(g,c,50,30,4,'#fff3b0');rowsG(g,50,11,'......g../.....g.../....g..../..eee..../.erPre.../erPrrse../errrrse../errrsse../.esse..../..ee.....',{g:'#7a9e4a',e:'#9c1238',r:'#f0365e',P:'#ffc0cc',s:'#c81f4a'})}};
// ---- the cream line: water, snow, dance and pearls. A baby in an egg grows up to be the pearl queen
const creamAt=(c,p,s,A=1.5,k=4)=>princessP(c,(p-c.r*.4)/28,s,28,A,k), // p pixels along the wind, s across it
 creamUp=c=>cl((c.wind+2.6)/1.03), // 0 when she glides, 1 when the wind blows straight up
 creamCalm=c=>c.len>1?{...c,len:1}:c, // long things don't stretch any further in the dive
 // a mask from a test inn(x, y, i), painted with an outline e and a tone for every pixel: col(x, y, d from the edge, i its place on the sheet)
 creamMask=(g,X0,Y0,X1,Y1,inn)=>{const m=g.mask();X0=max(1,floor(X0));Y0=max(1,floor(Y0));X1=min(BW-2,Math.ceil(X1));Y1=min(BW-2,Math.ceil(Y1));for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++)if(inn(x+.5,y+.5,y*BW+x))m[y*BW+x]=1;m.b=[X0,Y0,X1,Y1];return m},
 creamPaint=(g,m,e,col,rim=1.1)=>{const d=g.dist(m),[X0,Y0,X1,Y1]=m.b;for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*BW+x;if(m[i]){const k=d[i]<=rim?e:col(x+.5,y+.5,d[i],i);if(k)g.c[i]=k}}return m},
 creamTone=(C,v)=>v>.62?C.L:v>.16?C.l:v>-.42?C.h:C.s,
 // soft round things that lie over each other (curls, fur, cream, foam): a list of [x, y, r, ry], lit from the top left, with a line d where one covers another
 creamPuffs=(g,L,C,o={})=>{const n=BW*BW,id=new Uint8Array(n),V=new Float32Array(n),m=g.mask();L.forEach(([x,y,r,q=r],k)=>{g.grow(m,x-r,y-q,x+r,y+q);for(let j=max(1,floor(y-q));j<=min(BW-2,y+q);j++)for(let i=max(1,floor(x-r));i<=min(BW-2,x+r);i++){const a=(i+.5-x)/r,b=(j+.5-y)/q;if(a*a+b*b<=1){const z=j*BW+i;m[z]=1;id[z]=k+1;V[z]=-a*.62-b*.78}}});
  const d=g.dist(m),[X0,Y0,X1,Y1]=m.b,below=(i,k)=>id[i]&&id[i]<k;for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*BW+x,k=id[i];if(k)g.c[i]=d[i]<=1.1?C.e:below(i-1,k)||below(i-BW,k)||(o.all&&(below(i+1,k)||below(i+BW,k)))?C.d:creamTone(C,V[i])}return m};
// the line between hair and face gets a softer tone
const creamSoft=(g,c,from,to)=>{const {p,l,o}=c.P,s=k=>k===p||k===l||k===o;for(let y=36;y<60;y++)for(let i=y*BW+34;i<y*BW+62;i++)if(g.c[i]===from&&(s(g.c[i-1])||s(g.c[i+1])||s(g.c[i+BW])||s(g.c[i-BW])))g.c[i]=to};
// pearls: n 0 a small bead, 1 and 2 bigger ones with a rim
const creamPearl=(g,x,y,n=0)=>{x=round(x);y=round(y);n?rowsG(g,x-2,y-2,n>1?'.qqq./qWWwq/qWwwq/qwwtq/.qqq.':'.qq./qWwq/qwtq/.qq.',{q:'#b795cf',W:'#ffffff',w:'#fbf1fc',t:'#f0cde6'}):(g.rect(x-1,y-1,2,2,'#ffffff'),g.set(x,y,'#c79fdc'))},
 // rose pearls in a row along the points of P
 creamBeads=(g,P,step=3)=>{const V=curve(P,14);let d=step;for(let i=1;i<V.length;i++){const [x,y]=V[i],[a,b]=V[i-1];d+=Math.hypot(x-a,y-b);if(d>=step){d-=step;const X=round(x)-1,Y=round(y)-1;g.rect(X,Y,2,2,'#ffb3cd');g.set(X,Y,'#ffffff');g.set(X+1,Y+1,'#ea7fa9')}}},
 // a necklace: white pearls, each with its own rim
 creamString=(g,P,k='#c096cc')=>{const V=curve(P,14),B=[];let d=3;for(let i=1;i<V.length;i++){const [x,y]=V[i],[a,b]=V[i-1];d+=Math.hypot(x-a,y-b);if(d>=3){d-=3;B.push([round(x)-1,round(y)-1])}}for(const [x,y] of B){g.rect(x,y-1,2,4,k);g.rect(x-1,y,4,2,k)}for(const [x,y] of B){g.rect(x,y,2,2,'#ffffff');g.set(x+1,y+1,'#f3cfe6')}};
// 5: a baby in a pale blue egg. One half is her cradle, the other half her hat, and the first feather is a tail already
const creamEGG={e:'#5a97cf',s:'#a2cdf0',h:'#c6e4f8',l:'#e0f3fd',L:'#ffffff',S:'#84b7e4',k:'#7db0df',P:'#ff86a8',D:'#2f8f5b',G:'#63c983',g:'#a9eba9'},creamDOWN={e:'#d595b0',d:'#ebbccb',s:'#f8dfe3',h:'#fff6ef',l:'#ffffff',L:'#ffffff',q:'#e3a9bf',w:'#ffffff'},creamCHICK={e:'#e2ab84',d:'#f3cfa6',s:'#fde6c4',h:'#fff4de',l:'#fffcf2',L:'#ffffff'};
EVO.m5={name:'Little egg',lv:5,r:7.4,pal:{r:'#e2909f',o:'#ffd9d3',l:'#ffe9e1',p:'#fff7ee',b:'#ffa3b6',m:'#cf5a7a'},
 under(g,c){const D=creamDOWN,q=creamCalm(c),Z=princessX(q,26,2.2),X=P=>Z(P.map(([p,s])=>[p,s-9*creamUp(c)])),ln=(P,k)=>{for(const [x,y] of curve(X(P),12))g.set(x,y,k)};
  // the inside of the shell behind her, then the feather
  creamPaint(g,creamMask(g,34,48,58,57,(x,y)=>((x-46.5)/11.6)**2+((y-53)/7)**2<1),'#5a97cf',()=>'#84b7e4');
  princessPoly(g,[...curve(X([[8,-5.4],[15.6,-5],[21,-3.4]]),8),...X([[22.4,-.4]]),...curve(X([[24,-1.6],[28,1.4],[30.4,6],[30,10.4],[27,11.6],[22.6,10]]),8),...X([[20.6,7]]),...curve(X([[19.4,8],[14,4.4],[8,2]]),8)],D.e,D.w);
  princessFill(g,blob(X([[9,-3.6],[15.6,-3.4],[20.4,-1.8],[24.6,1],[27.6,4.6],[23,2],[17,-1.4],[9,-2.2]])),D.s);
  for(const p of [12,16,20,24])ln([[p,(p-14)*.42+1.6],[p+2.2,(p-14)*.62+3.2]],D.s);ln([[8,-1.6],[15,-.6],[21,2.6],[25.4,6.4],[28,9.2]],D.q)},
 hair(g,c){creamPuffs(g,[[54.4,49.6,1.6],[55,46.6,2.2],[38,49.4,2],[37.4,46.2,2.4],[38.4,42.6,2.8],[54,42.8,2.8],[42,40.4,3],[50.6,40.4,3],[46.4,39.4,3.2]],creamCHICK)},
 over(g,c){const E=creamEGG;rowsG(g,34,50,[
  'e.......e.......e.......e',
  'ee.....eLe.....eLe.....ee',
  'eLe...eLlLe...eLhLe...eLe',
  'elLe.eLlllLe.eLhhhLe.eLse',
  'ellLeLllhhhLeLhhhhhLeLsse',
  'elllLlhhhhhhLhhhhhhhLssse',
  '.ellllhhhhhhhhhhhhhhhsse.',
  '.elllhhhhhhhhhhhhhhhssSe.',
  '..ellhhhhhhhhhhhhhhssSe..',
  '...eshhhhhhhhhhhhssSSe...',
  '....eeshhhhhhhsssSSee....',
  '......eesssssssSSee......',
  '........eeeeeeeee........'].join('/'),E);
  for(const [x,y,k] of [[38,57,1],[42,59,0],[45,57,1],[49,60,0],[51,57,0],[54,57,1],[48,58,2]])g.rect(x,y,k?1:2,k===1?2:1,k===1?E.P:E.k)},
 top(g,c){const E=creamEGG;rowsG(g,34,28,[
  '.......eeeee...........',
  '.....eelllllee.........',
  '....eelllllhhhee.......',
  '...elllllllhhhhhe......',
  '..elLLllllhhhhhhhe.....',
  '..elLlllhhhhhhhhhse....',
  '.ellLlllhhhhhhhhhhse...',
  '.elllllhhhhhhhhhhsse...',
  '.elllllhhhhhhhhhsssSe..',
  'elllllhhhhhhhhhssssSe..',
  'ellllhhhhhhhhhssssssSe.',
  'elllhhhhhhhhhssssLLsSe.',
  'ellhhhhhLLhhssssLeeLSe.',
  'elhhhhhLeeLssssLe..eLLe',
  'eLhhhhLe..eLssLe....ee.',
  '.eLhhLe....eLLe........',
  '..eLLe......ee.........',
  '...ee..................'].join('/'),E);
  for(const [x,y,k] of [[38,37,1],[42,34,0],[45,37,1],[49,33,1],[51,37,0],[41,40,0],[47,33,2]])g.rect(x,y,k?1:2,k===1?2:1,k===1?E.P:E.k);
  rowsG(g,39+(sin(c.ph*.9)>.3?1:0),17,[
  '......eee..',
  '....eewwwe.',
  '...ewwwwwwe',
  '..ewwwwwqwe',
  '.eewwwwqwwe',
  'ewwewwqwse.'].join('/'),creamDOWN);rowsG(g,39,23,[
  'ewwwwwqwse.',
  '.ewwwqwwwse',
  '.ewwwqwwee.',
  '..eewqwse..',
  '....eqee...',
  '....eqe....'].join('/'),creamDOWN);
  rowsG(g,40,28,'..D.D../.DgDgD./DgGgGgD/.DDgDD.',E)}};
// 10: a white strawberry with pink seeds and a collar of leaves. Curls in vanilla, a satin ribbon at the side, a skirt of whipped cream, and a drop of milk flies off
const creamSNO={e:'#b980c4',d:'#e0b8e0',s:'#f6e1f3',h:'#fff6fa',l:'#ffffff',L:'#ffffff',r:'#f0457f',D:'#479f80',G:'#8ad9ae',g:'#c6f4d4',M:'#edfdf0'},creamVAN={e:'#d2807f',d:'#f3bfa6',s:'#ffe0c8',h:'#fff2de',l:'#fffaf0',L:'#ffffff'},creamICE={e:'#4d86c9',S:'#6ba4e2',s:'#8dc0f2',h:'#b4dbfb',l:'#dcf0ff',L:'#ffffff'};
// a sprite that leans: every column slides down by k for each pixel to the right
const creamLean=(g,x,y,rows,C,k,cx=0)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(C[r[i]])g.set(x+i,y+j+round((i-cx)*k),C[r[i]])});
// a ruffle of whipped cream from p0 to the hem at p1, w0 to w1 wide, with n lobes and a seed in every lobe
const creamRuffle=(g,c,p0,p1,w0,w1,n,C,cv=4,A=1.4)=>{const at=(u,s)=>{const p=c.r*.4+u*28,z=cl((p-p0)/(p1-p0)),v=s/lerp(w0,w1,Math.sqrt(z)),f=(v*n/2+99+(n%2?.5:0))%1,k=Math.sqrt(max(0,1-(2*f-1)**2));return[p,v,f,p1-cv*v*v+3.4*(k-.75)-p]};
 princessCloth(g,c,{L:28,A,e:C.e,u0:-.3},(u,s)=>{const [p,v,f,z]=at(u,s);return p>=p0&&abs(v)<=1&&z>=0},(u,s,d)=>{const [p,v,f,z]=at(u,s),w=min(f,1-f);return w<.09?C.d:p-p0<2.4?C.s:w<.2&&z>1.6?C.s:z<3.2?C.L:f<.42?C.h:C.l});
 for(let i=0;i<n;i++){const v=(i+.5)/n*2-1,[x,y]=creamAt(c,p1-cv*v*v-4,v*w1*.95,A);g.rect(x,y,1,2,C.r)}};
EVO.m10={name:'Snow berry',lv:10,r:8.6,pal:{r:'#dd8199',o:'#ffe6e3',l:'#fff3ef',p:'#fffaf5',b:'#ffa3b9',m:'#cf3f68'},
 under(g,q){const C=creamSNO,c=creamCalm(q);creamRuffle(g,c,16,29,12,17,5,C);creamRuffle(g,c,9,20.8,9,13.6,4,C);
  for(const [i,p,s] of [[0,30,8],[1,28,1],[2,27,13]]){const t=(c.ph*.05+.4+i*.37)%1,[x,y]=creamAt(c,p+t*(i?5:6.4),s+t*2,1.4);t>.9?g.set(x,y,C.e):i?rowsG(g,x-1,y-2,'.e./eLe/ehe/.e.',C):rowsG(g,x-2,y-4,'..e../.eLe./.eLe./eLhse/eLhse/ehsse/.eee.',C)}},
 hair(g,c){const C=creamVAN,L=[[37,52.6,4],[57.4,52,3.6],[34,46,4.9],[58.6,45,4.4],[35.8,37.8,5.2],[57,37.6,4.8],[42.6,33.6,5],[50.4,33,5]];creamPuffs(g,L,C,{all:1});
  // a swirl in every curl
  for(const [x,y,r] of L)for(let t=0;t<=1;t+=.05){const a=-1+t*4.7,k=r*(.6-.36*t);g.set(x+cos(a)*k,y+sin(a)*k,'#efb295')}
  princessHair(g,[[[50.6,36,2.2],[46,37,2.8],[42,40,2.6],[40,44.4,2],[39.6,48.6,1]],[[50.6,36,2],[53.8,38.4,2.4],[55.8,42.4,1.8],[56,46.6,.9]],[[50.8,36.4,1.7],[49.6,39.6,1.7],[47,41.6,1.3],[45.4,40.4,.7]]],{...C,e:'#e3a390'});
  for(const [x,y] of [[32,41],[40,37],[46,34],[37,49],[60,41]])g.rect(x,y,1,2,creamSNO.r)},
 over(g,c){rowsG(g,34,50,[
  'DD.....................DD',
  'DgDD.................DDgD',
  'DgMgDD.............DDgGGD',
  '.DgMgGDDD.......DDDgGGGD.',
  '.DggMgGGGDDDDDDDGGgMgGGD.',
  '..DGggGDDGggGGGGDDgMgGD..',
  '...DGGDgDDGgMgGDDgDGGD...',
  '....DDgMgDGgMgGDgMgDD....',
  '......DgGDDgMgDDGgD......',
  '......DGD.DgMgD.DGD......',
  '.......D...DgD...D.......',
  '............D............'].join('/'),creamSNO)},
 top(g,c){const C=creamICE,w=sin(c.ph*.9);
  for(const [P,k] of [[[[56,34],[59.4,35],[62.6,39],[64+w*.4,43],[66+w*.6,47],[62.4+w*.6,46.4],[61+w*.6,49],[60+w*.3,44],[57.6,39]],C.h],[[[53.6,35],[56.8,35],[58.4,40],[58.6+w*.3,45],[60+w*.5,50],[57+w*.5,48.6],[54.8+w*.5,50.6],[55.4+w*.3,45],[55,40]],C.s]]){princessPoly(g,P,C.e,k);for(const [x,y] of curve([P[0],P[1],P[2],P[3]].map(([x,y])=>[x-1.6,y+1.4]),8))g.set(x,y,C.l)}
  creamLean(g,43,25,[
  '....eeee.......eeeee...',
  '..eelllhe....eelllhhe..',
  '.elLLlhhhe..elLLlhhhse.',
  'elLLlhhhhse.elLlhhhhhse',
  'elLlhhhhhsseslhhhhhhsse',
  'ellhhhhSSseeesShhhhhsse',
  'elhhhhSSheLLleSShhhhsse',
  'ehhhhhhhseLllheshhhhsSe',
  'ehhhhSSSSelhhseSSShhsSe',
  'eshhhhhhseshhseshhhhsSe',
  '.eshhhhsseesseesshhsSe.',
  '.eesshhse.eeeee.esssee.',
  '...eeee.........eeee...'],C,.26,11)}};
// 18: a snowdrop that dances. Three white petals for a cap, a bell of petals for a skirt, mint ribbons and dew
const creamDRO={e:'#8db5a6',d:'#b5d5c8',s:'#d7ede3',h:'#f1faf5',l:'#ffffff',L:'#ffffff',D:'#62b08a',G:'#9fe0b0',g:'#caf3cc',M:'#edfde9',w:'#b9defd',W:'#ffffff',b:'#74aede'},creamMIN={e:'#7eab9d',d:'#9ec6b8',s:'#b4d6c9',h:'#d0e7dd',l:'#ebf7f1',L:'#ffffff'},creamRIB={e:'#5bb29b',d:'#7fd0ba',s:'#93dcc7',h:'#b9efdd',l:'#defaf0',L:'#ffffff'},creamBAL={e:'#d9789f',s:'#f6acc6',h:'#ffcadb',l:'#ffe6ee',L:'#ffffff',D:'#5fae86',G:'#9adfae'};
// a drop of dew with a glint, n 0 small, 1 big
const creamDew=(g,x,y,n=1)=>rowsG(g,round(x)-2,round(y)-2,n?'..b../.bWb./bWwwb/bwwwb/.bbb.':'.bb./bWwb/bwwb/.bb.',n?creamDRO:{...creamDRO,b:'#93c6ee',w:'#d3ebff'});
// a petal inside the outline P that hangs from a to b: a vein in the middle, shade on one side, green at the tip
const creamPetal=(g,P,[ax,ay],[bx,by],C,z=.3)=>{const L=Math.hypot(bx-ax,by-ay),X=(bx-ax)/L,Y=(by-ay)/L,n=Y*.6-X*.8>0?1:-1;creamPaint(g,g.poly(g.mask(),blob(P)),C.e,(x,y,d)=>{const t=((x-ax)*X+(y-ay)*Y)/L,q=((x-ax)*Y-(y-ay)*X)*-n;return t>1-z*.5&&d>1.5?C.G:t>1-z?C.g:abs(q)<.55&&t>.22?C.d:q<-1.4?C.s:q>.6&&t<.7?C.L:C.h})};
EVO.m18={name:'Snowdrop dancer',lv:18,r:9.4,pal:{r:'#d9949c',o:'#ffdedb',l:'#ffefe9',p:'#fffaf4',b:'#ffa9b9',m:'#c95a7c'},
 under(g,q){const c=creamCalm(q),X=princessX(c,28,1.6),C=creamDRO;for(const k of [-1,1])princessHair(g,[X([[6,k*6],[12,k*14],[18,k*15],[22.6,k*(k>0?18.8:15)],[26.4,k*(k>0?17.8:12)],[28.8,k*(k>0?14:8.8)]]).map((p,i)=>[...p,[1.6,2,1.9,2,1.7,.9][i]])],creamRIB);
  // the bell: wide petals over shorter ones that are green at the tip
  const B=p=>p<4?.1:13.4*Math.pow(cl((p-4)/10),.5)+max(0,p-19)*.4,bell=(o,E,dp,k,e,col)=>{const at=(u,s)=>{const p=c.r*.4+u*28,v=s/B(p),t=Math.asin(cl(v,-1,1))/PI+.5,f=(t*3+o)%1;return[p,v,f,E+dp*Math.pow(sin(PI*f),k)-3*v*v-p]};
   princessCloth(g,c,{L:28,A:1.6,e,u0:0,u1:1.05,M:20},(u,s)=>{const [p,v,f,z]=at(u,s);return p>4&&abs(v)<=1&&z>=0},(u,s,d)=>{const [p,v,f,z]=at(u,s);return col(p,v,f,z,d)})};
  bell(.5,21.6,3.6,.7,C.D,(p,v,f,z,d)=>d<2.1?C.M:z<6?C.G:C.g);
  bell(0,19.4,10.8,1.05,C.e,(p,v,f,z,d)=>{const q=abs(f-.5);return q>.45?(p>14?C.e:C.d):z<6.4-6*q&&d>1.6?(z<4.4-9*q?C.G:C.g):q<.035&&p>12?C.d:p<13?C.s:f>.54?(q>.32?C.h:C.l):f<.24?C.s:C.h});
  for(const [p,s,i] of [[20,3,0],[17.6,-10,1],[29,-6.6,2]]){const [x,y]=creamAt(c,p,s,1.6);(c.ph*.6+i*2)%6<4.6&&creamDew(g,x,y,0)}},
 hair(g,c){const C=creamDRO;princessHair(g,[[[47,36,3],[41.4,38,3],[38,43,2.8],[38,49.4,1.9]],[[47,36,3],[53.4,38,2.8],[56.8,43,2.2],[57,49,1.4]]],creamMIN);
  creamPetal(g,[[45.6,33],[39,33.4],[33,39],[30.4,46],[31,54.6],[35,51],[37,45],[41,38.4]],[42,35],[32,53],C);creamPetal(g,[[47.4,33],[54,33.4],[60.4,39],[63.4,46],[62.4,54],[58.8,50],[57,44],[52.6,38.4]],[51,35],[61.4,53],C);creamPetal(g,[[46.5,32],[42.4,35.4],[43,39.6],[46.6,43.6],[50.2,39.6],[50.6,35.4]],[46.5,32],[46.6,43],C,.36)},
 over(g,c){rowsG(g,39,53,[
  '..eee.......eee..',
  '.elLhee...eelhhe.',
  'elLhhhseeeshhhhse',
  'elhhssselLessshse',
  'ehhsseselhesesshe',
  '.eee.ehseeshe.ee.',
  '....ehhse.ehse...',
  '....ehse..eehse..',
  '....ese.....ese..',
  '.....e.......e...'].join('/'),creamBAL);princessCharm(g,48,59)},
 top(g,c){const w=sin(c.ph*.9)*.8,C=creamDRO;strand(g,[[46.4,30,1.3],[45.4,24.6,1.3],[47.6+w*.4,19,1.3],[53+w,17.4,1.3],[56.4+w,20.6,1.2],[54+w,23.4,1]],C.D,C.G);
  rowsG(g,42,27,['..DDDDD..','.DgMggGD.','DgMgggGGD','DgMggGGGD','DggggGGGD','.DDDDDDD.'].join('/'),C);creamDew(g,55+w,26)}};
// 25: a mermaid. Her hair runs from aqua to lilac and floats as if under water; the scales of her tail are strawberry skin with seeds
const creamMER=[['#2f9aa9','#4fbcc6','#74d3d6','#9ce6e3','#cbf6f1'],['#3f8fc2','#62b1dc','#84c9eb','#abdff6','#d6f2fd'],['#5f7dcf','#849fe8','#9fb8f5','#c0d2fc','#e1eaff'],['#7f6ac9','#a48de6','#baa5f3','#d4c4fc','#ede4ff'],['#a566c4','#c68ce2','#daa8f0','#ecc7f9','#f9e7ff']],creamKEY={e:'~0',d:'~1',s:'~2',h:'~3',l:'~4',L:'#ffffff'},
 // hair is drawn with creamKEY first, then every pixel gets the tones that belong to its place: n(x, y) runs from 0 to the last list
 creamRun=(g,T,n)=>{const c=g.c;for(let i=0;i<c.length;i++){const k=c[i];if(k&&k[0]==='~')c[i]=T[max(0,min(T.length-1,floor(n(i%BW,i/BW|0))))][+k[1]]}},
 creamSEA={e:'#cf5f8c',p:'#ffb3cb',L:'#ffeaf1',s:'#f58aae',E:'#dd8a45',o:'#ffc27a',O:'#ffe9c0',b:'#8cc6f2',W:'#ffffff',q:'#b39ad0',w:'#f3e6fb'},
 // a fin like glass at the end of the tail: rays, and windows through which one can see. a its direction, z its size
 creamFin=(g,x0,y0,a,z,ph)=>{const A=cos(a),B=sin(a),w=sin(ph)*.5,S=[[-.6,.9],[1.6,2.2],[3,4.8],[4,8],[6.4,10.8+w],[10+w,10.8+w],[12.4,8],[12.6,4.6],[10.8,1.9],[8.8,.4]],P=[...S.map(([u,v])=>[u,v]),...S.map(([u,v])=>[u,-v]).reverse()].map(([u,v])=>[x0+(u*A-v*B)*z,y0+(u*B+v*A)*z]),m=g.poly(g.mask(),blob(P,4)),d=g.dist(m),[X0,Y0,X1,Y1]=m.b;
  for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*BW+x;if(!m[i])continue;const X=x+.5-x0,Y=y+.5-y0,u=(X*A+Y*B)/z,v=abs(Y*A-X*B)/z,R=Math.hypot(u,v),f=Math.atan2(v,u)*4.4%1,o=g.c[i],K=d[i]<=1.1?'#9d7de2':R<4?'#ffb3d6':f<.34?(R<7?'#ffe6f4':'#ffffff'):R<7?'#efc9f0':R<10?'#dccbfb':'#efe6ff';g.c[i]=o&&d[i]>1.1?mix(o,K,.62):K}};
EVO.m25={name:'Mermaid',lv:25,r:10,pal:{r:'#d98a9c',o:'#ffdcd4',l:'#ffece6',p:'#fff8f2',b:'#ffa0b4',m:'#c9507a'},
 under(g,q){const c=creamCalm(q),up=creamUp(c),X=P=>P.map(([p,s,w])=>[...creamAt(c,p,s-5*up,2),w]);
  for(const [x,v,o,n] of [[17,1.3,0,1],[21,1.7,21,0],[62,1.5,9,1],[63,1.9,30,0]]){const y=57-(c.ph*v+o)%41;rowsG(g,round(x+sin(c.ph*.6+o))-2,round(y),n?'.bbb./bWb.b/b...b/b..Wb/.bbb.':'.bb./b..b/bW.b/.bb.',creamSEA)}
  princessHair(g,[[[2,8,4],[8,14.6,4.6],[13.6,17.4,4],[16.4,20,3.1],[14.8,23,2.4],[11.6,22.8,1.6],[12.2,20.8,.9]],[[2,6,5],[10,10.4,5.2],[17.6,11,4.8],[22.8,14,3.8],[24.2,17.8,2.8],[21.8,20.4,2],[19.8,18.8,1.2]],[[2,1.6,5],[10,3,5.4],[19,3.6,5],[27,7,4],[31.4,12,2.8],[29,15.4,2],[26.8,13.4,1.2]]].map(X),creamKEY);
  creamRun(g,creamMER,(x,y)=>(Math.hypot(x-46,y-46)-13)/4.4+.5*sin(x*.9-y*.6));
  // a string of pearls through the hair
  creamBeads(g,[[14,13],[17.4,10.2],[21,7.8],[24.6,7.4],[28,9.4],[29.6,12.6]].map(([p,s])=>creamAt(c,p,s-5*up,2)),3.4);
  // the tail: rows of scales and a few seeds, then the fin
  const low=1-.3*cl((-2.6-c.wind)/.3),T=X([[1,-9.4,5],[6,-15,5.3],[11.4,-17.8,4.9],[16.6,-16,3.8],[19.2,-11.4,2.6],[20.2,-7.2,1.8]].map(([p,s,w])=>[p,s*low+5*up,w])),V=curve(T,8),N=V.length-1,m=g.mask();for(const [x,y,w] of V)g.disc(m,x,y,w);
  const [ox,oy]=V[N>>1].map(round);creamPaint(g,m,'#c9487f',(x,y,d)=>{const X=floor(x)-ox+400,Y=floor(y)-oy+300,r=floor(Y/3),q=(X+(r&1)*2)%4,z=Y%3;return z===0&&q%2===0||z===1&&q===1?'#ec71a2':z===2&&q===1?'#ffd3e2':d<2.1&&y>oy+2?'#f27fab':'#ff9dc0'});
  for(const [i,n] of [[.3,-2],[.4,1.6],[.52,-1.4],[.62,1],[.74,0]]){const j=floor(i*N),[x,y]=V[j],[X1,Y1]=V[j+1],a=Math.atan2(Y1-y,X1-x);g.rect(x-sin(a)*n,y+cos(a)*n,1,2,'#fff3b8')}
  const [x1,y1]=V[N],[x0,y0]=V[N-5];creamFin(g,x1,y1,Math.atan2(y1-y0,x1-x0)*.6+(c.wind+.95)*.4,1,c.ph)},
 hair(g,c){princessHair(g,[
   [[49,35,3],[42,36.4,4],[36.4,41,4],[34.4,47,3.6],[36.8,52,3.2],[34.4,56.6,2.4],[31.4,57,1.3]],
   [[49,35,3],[55,36.8,3.6],[58.6,42,3.2],[57.8,48,2.8],[60.2,53,2.3],[58.6,57,1.7],[56.2,57,.9]],
   [[49,35.4,2.6],[43.6,38.4,3],[40,43,2.6],[39.2,48,2],[40.6,51.6,1.1]],
   [[49,35.4,2.4],[53.8,38.4,2.6],[56.2,43,2],[56,47.6,1.1]]],creamKEY);creamRun(g,creamMER,(x,y)=>(y-44)/4.2+.4*sin(x));creamSoft(g,c,creamMER[0][0],'#58bcc7');creamSoft(g,c,creamMER[1][0],'#6bb0dc')},
 top(g,c){const C=creamSEA;rowsG(g,31,28,[
  '....eeeee....',
  '.eeeLLsLLeee.',
  'eLLsLLsLLsLLe',
  'eLLsLLsLLsLLe',
  'epLLsLsLsLLpe',
  'epLLsLsLsLLpe',
  '.eppLsssLppe.',
  '..eppLsLppe..',
  '...eepspee...',
  '...epLLLpe...',
  '...eeeeeee...'].join('/'),C);rowsG(g,44,27,[
  '...E...',
  '..EOE..',
  'EEEOoEE',
  'EOOOooE',
  '.EOooE.',
  '.EoooE.',
  'EooEooE',
  '.EE.EE.'].join('/'),C);creamBeads(g,[[52,35.6],[55.6,36.8],[58,39.4],[59,43]],3.4)}};
// 31: a princess of snow. Her gown is a winter hill and a tiny village with lit windows lies along its hem
const creamSIL={e:'#8a8fc6',d:'#b3b9e2',s:'#cdd3f0',h:'#e8ecfb',l:'#f9faff',L:'#ffffff'},creamFUR={e:'#9db0de',d:'#cbd7f3',s:'#e4ebfb',h:'#f8fbff',l:'#ffffff',L:'#ffffff'},
 creamVIL={b:'#8fb0e2',S:'#ffffff',r:'#f28a9d',w:'#ffeed6',e:'#c98a72',y:'#ffd257',Y:'#fff3b8',d:'#d0708a',t:'#74c4ab',g:'#d2f7e6',G:'#a5e5cb',n:'#c49a7c',k:'#ffc53d'},
 creamHOUSE=[ // a house, a smaller one, a chapel with a star, two firs
  '....b..../...bSb.r./..bSSSbS./.bSSrSSb./bSSrrrSSb/SSrrrrrSS/.ewwwwwe./.eyywdde./.eyywdde.',
  '...b.../..bSb../.bSrSb./bSrrrSb/.ewwwe./.ewyye./.ewyye.',
  '...k.../..kYk../...k.../...b.../..bSb../..bSb../.bSrSb./.bSrSb./bSrrrSb/.ewwwe./.ewywe./.eyyye./.eyyye.',
  '...t.../..tSt../..tgt../.tSgGt./.tgGGt./tSSgGGt/tggGGGt/ttttttt/...n...',
  '..t../.tSt./.tgt./tSgGt/tgGGt/ttttt/..n..'].map(r=>r.split('/')),
 creamFLAKE=(g,x,y,n)=>rowsG(g,round(x)-(n?3:1),round(y)-(n?3:1),n?'...b.../.b.b.b./..bWb../bbWWWbb/..bWb../.b.b.b./...b...':'.b./bWb/.b.',{b:'#8dbbf0',W:'#ffffff'});
EVO.m31={name:'Snow princess',lv:31,r:10.2,pal:{r:'#c99ab4',o:'#ffe2e2',l:'#fff0ee',p:'#fffaf8',b:'#ffa6bc',m:'#c0507e'},
 under(g,c){for(const [x,v,o,n] of [[61,.9,30,1],[63,1.2,8,0],[59,1.1,20,0],[17,1,4,0],[19,.8,24,1]])creamFLAKE(g,x+sin(c.ph*.45+o)*1.3,17+(c.ph*v+o)%41,n);
  const ax=c.wind*.8-1.57*.2+sin(c.ph*1.1)*.03,z=.72+.28*min(1,c.len),turn=a=>Math.atan2(sin(a),cos(a)),R=t=>(26.4-3.4*cl((t+.15)/.9)-2.4*cl((-t-.75)/.5))*z,
   V=[[-1.12,4],[-.86,1],[-.57,3],[-.28,0],[.02,2],[.34,3],[.62,0],[.9,4]].map(([t,n])=>[c.x+cos(ax+t)*(R(t)-1.5),c.y+sin(ax+t)*(R(t)-1.5),creamHOUSE[n],n]).sort((a,b)=>a[1]-b[1]);
  const m=creamMask(g,8,8,76,76,(x,y)=>{const dx=x-c.x,dy=y-c.y,t=turn(Math.atan2(dy,dx)-ax);return t<1.06&&t>-1.24&&Math.hypot(dx,dy)<R(t)});
  for(const [x,y,H] of V)g.disc(m,x,y+2,H[0].length*.5+1.4,2.7);
  creamPaint(g,m,'#7fa6e2',(x,y,d)=>{const dx=x-c.x,dy=y-c.y,t=turn(Math.atan2(dy,dx)-ax),r=Math.hypot(dx,dy),f=cos(t*11+.4),b=r-R(t)+4.6+.9*cos(t*9);return b>0?(b<1?'#cfe2fa':'#ffffff'):f>.62?'#dff0ff':f>-.3?'#bfdefb':f>-.8?'#a5cbf6':'#8fb9ee'});
  for(const [x,y,H,n] of V){rowsG(g,round(x-H[0].length/2),round(y)-H.length+1,H.join('/'),(c.ph*.35+x*.4)%5<1?{...creamVIL,y:'#ffe89a'}:creamVIL);g.rect(round(x)-2,round(y)+1,5,1,'#ffffff')}
  for(const [t,r,i] of [[-.96,17.6,0],[-.6,16.4,1],[-.32,18,2],[.05,16.6,3],[.3,17.4,4]]){const x=c.x+cos(ax+t)*r*z,y=c.y+sin(ax+t)*r*z;(c.ph*.6+i*1.7)%6<1.6?star4(g,x,y,'#ffffff',1):g.set(x,y,'#ffffff')}
  // the fur collar
  const F=[];for(const i of [0,8,1,7,2,6,3,5,4]){const a=-.06+i*.407;F.push([46.8+cos(a)*13.4,48+sin(a)*10.6,3.7,3.4])}creamPuffs(g,F,creamFUR)},
 hair(g,c){const C=creamSIL,w=sin(c.ph*1.1)>.4?1:0;princessHair(g,[
   [[48,35.4,3],[42.6,36.2,3.4],[38.2,39.4,3.5],[36,43.6,3.2]],[[48,35.4,3],[53.4,36.6,3.2],[56.8,39.6,3.2],[59.2,43.6,3]],[[48,35.6,2.4],[43.8,38.8,2.4],[40.8,42.6,2],[40.4,46.4,1.1]],[[48,35.6,2.2],[52.4,38.8,2.2],[55,42.4,1.7],[55.4,46,.9]]],C);
  // two curls that turn like corkscrews
  rowsG(g,32,44,['.edddddd.','eLLLhhsde','eLLhhsdhe','ehhhsdlse','.esddLhse','eedhLLhse','ehhLLhhde','ehhhhhsde','esshhsdhe','.eedddlse'].join('/'),C);rowsG(g,32+w,54,['..ehLLhse','..eLhhsde','...esshe.','....eee..'].join('/'),C);
  rowsG(g,55,44,['.dddddde','eLLhhsde','ehhhsdhe','eshsdlse','.edddLhse','.ehhLLhse','.ehLLhsde','.ehhhsdhe','..essdhse'].join('/'),C);rowsG(g,56+w,53,['.ehLLhe','.ehhsde','..eshe.','...ee..'].join('/'),C);
  for(const x of [35,59])rowsG(g,x-2,42,'GPrrG/grrRg/..R..',{P:'#ffc0ca',r:'#f0405f',R:'#b81f4a',G:'#5fb39a',g:'#a5e5cb'})},
 over(g,c){princessCharm(g,48,59)},
 top(g,c){rowsG(g,37,23,[
  '..........e..........',
  '.........eLe.........',
  '.........eLe.........',
  '.....e...eLhe..e.....',
  '....eLe..eLhe.eLe....',
  '....eLe.eLLhe.eLhe...',
  '.e..eLheeLLhseeLhe.e.',
  'eLe.eLheeLLhseeLheeLe',
  'eLhdLLhdLLLhsdLLhdLLe',
  'eLhdLLhdLLLhsdLLhdLhe',
  'eLhdLLhdLLLhsdLLhdLhe',
  '.eLdLhsdLLhhsdLhsdhe.',
  '..edLhsdLLhhsdLhsde..'].join('/'),{e:'#6b9fdf',L:'#ffffff',h:'#d7ecff',s:'#b5d8fa',d:'#94bdf0'});
  for(const [x,y,a] of [[44,36,2.9],[50,36,.25],[40.6,37.4,2.4],[53.4,37.4,.7]])princessLeaf(g,x,y,a,5,1.7,['#5fb39a','#a5e5cb','#dcfaeb']);
  for(const [x,y] of [[45,34],[48,34],[40,36],[53,36],[47,36]])rowsG(g,x-1,y,'Prr/rrR/.R.',{P:'#ffc0ca',r:'#f0405f',R:'#b81f4a'})}};
// 37: a dragonfly fairy. Four long wings of glass with a pink shimmer, a water lily for a cap, a gown of ripples with lily pads
const creamPOND={e:'#4a9fba',d:'#8fd3dd',s:'#a6e2e7',h:'#c6f1f0',l:'#e2faf8',L:'#ffffff',D:'#5cb391',G:'#9fe2b6',g:'#c9f5d2',M:'#effdea',v:'#80cda1',r:'#d9668f',q:'#ff9fc2',p:'#ffc6da',P:'#ffe3ec',W:'#ffffff',y:'#ffc94d',Y:'#fff0a8',o:'#e8a23a'},creamHON={e:'#dca468',d:'#efc890',s:'#fbdfb0',h:'#ffeecb',l:'#fffae9',L:'#ffffff'},
 // a dragonfly's wing of glass: a its angle to the wind, L long, W wide. Panes between fine veins, and the shimmer wanders from pane to pane. It leaves its shape in c.glass, so that a gown can shine through
 creamGLASS=[['#ffffff','#dcf7fa','#c3eff5','#f3fdff'],['#ffffff','#e6e9ff','#ffe3f2','#d5f4f9'],['#ffc6e2','#ffffff','#ffdcee','#f3dcff']], // near her, in the middle, at the tip
 creamWing=(g,c,a,L,W,n)=>{const x0=c.x+c.wd,y0=c.y+c.wy,A=cos(c.wind+a),B=sin(c.wind+a),k=a<0?-1:1,w=t=>t<0||t>1?0:Math.pow(sin(PI*Math.pow(t,1.55)),.42),m=creamMask(g,min(x0,x0+A*L)-W-1,min(y0,y0+B*L)-W-1,max(x0,x0+A*L)+W+1,max(y0,y0+B*L)+W+1,(x,y)=>{const u=(x-x0)*A+(y-y0)*B,v=((y-y0)*A-(x-x0)*B)*k,t=u/L;return t>.05&&(t<.2?abs(v)<1.1+W*t:v>-W*1.05*w(t)&&v<W*.8*w(t))}),d=g.dist(m),G=c.glass=c.glass||new Uint8Array(BW*BW),[X0,Y0,X1,Y1]=m.b;
  for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const i=y*BW+x;if(!m[i])continue;const X=x+.5-x0,Y=y+.5-y0,u=X*A+Y*B,v=(Y*A-X*B)*k,t=u/L,z=(u-v*.7)/5.2+n*.37,f=z-floor(z),h=v>-.2?1:0;
   if(d[i]<=1.1){g.c[i]=t>.78?'#9a86d8':'#4fa8c4';G[i]=1}else if(t>.86&&t<.93&&v>W*.2){g.c[i]='#c77fc9';G[i]=1}else if(abs(v+.2)<.52||(f<.17&&t>.3)){g.c[i]='#9bdbe6';G[i]=1}else{g.c[i]=creamGLASS[t<.5?0:t<.7?1:2][(floor(z)*3+h*2+n+floor(c.ph*.45))&3];G[i]=2}}};
EVO.m37={name:'Dragonfly fairy',lv:37,r:10.4,pal:{r:'#dc96ac',o:'#ffdde0',l:'#ffeeec',p:'#fffaf6',b:'#ffa4ba',m:'#c04f7c'},
 wings(g,c){const f=.05*sin(c.ph*1.7);[[-1.4-f,30],[-.74-f*.6,31.4],[1.66+f,32],[.68+f*.6,33]].forEach(([a,L],n)=>{const x=cos(c.wind+a),y=sin(c.wind+a);const l=min(L,x>.1?24/x:99,x<-.1?31.4/-x:99,y>.1?17/y:99);creamWing(g,c,a,l,4.9,n);if(n>1){const k=n>2?-5.6:4.6;princessGlit(g,c,c.x+x*l*.86+y*k,c.y+y*l*.86-x*k,n*2.4,'#ffd257')}})},
 under(g,c){const C=creamPOND,keep=g.c.slice(),A=1.4,L=28,W0=p=>4+9*Math.pow(cl((p-5)/20),.85);
  // the gown is a pond: rings of water run to the hem, where lilies float; lily leaves lie round the waist
  princessCloth(g,c,{L,A,e:'#3a8fb4'},(u,s)=>{const p=c.r*.4+u*L,v=s/W0(p);return p>4&&abs(v)<=1&&p<27.4-3.4*v*v+.7*cos(v*PI*5)},(u,s,d)=>{const p=c.r*.4+u*L,v=s/W0(p),z=27.4-3.4*v*v-p,q=(z+c.ph*.34+90)%5;return z<1.8?'#ffffff':q<1?'#ecfcfc':q<2?'#6cbfd5':v>.35?'#a9e5ea':v<-.5?'#74c6d9':'#8ed7e3'});
  for(const [a,l] of [[-.6,10],[.6,10],[0,11.4]]){const [x,y]=creamAt(c,5.6,0,A),A1=c.wind-a;creamPaint(g,g.poly(g.mask(),princessLeafP(x,y,A1,l,4.4,.7)),C.D,(X,Y,d)=>{const v=(Y-y)*cos(A1)-(X-x)*sin(A1);return abs(v)<.5?C.v:d<2.1?C.M:v<0?C.g:C.G})}
  for(const [p,s,n] of [[23.4,10.6,0],[22.6,-10.6,0],[27,0,1]]){const [x,y]=creamAt(c,p,s,A);rowsG(g,round(x)-(n?5:4),round(y)-4,n?'.....r...../..r.rqr.r../.rqrrWrrqr./rpqrpWprqpr/rqpWrWrWpqr/.rqpWyWpqr./DDrrrYrrrDD/.DGGvGvGGD./..DDDDDDD..':'....r..../.r.rqr.r./rqrrWrrqr/rpqrWrqpr/.rpWyWpr./DDrrrrrDD/.DGGvGGD./..DDDDD..',C)}
  // the wings are glass: what lies behind them shines through
  if(c.glass)for(let i=0;i<keep.length;i++)if(c.glass[i])g.c[i]=c.glass[i]<2||!g.c[i]?keep[i]:mix(g.c[i],keep[i],.86)},
 hair(g,c){const w=sin(c.ph*1.1)*.5;princessHair(g,[[[42,39,2.6],[37.8,42.6,2.9],[36.6,47.4,2.8],[38,52,2.4],[41,54+w*.4,1.7],[42.4,52.4,.9]],[[54,39,2.4],[57.2,42.8,2.6],[58.2,47.2,2.4],[57,51.4,2],[54.8,53.2+w*.4,1.4],[53.8,52,.8]],[[49,38.4,2.4],[44.4,40.4,2.5],[41.4,43.6,2],[40.6,47,1.2]],[[49,38.4,2.2],[53.2,40.4,2.3],[55.4,43.6,1.7],[55.6,46.6,.9]]],creamHON);
  creamSoft(g,c,creamHON.e,'#e8ba82');
  // the shade of the brim, then the brim: a lily pad with a notch
  for(let x=35;x<60;x++)for(const y of [41,42]){const k=g.get(x,y);if(k===creamHON.h||k===creamHON.l||k===creamHON.L||k===creamHON.s)g.set(x,y,y<42?creamHON.d:creamHON.s)}
  rowsG(g,33,34,[
  '......DDDDDDDDDDDDDDDD......',
  '...DDDggggMMMgggGGGGGGDDD...',
  '.DDggMMMMggggvgGGGGvGGGGGDD.',
  'DggMMMggggGGvGGGGGvGGGGGGGGD',
  'DgMgggGGGGGvGGGGGvGGGDDGGGGD',
  '.DDgGGGGGGGGGGGGGGGDD.DDGDD.',
  '...DDDDDDDDDDDDDDDDD....D...'].join('/'),creamPOND)},
 over(g,c){rowsG(g,37,53,[
  '.DD...............DD.',
  'DgMDD...........DDgGD',
  'DggMgDD.......DDgGGGD',
  '.DGggMgDDDDDDDgGGGGD.',
  '..DDGGgMgDGDgMgGGDD..',
  '....DDGGDDbDDGGDD....',
  '......DDDbWbDDD......',
  '........bWwwb........',
  '........bwwwb........',
  '.........bbb.........'].join('/'),{...creamPOND,b:'#74aede',w:'#b9defd'})},
 top(g,c){rowsG(g,36,24,[
  '..........r..........',
  '.........rqr.........',
  '.....r..rqpqr..r.....',
  '....rqr.rpWpr.rqr....',
  '.r..rpqrrpWprrqpr..r.',
  'rqr.rqpqrpWprqpqr.rqr',
  'rpqrrrppqpWpqpprrrqpr',
  'rqppqrrpWpWpWprrqppqr',
  '.rqpWpqrpWyWprqpWpqr.',
  '..rqpWWprYyYrpWWpqr..',
  '...rrqpWWryrWWpqrr...',
  '.....rrrrrrrrrrr.....'].join('/'),creamPOND)}};
// 43: the pearl queen. A scallop shell opens like a fan behind her, her train is satin with sea foam and strings of pearls, a tiny seahorse is her brooch
const creamSHL={e:'#c9588a',d:'#f08fb3',s:'#ffabc6',h:'#ffc6d7',l:'#ffe0e6',c:'#fff0dc',L:'#fffbf2'},creamNAC={e:'#a57abb',d:'#d2b6e4',s:'#e6d3f1',h:'#f7edf9',l:'#fffcff',L:'#ffffff'},
 creamCRO={G:'#b9761f',g:'#ffcf4d',Y:'#fff3b0',o:'#eda436',q:'#b98ac6',W:'#ffffff',w:'#fdf0fa',t:'#f3cfe6',T:'#dcb4e2',k:'#7a3b1c'};
EVO.m43={name:'Pearl queen',lv:43,r:10.6,pal:{r:'#cf8fa8',o:'#ffe0dc',l:'#fff0ea',p:'#fffaf4',b:'#ffa4b6',m:'#b8486f'},
 wings(g,c){const C=creamSHL,ax=-1.57+(c.wind+1.57)*.42,op=1.32+.03*sin(c.ph*.8),n=9,X=46,Y=48,R0=t=>(32.8-7.6*t*t)*(1-.13*creamUp(c)),F=new Float32Array(BW*BW),Z=new Float32Array(BW*BW);
  // nine ribs: f runs from 0 to 1 across each of them, z is how far a pixel lies below the rim
  creamPaint(g,creamMask(g,12,12,72,60,(x,y,i)=>{const a=Math.atan2(y-Y,x-X)-ax,t=Math.atan2(sin(a),cos(a))/op;if(t<=-1||t>=1)return false;const f=F[i]=((t+1)*n/2)%1;return(Z[i]=R0(t)+3.2*(Math.sqrt(1-(2*f-1)**2)-1)-Math.hypot(x-X,y-Y))>0}),C.e,(x,y,d,i)=>{const f=F[i],z=Z[i];return f*Math.hypot(x-X,y-Y)*op*2/n<.9?C.d:z<1.9?C.L:z<4.4?(f>.6?C.d:C.s):z<8?(f>.72?C.s:f<.44?C.l:C.h):z<11.6?(f>.72?C.h:f<.44?C.c:C.l):f>.74?C.l:f<.44?C.L:C.c});
  // seeds in the ribs like on a strawberry, and a pearl on the tip of each
  for(let i=0;i<n;i++){const t=(i+.5)/n*2-1,a=ax+t*op,R=R0(t)-.4;creamPearl(g,X+cos(a)*R+.5,Y+sin(a)*R+.5,1);for(const k of i&1?[8]:[6,13])g.rect(X+cos(a)*(R-k),Y+sin(a)*(R-k),1,2,'#ffe28a')}},
 under(g,c){const wind=c.wind-.62,z=.62+.38*min(1.08,c.len),X=c.x+(c.wd+c.wy)*2,Y=c.y+1,T0=-1.14,T1=.66,n=8,
   wave=t=>cos((t-.24)*9.6+.4*sin(c.ph*1.1)),HR=t=>((t>-.1?27-1.2*t*t:27-15.4*(t+.1)**2)+.9*wave(t))*z,
   at=(r,t)=>[X+cos(wind+t)*r,Y+sin(wind+t)*r],F=new Float32Array(BW*BW),Z=new Float32Array(BW*BW),T=new Float32Array(BW*BW);
  // the train opens like a fan of satin: deep folds that swing at the hem, a ruffle of foam, rose pearls above it
  creamPaint(g,creamMask(g,12,12,66,64,(x,y,i)=>{const a=Math.atan2(y-Y,x-X)-wind,t=T[i]=Math.atan2(sin(a),cos(a));if(t<=T0||t>=T1)return false;const f=F[i]=((t-T0)/(T1-T0)*n)%1;return(Z[i]=HR(t)+1.7*(Math.sqrt(1-(2*f-1)**2)-.7)-Math.hypot(x-X,y-Y))>0}),'#4a9fb8',(x,y,d,i)=>{const f=F[i],h=Z[i],t=T[i],v=wave(t)+.25*sin(t*17+1);if(h<4.4)return min(f,1-f)<.11?'#9fd6e0':v<-.62?'#d9f0f5':h<1.8||f<.45?'#ffffff':'#e9f8fb';if(h<5.4)return'#74bfcf';return v>.55?'#ecfcfa':v>-.1?'#c6f0ee':v>-.7?'#9bdce1':'#74c4d1'});
  creamBeads(g,[-1,-.8,-.6,-.4,-.2,0,.2,.4,.56].map(t=>at(HR(t)-6.7,t)),3.2);
  const [x,y]=at(14.6*z,.02-.5*creamUp(c));rowsG(g,round(x)-4,round(y)-7,['..G.G...','.GYGgG..','.GYgggG.','GGkggoG.','GYgggoGG','.GGYgG..','.GYggoG.','.GYgggGG','..GggoG.','...GgoG.','GG..GgG.','GgG.GgG.','.GggoG..','..GGG...'].join('/'),creamCRO)},
 hair(g,c){const C=creamNAC;rowsG(g,31,34,[
  '........eeeeeeeeeeeeeeeeeee......',
  '......eehllllllhhhhhhhhdhhhee....',
  '.....ehlllllhhhhhhhhhhdhllhhse...',
  '....ehllllhhhhhhhhhhhsdhlllhhse..',
  '...ehllllhhhhhhhhhhssdehlllhhse..',
  '...ehlllhhhhhhhhhssdeesehlllhse..',
  '...ehlllhhhhhssdee.......ehllhse.',
  '...ehllhhhhssde..........ehllhse.',
  '...ehllhhssde............ehllhse.',
  '...ehllhdhse.............ehlhhse.',
  '..ehlllhdhe..............ehhhsse.',
  '..ehlllhdhe..............ehhssde.',
  '..ehhlhsdhe..............eshssde.',
  '..eshhhsdhe..............eshdde..',
  '...eshhsdhe..............eshhde..',
  '...esshhsdhe.............eshlhe..'].join('/'),C);
  // the ends swing; a string of pearls lies over the wave
  rowsG(g,31+(sin(c.ph*1.1)>.5?1:0),50,[
  '....eshhlhse.............eehllhe.',
  '...eshhllhse..............ehlhse.',
  '..eshhllhsde..............ehlhse.',
  '.eshhllhsdse..............eshhse.',
  'ehhlllhsdhse...............eshse.',
  'ehllhhsdhhse................ese..',
  '.ehhhsdhhse..................e...',
  '..eesddhhse......................',
  '....eesssee......................',
  '......eee........................'].join('/'),C);creamBeads(g,[[36.4,48],[36.8,43],[39.6,39.6],[44,38],[49,37.4],[53.4,36.6]])},
 over(g,c){creamString(g,[[42,56],[44.6,57.6],[47.6,58.2],[51.4,57.2],[54.6,54.6]]);creamPearl(g,48,61,1);princessGlit(g,c,49,59,2)},
 top(g,c){rowsG(g,37,20,[
  '.........qqq.........',
  '........qWWwq........',
  '.......qWWwwtq.......',
  '.......qWwwttq.......',
  '.......qwwttTq.......',
  '...q....qttTq....q...',
  '..qWq...GqqqG...qWq..',
  '..qwq..GYgggoG..qwq..',
  '..GqG.GYgYYggoG.GqG..',
  '.GYgoGYggggggggGYgoG.',
  '.GYggYggggggggggggoG.',
  '.GYggggggggggggggggoG',
  '..GWqWWqWWqWWqWWqWG..',
  '...GGGGGGGGGGGGGGG...'].join('/'),creamCRO);princessGlit(g,c,46,22,0);princessGlit(g,c,41,29,3,'#fff3b0')}};

{// ---- the pages of the opening film, one painter each: SC.c0 is the cover
// ---- the opening film "Once upon a time". A page is a picture of 132 by 150 pixels. SC.<id>={len,shot,draw(g,t,k)} paints it: t seconds since the page opened, k the same from 0 to 1.
const SC={},FW=132,FH=150;
const LAY={},layer=(key,w,h,f)=>{let s=LAY[key];if(!s){s=LAY[key]=new G(w,h);f(s)}return s}; // what never moves is painted once and kept
const paste=(g,s,x=0,y=0,tint=null)=>{x=round(x);y=round(y);for(let j=max(0,-y);j<s.h&&j+y<g.h;j++)for(let i=max(0,-x),n=j*s.w+i;i<s.w&&i+x<g.w;i++,n++){const c=s.c[n];if(c)g.c[(j+y)*g.w+i+x]=tint?tint(c):c}};
const seg=(t,a,b)=>cl((t-a)/(b-a)),eOut=v=>1-(1-cl(v))**3,eIO=v=>{v=cl(v);return v<.5?4*v*v*v:1-(-2*v+2)**3/2},eBack=v=>{v=cl(v)-1;return 1+2.7*v*v*v+1.7*v*v}; // eBack shoots a little over the end
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16); // ordered dots, for soft skies out of a few colours
const sky=(g,cols,y0=0,y1=g.h)=>{const n=cols.length-1;for(let y=max(0,y0);y<min(g.h,y1);y++){const v=(y-y0)/(y1-y0)*n,a=min(n,floor(v)),f=v-a;for(let x=0;x<g.w;x++)g.c[y*g.w+x]=cols[f>B4[(y&3)*4+(x&3)]?min(n,a+1):a]}};
const glow=(g,x,y,r,k,a=.6)=>{for(let j=max(0,floor(y-r));j<min(g.h,y+r);j++)for(let i=max(0,floor(x-r));i<min(g.w,x+r);i++){const d=Math.hypot(i+.5-x,j+.5-y)/r;if(d>=1)continue;const v=(1-d)*a*1.6,n=j*g.w+i;if(g.c[n]&&v>B4[(j&3)*4+(i&3)]*.9+.05)g.c[n]=mix(g.c[n],k,min(.75,.25+(1-d)*.5))}}; // soft light on top of what is there
const put=(g,b,x,y,sx=1,sy=1,tint=null)=>{const ax=abs(sx),C=BC0;for(let j=max(0,floor(y-C*sy));j<=min(g.h-1,Math.ceil(y+(b.h-C)*sy));j++)for(let i=max(0,floor(x-C*ax));i<=min(g.w-1,Math.ceil(x+(b.w-C)*ax));i++){const c=b.get(C+(i+.5-x)/sx,C+(j+.5-y)/sy);if(c)g.set(i,j,tint?tint(c):c)}};
// Berry herself: line sun run gym swim, f 0 seed, 1 sprout, 2 to 9 = levels 5 10 18 25 31 37 43 50. x, y is the middle of her head. o: wind (-2.6 = behind her, up left), len, ph (time*9), expr open|closed|half|burn, mouth ''|roar|smirk, sx, sy (negative sx turns her around), tint(c), wear {wear,face,back}
const girl=(g,line,f,x,y,{sx=1,sy=1,tint=null,...o}={})=>put(g,COMET.body(line,f,{ph:2,...o}),x,y,sx,sy,tint);
const flat=(g,x,y,k,f=10)=>{const s=COMET.still('sun',f,k);s.forEach((r,j)=>r.forEach((c,i)=>{if(c)g.set(x+i-28,y+j-28,k)}))}; // only the outline of the last form, in one colour. Nobody may see more of her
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
COMET.story={SC,sheet:(w,h)=>new G(w,h)};}
const TALE={sun:'p5 p10 p18 p25 p31 p37 p43 p50',run:'w5 w10 w18 w25 w31 w37 w43 pw50',gym:'c5 c10 c18 c25 c31 c37 c43 pc50',swim:'m5 m10 m18 m25 m31 m37 m43 pm50'};
[['p1',0],['p2',1]].forEach(([id,k])=>{const N=EVO[id];if(N){COMET.NEWF[k]=N;COMET.F[k].r=N.r}});
for(const l in TALE)TALE[l].split(' ').forEach((id,i)=>{const N=EVO[id],k=l+(i+2);if(!N)return;COMET.NEWF[k]=N;COMET.F[k].r=N.r;COMET.EXT[k]={pal:{w:W,s:N.pal.l,...N.pal}}})}
// what a cheer effect draws after Berry lands; u runs 0 to 1
for(const k in HITS){const f=HITS[k].f;FXS['h_'+k]=(s,q,t,i)=>{if(i>=12)f(s,q,(i-12)/8,t,i-12)};LX['hit:'+k]={fx:['h_'+k],post:HITS[k].post}}
// ---- draws everything Berry has on into a finished frame b. L is a list of [key, stage]; what stands in front comes first, scenes last.
const at=(o,r,t)=>{const p=o.p,H=HEAT[p?2:o.heat];if(o.last)return{x:28,y:30,r:12,w:-2.6,l:1};const bob=p?0:sin(t*.42*(o.heat===3?1.6:1))*(o.heat===0?.4:1.4),q={x:(p&&p.x!==undefined?p.x:33)+1+(o.dx||0),y:p&&p.y!==undefined?p.y:H.y+bob,r,w:p&&p.w!==undefined?p.w:-2.6,l:p&&p.l!==undefined?p.l:H.l};{const ev=p&&p.ev,R=COMET.room(ev&&o.toLine||o.line||'sun',ev?(o.to??Math.min(9,o.f+1)):o.f);if(R){q.y+=R.low;q.x+=R.x}}if(q.y+r>GR+1)q.y=GR+1-r;return q};
const ORDER={hit:-1,pet:0,face:.8,wear:1,back:1.5,trail:1.8,spark:2,aura:3,bg:4};
function dress(b,L,o,t,i,r,arr){
 if(b.bg)return;const f=o.f,rad=o.last?12:F[f<2?f:(o.line||'sun')+f].r,q=at(o,rad,t),s=new St(b),ball=o.p&&o.p.ball;
 if(arr){FXS.arrive(s,q,t,arr.i,arr.big,r,arr.k);if(arr.big&&arr.i<9){L=L.filter(x=>x[0]!==arr.id);if(arr.id.startsWith('bg:'))L.push(['bg:none',4])}}
 if(ball)L=L.filter(x=>x[0].startsWith('bg'));
 L=L.filter(x=>LX[x[0]]&&(i>=0||!x[0].startsWith('hit:'))).sort((x,y)=>ORDER[x[0].split(':')[0]]-ORDER[y[0].split(':')[0]]);
 for(const [k,g] of L)if(LX[k].crest&&(g>3||LX[k].sd!=='relic')&&i>=9){FXS.crest(s,q,t,i,g,r,LX[k].crest);break}
 for(const [k,g] of L)if(LX[k].sd==='relic'&&g>3&&i<0){FXS.master(s,q,t,LX[k].crest,k==='aura:flowerclock'?31:27);break}
 for(const [k,g] of L)for(const n of LX[k].fx)FXS[n](s,q,t,i,g,r);
 if(i>=0)for(const [k] of L)if(LX[k].post)LX[k].post(b,i);
 for(const [k] of L)if(LX[k].pass)LX[k].pass(b,t)}
for(const k of ['ballbun','spacebuns','scrunchie','braids','curls','bunnyhood','duckhood','lamb','jellyhat'])HIDE[k]=(HIDE[k]||0)|16;for(const k of ['hshades','starglass','hearteyes','hibiscus','clover','hairpins','wingclip','starstud','butterclip'])HIDE[k]=(HIDE[k]||0)|32;
// ---- gifts only Ember and Berry can earn together ----
// A small picture out of letters: one row after another, each letter a colour.
const gspr=(s,x,y,rows,pal,fl,w)=>rows.split('/').forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')s.set(x+(fl?w-1-i:i),y+j,pal[r[i]])});
// The finished bridge: his half of black stone, hers of white, under the moon they share. Worked out once, then only the lights move.
let BRB=null;const brMix=(a,b,u)=>{const h=k=>[1,3,5].map(i=>parseInt(k.slice(i,i+2),16)),A=h(a),B=h(b);u=Math.round(Math.max(0,Math.min(1,u))*16)/16;return'#'+A.map((c,i)=>Math.round(c+(B[i]-c)*u).toString(16).padStart(2,'0')).join('')};
FXS.bridgeS=(s,q,t)=>{
 const by=(x,y)=>([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(y&3)*4+(x&3)]+.5)/16,hz=n=>{const v=Math.abs(Math.sin(n*12.9898)*43758.5453);return v-Math.floor(v)},D=46;
 // torches on his side, rose lamps on hers, and stars that blink
 for(const [x,k] of [[-30,1],[-13,1],[4,1],[64,0],[81,0]]){const f=(t>>1)%2;if(k){s.back(x,D-14-f,'#fff4c8');s.back(x,D-13,'#ffd873');s.back(x,D-12,'#ff8a2b');s.back(x-1,D-12,'#ff8a2b');s.back(x+1,D-12,'#d8541a')}else{s.back(x,D-13,'#ffffff');s.back(x-1,D-12,'#ffd3e2');s.back(x,D-12,'#ff8fb4');s.back(x+1,D-12,'#ffd3e2');s.back(x,D-11,'#ffb3cf')}}
 for(let i=0;i<7;i++){const x=-34+i*9+(i*5)%7,y=-5+(i*11)%24;if((t+i*13)%46<5){s.back(x-1,y,'#8f9fe0');s.back(x+1,y,'#8f9fe0');s.back(x,y-1,'#8f9fe0');s.back(x,y+1,'#8f9fe0');s.back(x,y,'#ffffff')}}
 for(let i=0;i<6;i++){const u=((t*.006+i*.167)%1+1)%1,x=94-u*52,y=-6+u*46+Math.sin(u*9+i)*3;s.back(x,y,i%2?'#ff9ec0':'#ffffff');s.back(x+1,y,'#ff7fae')}
 if(!BRB){BRB=[];for(let y=-12;y<70;y++){const R=[];for(let x=-44;x<100;x++){let k;const u=(x+44)/140,v=(y+12)/70,m=Math.hypot(x-28,(y-10));
   {const A=['#080a1e','#141a44','#3a2a72','#8a4a9a','#ff9ec0','#ffd3df'],c=Math.max(0,Math.min(4.99,(u*.8+v*.16+by(x,y)*.15-.06)*5)),i=Math.floor(c);k=brMix(A[i],A[i+1],Math.floor((c-i)*4)/4)}
   if(x<30&&hz(x*7+y*131+900)<.016)k=hz(x+y)>.6?'#ffffff':'#7f8fd6';
   if(m<17){const c=[[-.4,-.3,.2],[.3,.35,.24],[.1,-.55,.14],[-.35,.5,.13]].some(([a,b,r])=>Math.hypot((x-28)/17-a,(y-10)/17-b)<r);k=x<28?c?'#aeb8da':'#e8ecfb':c?'#f0a8c2':'#ffdbe6'}else if(m<30&&(30-m)/13*.5>by(x,y))k=brMix(k,'#ffe9f2',.4);
   // far away: his volcano and her castle
   const vl=Math.abs(x+20)*1.15;if(y>16+vl*.9&&x<14&&y<D+2){k=x<-20?'#2a1430':'#1c0e24';if(y<20+vl*.9&&Math.abs(x+20)<6)k='#ff8a2b';if(Math.abs(x+20-Math.sin(y*.45)*2-(y>30?(y-30)*.3:0))<1.2)k=y%4?'#ff6a1e':'#ffb03b'}
   for(const [cx,h,w] of [[66,17,4],[75,27,5],[84,16,4]]){const e=D-h;if(Math.abs(x+.5-cx)<w&&y>=e&&y<D)k=x>cx+w-3?'#f0b9cf':'#ffe9f1';const r=(y-e)+w*1.7;if(y<e&&r>0&&Math.abs(x+.5-cx)<r*.62)k=x<cx?'#ff9ec0':'#e0709c';if(Math.abs(x+.5-cx)<1&&y>e+4&&y<e+9)k='#8a4a7a'}if(x>62&&x<88&&y>=D-9&&y<D)k=(y===D-9&&x%4<2)?k:'#fff4f8';
   // the bridge: a flat walk with rails, blocks under it, and the arch with the fog of the gap
   const his=x<28,X=((x-28)%9+9)%9;
   if(y>=D-9&&y<D&&X===(his?4:5))k=his?'#5a4a66':'#ffffff';if(y===D-9||y===D-8&&his)k=his?(x&1?'#9a8aa8':'#54465f'):'#5cb870';if(!his&&y===D-8&&X===2)k='#ff5f8f';if(!his&&y===D-7&&X===7)k='#ff9ec0';
   if(y>=D&&y<D+9){const w=X===0;k=his?w?'#120c18':y===D?'#7a6a8a':y===D+1?'#54465f':y===D+8?'#1a1220':(x+y*2)%9===4&&y===D+4?'#ff7a1e':'#3a3048':w?'#e0b4c8':y===D?'#ffffff':y===D+8?'#d79ab4':(x+y*2)%9===4&&y===D+4?'#ffb3cf':'#fff0f6'}
   if(y>=D+9){const a=Math.hypot((x-28)/46,(y-D-26)/17)<1;if(!a){k=his?hz((x>>2)*31+(y>>1)*17)<.2?'#40284a':'#241830':hz((x>>2)*31+(y>>1)*17)<.2?'#ffd9e6':'#f4c9da'}else k=brMix(brMix('#3a2a72','#ffc4dc',(x+10)/76+by(x,y)*.12-.06),'#ffffff',Math.max(0,(y-D-14)/22)*.4)}
   R.push(k)}BRB.push(R)}}
 s.all((x,y)=>{const r=BRB[y+12];return r&&r[x+44]||(x<28?'#080a1e':'#ffd3df')})};
LX['bg:bridge']={fx:['bridgeS']};
const LILEMBERP={'a':'#c9283a','b':'#ff5f22','c':'#ffa35c','d':'#ffd9b3','e':'#170d12'},LILEMBERF=['/..a...b//...b....b//..b/.....a.a/.......a/.......aa/.......abcc/.......abcaaaa/.......abccbbbaaaaa/.......abcccbcccccca/........acccccbbbcccaa/........abccccccbccccba/.........accccccccccccba/.........abcccccccdcccca/..........abccccddddddca/..........abcccddddddddba/...........abccddedddedca/...........abcdddedddeda/............abcdddddddda/............abbdddddddba/.............abbcddddba/..............aaabbaaa/.................aa', '......b//b/...a///......c//...aaa.........aa/....abaaaaa......aa/.....abbbbbaaa..ccca/......cccbbbbba..aca/.......cccccccbaabcca/........accccccbbbccba/.........acccccccccccba/.........abcccccccccccba/..........abccccccdcccca/..........abccccddddddca/...........abccddddddddba/...........abccddedddedca/...........abcdddedddeda/............abcdddddddda/............abbdddddddba/.............abbcddddba/..............aaabbaaa/.................aa', '///....a///.................a/.................a/.......aaaaa.....ac/........abbbaa..aac/.......cccbbbba.ac/.........accccbabca/........bbaccccbbcba/..........abccccbccbaa/.......bb.abccccccccbba/..........abccccccccccba/..........abccccccdcccca/..........abccccddddddca/...........abccddddddddba/...........abccddedddedca/...........abcdddedddeda/............abcdddddddda/............abbdddddddba/.............abbcddddba/..............aaabbaaa/.................aa', '...a/////.........a/.........aa/.....c...aba/.........abcc/.......bbabcc.a/.........abccaa/.....bb..abcccbca/........cabcccbcbaa/........cabccccccccaaa/.........abcccccccccbba/.........abcccccccccccba/..........acccccccdcccca/..........abccccddddddca/..........abcccddddddddba/...........abccddedddedca/...........abcdddedddeda/............abcdddddddda/............abbdddddddba/.............abbcddddba/..............aaabbaaa/.................aa', '////....a..b//.....ba...bb/......aa/...b..aba/......abbc/......abbcaaaaaaa/......abbccbbbbbbaa/.......abcccbcccccca/.......abcccccbbbcccaa/........acccccccbccccba/........abccccccccccccba/.........abcccccccdcccca/..........abccccddddddca/..........abcccddddddddba/...........abccddedddedca/...........abcdddedddeda/............abcdddddddda/............abbdddddddba/.............abbcddddba/..............aaabbaaa/.................aa', '/..a...b//...b....b//..b/.....a/...............aa/................aa/........cc......cca/.....aaaaaaaa....aca/......abbbbbbaa..aca/.......ccccccbbaaccc/........cccccccbbcccaa/.........acccccccccccba/..........acccccccccccba/..........abccccccdcccca/..........abccccddddddca/...........abccddddddddba/...........abccddddddddca/...........abcddeedddeea/............abcdddddddda/............abbdddddddba/.............abbcddddba/..............aaabbaaa/.................aa'];
// Little Ember floats next to Berry. When she dances it flares up
FXS.lilember=(s,q,t,i)=>{const up=i>=9&&i<16?Math.sin((i-9)/7*Math.PI)*6:0,n=t%50<3?5:(t>>1)%5,x=59-25/2,y=Math.round(47-26+Math.sin(t*.22)*1.6-up-3);for(let a=-5;a<=5;a++)if((a+t)%2===0||Math.abs(a)<4)s.back(59+a,48,'#c98aa0');gspr(s,x,y,LILEMBERF[n],LILEMBERP,1,25);
 for(let k=0;k<(up?9:3);k++){const u=((t*.045+k*.37)%1+1)%1,X=59+Math.sin(k*2.4+u*5)*(4+u*(up?12:5)),Y=y+6-u*(up?20:13);s.back(X,Y,u<.4?'#ffe27a':u<.75?'#ff9a3b':'#e0601e')}};
LX['pet:lilember']={fx:['lilember'],x:-10,r:74};
// A tiny comet that lives in her hair. Its tail flickers
COMET.HIDE.cometpin=0;
COMET.WEAR.cometpin=(g,h)=>{const r=h.r,k=Math.max(.8,Math.min(1.2,r/9.6)),x=h.x-r*.36,y=h.y-r*1.12,p=h.ph||0,a=-2.55+sin(p*.5)*.07;
 for(const [l,w,c] of [[13.5,3.9,'#b8401a'],[11,3,'#ff8a2b'],[8,2,'#ffc04a'],[5,1.1,'#fff0b8']])for(let i=0;i<=l;i+=.5){const u=i/l,o=sin(p*1.3-u*4)*u*1.1,X=x+(cos(a)*i-sin(a)*o)*k,Y=y+(sin(a)*i+cos(a)*o)*k;g.fill(g.disc(g.mask(),X,Y,Math.max(.55,w*(1-u)*k)),c)}
 g.lay(g.disc(g.mask(),x,y,3.9*k),'#b8401a','#ffe9b0',.8);const e=(p|0)%26===3;for(const s of [-1.3,1.2])g.rect(x+s*k,y-(e?0:.9)*k,1,e?1:2,'#2a1206');g.rect(x-.2,y+1.6*k,1,1,'#c2542a')};
return{dress,LX,FXS,HITS,wear(id,g){WS=g||4;return(LX['wear:'+id]||{}).art||id}}})();
return{COMET,ART,ST}})();
