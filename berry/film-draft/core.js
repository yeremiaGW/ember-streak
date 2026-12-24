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
