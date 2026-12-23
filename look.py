# look.py a.wav [out.png]: loudness for every shot (all of it, and what a phone speaker plays), how the sound is spread over the spectrum, and a picture
import sys,json,wave,numpy as np
from scipy.signal import butter,sosfilt,lfilter,stft
from PIL import Image,ImageDraw
SR=44100;w=wave.open(sys.argv[1]);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).astype(np.float32)/32768
def kw(a):
    b,c=[1.5308412300503478,-2.6509799951547297,1.1690790799215869],[1,-1.6636551132560204,0.7125954280732254]
    d,e=[1,-2,1],[1,-1.9891696736297957,0.9891990357870394]
    return lfilter(d,e,lfilter(b,c,a,axis=0),axis=0)
K=kw(x);p2=(K**2).sum(1)
def lufs(a,b):
    s=p2[int(a*SR):int(b*SR)];return -.691+10*np.log10(s.mean()+1e-12)
def integ():
    n=int(.4*SR);h=int(.1*SR);c=np.cumsum(np.r_[0,p2]);L=(c[n::h]-c[:-n:h])[:len(range(0,len(p2)-n+1,h))]/n;l=-.691+10*np.log10(L+1e-12);g=L[l>-70];r=-.691+10*np.log10(g.mean())-10;g=g[-.691+10*np.log10(g)>r];return -.691+10*np.log10(g.mean())
ph=np.vstack([butter(3,420,'hp',fs=SR,output='sos'),butter(2,9500,'lp',fs=SR,output='sos')]);m=x.mean(1);P=sosfilt(ph,m)
T=json.load(open('times.json'))['sh'];end=len(m)/SR
B=[(20,60),(60,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,16000)]
print('whole: %.1f LUFS, peak %.2f, left/right alike %.2f'%(integ(),abs(x).max(),np.corrcoef(x[:,0],x[:,1])[0,1]))
print('shot        loud  phone  peak | share of each band in dB: 20 60 120 250 500 1k 2k 4k 8k')
for i,(n,a,d) in enumerate(T):
    b=T[i+1][1] if i+1<len(T) else end
    s=m[int(a*SR):int(b*SR)];F=np.abs(np.fft.rfft(s))**2;f=np.fft.rfftfreq(len(s),1/SR);t=F.sum()+1e-9
    print('%-9s%4d %6.1f %6.1f  %.2f | %s'%(n,a,lufs(a,b),20*np.log10(np.sqrt(np.mean(P[int(a*SR):int(b*SR)]**2))+1e-9),abs(s).max(),' '.join('%4.0f'%(10*np.log10(F[(f>=l)&(f<h)].sum()/t+1e-9)) for l,h in B)))
H=[6.33,14,16,18,22,24,26,28,30,37.5,38.1,41,43,46.28,47]
print('how far each hit stands out (loudness of its first 0.3 s over the 0.5 s before; and on a phone):',' '.join('%g:%+.0f/%+.0f'%(h,lufs(h,h+.3)-lufs(h-.55,h-.05),10*np.log10(np.mean(P[int(h*SR):int((h+.3)*SR)]**2)/np.mean(P[int((h-.55)*SR):int((h-.05)*SR)]**2))) for h in H if h+.3<end))
if len(sys.argv)>2:
    f,t,Z=stft(m,SR,nperseg=2048,noverlap=2048-512);S=20*np.log10(abs(Z)+1e-7);H=360;W=1900
    fy=np.geomspace(32,16000,H);yi=np.clip((fy/(SR/2)*(len(f)-1)).astype(int),0,len(f)-1);xi=np.linspace(0,len(t)-1,W).astype(int);I=np.clip((S[yi][:,xi]+92)/80,0,1)[::-1]
    C=np.array([[4,5,16],[40,16,84],[140,30,90],[232,92,40],[255,196,70],[255,252,230]],float);q=I*5;k=np.clip(q.astype(int),0,4);r=(q-k)[...,None];A=(C[k]*(1-r)+C[k+1]*r).astype(np.uint8)
    im=Image.new('RGB',(W,H+130),(14,15,20));im.paste(Image.fromarray(A),(0,0));D=ImageDraw.Draw(im);step=len(m)/W
    for i in range(W):
        s=m[int(i*step):int((i+1)*step)];pq=P[int(i*step):int((i+1)*step)];D.line([(i,H+65-60*s.max()),(i,H+65-60*s.min())],fill=(90,120,190));D.line([(i,H+65-60*pq.max()),(i,H+65-60*pq.min())],fill=(255,190,90))
    for n,a,d in T:
        X=int(a/end*W);D.line([(X,0),(X,H+130)],fill=(120,220,220));D.text((X+3,3),n,fill=(220,255,255))
    im.save(sys.argv[2])
