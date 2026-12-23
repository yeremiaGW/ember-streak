# bring the versions to the same loudness for a fair choice: gain, then a limiter that looks 4 ms ahead. No colouring.
import sys,wave,subprocess,re,numpy as np
from scipy.ndimage import minimum_filter1d,uniform_filter1d
from scipy.signal import resample_poly
SR=44100;TARGET=float(sys.argv[3]) if len(sys.argv)>3 else -16.0;TOP=.89
def load(f):
    w=wave.open(f);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,w.getnchannels()).astype(np.float32)/32768;return np.repeat(x,2,1) if x.shape[1]==1 else x
def save(f,x):
    w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
def lufs(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;t=e[e.rindex('Summary'):];return float(re.search(r'I:\s+(-?[\d.]+)',t)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',t)[1]),float(re.search(r'LRA:\s+(-?[\d.]+)',t)[1])
def limit(x):
    p=np.abs(resample_poly(x,4,1,axis=0)).max(1)[:len(x)*4].reshape(-1,4).max(1);p=np.maximum(p,np.abs(x).max(1));g=np.minimum(1,TOP/np.maximum(p,1e-9));g=minimum_filter1d(g,2*176+1);g=uniform_filter1d(g,177)
    # let go slowly
    o=g.copy();r=1-np.exp(-1/(.08*SR/16));q=1.0;c=g[::16].copy()
    for i in range(len(c)):
        q=c[i] if c[i]<q else q+(c[i]-q)*r;c[i]=q
    s=np.interp(np.arange(len(g)),np.arange(len(c))*16,c);m=np.minimum(g,uniform_filter1d(s,177));return x*m[:,None],float(m.min()),float((m<.71).mean())
src,out=sys.argv[1:3];x=load(src);x=x[:int(48.5*SR)];x=np.pad(x,((0,max(0,int(48.5*SR)-len(x))),(0,0)));fd=int(.3*SR);x[-fd:]*=np.linspace(1,0,fd)[:,None]
save(out,x);g=10**((TARGET-lufs(out)[0])/20)
for k in range(4):
    y,m,pc=limit(x*g);save(out,y);L=lufs(out)
    if abs(L[0]-TARGET)<.06:break
    g*=10**((TARGET-L[0])/20)
print(src,'gain %+.1f dB'%(20*np.log10(g)),'loudness %.1f, true peak %.1f dB, range %.1f, strongest limiting %.1f dB, more than 3 dB for %.1f %% of the time'%(*L,20*np.log10(m),pc*100))
