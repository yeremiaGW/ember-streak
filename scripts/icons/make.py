# Step 2 of 2: draws every icon from flame.json (web icons, Android launcher icons, splash screens, widget and notification vectors).
# Run: python3 scripts/icons/make.py   (needs Pillow)
import json,math,os,glob
from PIL import Image,ImageDraw
HERE=os.path.dirname(os.path.abspath(__file__));R=os.path.join(HERE,'..','..')+'/'
D=json.load(open(os.path.join(HERE,'flame.json')))
BG=(0x0B,0x0B,0x0B);AC=(0xEB,0x5A,0x1E)
hexc=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))
stage=D['stage'];N=len(stage)
ys=[y for y in range(N) for x in range(N) if stage[y][x]];xs=[x for y in range(N) for x in range(N) if stage[y][x]]
bx0,bx1,by0,by1=min(xs),max(xs),min(ys),max(ys);FW,FH=bx1-bx0+1,by1-by0+1
def flame(scale,glow=True,grid=None):
    """The flame centred on a square pixel grid, with the soft glow behind it, scaled up by a whole number."""
    g=grid or N;im=Image.new('RGBA',(g,g),BG+(255,) if glow else (0,0,0,0));px=im.load()
    ox=(g-FW)//2-bx0;oy=(g-FH)//2-by0
    if glow:
        cx,cy=g/2,g/2+2
        for y in range(g):
            for x in range(g):
                k=max(0,.32-math.hypot(x+.5-cx,y+.5-cy)*.012);k=round(k*16)/16 # banded, like the scenes
                px[x,y]=tuple(round(BG[i]*(1-k)+AC[i]*k) for i in range(3))+(255,)
    for y in range(N):
        for x in range(N):
            c=stage[y][x]
            if c and 0<=x+ox<g and 0<=y+oy<g:px[x+ox,y+oy]=hexc(c)+(255,)
    return im.resize((g*scale,g*scale),Image.NEAREST)
def fitted(size,frac,glow=True,bg=True):
    """A size×size icon whose flame is about frac of the width, at a whole-number scale when it fits one."""
    sc=max(1,round(size*frac/max(FW,FH)));g=math.ceil(size/sc);g+=(g-N)%2 if g>=N else 0
    im=flame(sc,glow,max(g,N+2));w=im.width;o=(w-size)//2
    return im.crop((o,o,o+size,o+size))
def save(im,path,rgb=False):
    os.makedirs(os.path.dirname(R+path),exist_ok=True);(im.convert('RGB') if rgb else im).save(R+path,optimize=True)
# web
save(fitted(512,.76),'icons/icon-512.png',True)
save(fitted(512,.76).resize((192,192),Image.LANCZOS),'icons/icon-192.png',True)
save(fitted(512,.76).resize((180,180),Image.LANCZOS),'icons/apple-touch-icon.png',True)
save(fitted(512,.55),'icons/maskable-512.png',True)
save(fitted(32,.9,glow=False).convert('RGBA'),'icons/favicon-32.png')
# Android launcher: the foreground sits on the app's dark background colour; legacy icons are the same picture, square and round.
res='android/app/src/main/res/'
master=fitted(432,.47,glow=False);full=fitted(432,.4)
for d,fg,lg in [('mdpi',108,48),('hdpi',162,72),('xhdpi',216,96),('xxhdpi',324,144),('xxxhdpi',432,192)]:
    save(master.resize((fg,fg),Image.LANCZOS),res+f'mipmap-{d}/ic_launcher_foreground.png')
    legacy=fitted(512,.76).resize((lg,lg),Image.LANCZOS)
    save(legacy,res+f'mipmap-{d}/ic_launcher.png')
    m=Image.new('L',(lg*4,lg*4),0)
    ImageDraw.Draw(m).ellipse((0,0,lg*4-1,lg*4-1),fill=255);rd=legacy.copy();rd.putalpha(m.resize((lg,lg),Image.LANCZOS));save(rd,res+f'mipmap-{d}/ic_launcher_round.png')
# splash screens: the flame alone, centred on the dark background
for f in sorted(glob.glob(R+res+'drawable*/splash.png')):
    w,h=Image.open(f).size;sc=max(1,round(min(w,h)/6/FH));fl=flame(sc,glow=False)
    im=Image.new('RGB',(w,h),BG);im.paste(fl,((w-fl.width)//2,(h-fl.height)//2),fl);save(im,f[len(R):])
# vectors for the widget and the notification
sp=D['sprite'];H=len(sp);W=len(sp[0])
ys=[y for y in range(H) for x in range(W) if sp[y][x]];xs=[x for y in range(H) for x in range(W) if sp[y][x]]
x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys);S=max(x1-x0+1,y1-y0+1);ox=x0-(S-(x1-x0+1))//2;oy=y0-(S-(y1-y0+1))
def runs(test):
    d=[]
    for y in range(H):
        x=0
        while x<W:
            if test(sp[y][x]):
                e=x
                while e+1<W and test(sp[y][e+1]):e+=1
                d.append(f'M{x-ox},{y-oy}h{e-x+1}v1h-{e-x+1}z');x=e+1
            else:x+=1
    return ''.join(d)
head=lambda dp:f'<?xml version="1.0" encoding="utf-8"?>\n<vector xmlns:android="http://schemas.android.com/apk/res/android"\n    android:width="{dp}dp" android:height="{dp}dp" android:viewportWidth="{S}" android:viewportHeight="{S}">\n'
path=lambda col,d:f'    <path android:fillColor="{col}" android:pathData="{d}" />\n'
cols=sorted({c for r in sp for c in r if c and c!=D['out']})
xml=head(28)+path(D['out'],runs(lambda c:bool(c)))+''.join(path(c.upper(),runs(lambda q,c=c:q==c)) for c in cols)+'</vector>\n'
open(R+res+'drawable/ic_widget_ember.xml','w').write(xml)
xml=head(24)+path('#FFFFFF',runs(lambda c:bool(c) and c!=D['eye']))+'</vector>\n'
open(R+res+'drawable/ic_stat_ember.xml','w').write(xml)
