# where the loudest jump sits next to every big moment, in milliseconds
import sys,wave,numpy as np
SR=44100
for f in sys.argv[1:]:
    w=wave.open(f);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).astype(np.float32).mean(1)/32768
    n=512;h=128;W=np.hanning(n);fr=np.lib.stride_tricks.sliding_window_view(x,n)[::h]*W;S=np.log1p(200*np.abs(np.fft.rfft(fr)));fl=np.maximum(0,np.diff(S,axis=0)).sum(1);t=(np.arange(len(fl))+1)*h/SR+n/2/SR
    out=[]
    for e in [6.33,7,7.5,11,11.5,12.5,14,16,16.5,17,17.5,18,19,20,21,22,24,24.5,25,25.5,26,28,30.5,31,32,33.5,34,35,37.5,38.1,41,46.28,46.5,47]:
        q=(t>e-.07)&(t<e+.09);i=np.argmax(np.where(q,fl,0));out.append('%g:%+.0f'%(e,(t[i]-e)*1000))
    print(f,' '.join(out))
