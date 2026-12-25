import numpy as np, wave, sys
SR=44100; dur=float(sys.argv[1]); out=sys.argv[2]
buf=np.zeros(int(SR*(dur+1)))
rng=np.random.default_rng(7)
def env(n,a=0.002,r=0.08):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def click(n=0.04):
    k=int(SR*n); x=rng.standard_normal(k)*env(k,0.0005,0.006); x+=np.sin(2*np.pi*2400*np.arange(k)/SR)*env(k,0.0005,0.01)*0.6; return x*0.6
def pop():
    k=int(SR*0.12); t=np.arange(k)/SR; f=900*np.exp(-t*25)+300; ph=2*np.pi*np.cumsum(f)/SR; return np.sin(ph)*env(k,0.001,0.04)*0.7
def whoosh():
    k=int(SR*0.35); x=rng.standard_normal(k); 
    # simple lowpass via moving average with varying window
    y=np.convolve(x,np.ones(40)/40,'same'); t=np.arange(k)/SR; e=np.sin(np.pi*t/t[-1])**2
    return y*e*1.6
def ding(f=1318.5):
    k=int(SR*0.9); t=np.arange(k)/SR
    x=(np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2*t)+0.25*np.sin(2*np.pi*f*3.01*t))*env(k,0.002,0.25)
    return x*0.35
def ding2():
    a=ding(1046.5); b=ding(1568.0); k=int(SR*0.09); out=np.zeros(len(a)+k); out[:len(a)]+=a; out[k:]+=b; return out
def wah():
    k=int(SR*0.5); t=np.arange(k)/SR; f=np.where(t<0.22,440,330); ph=2*np.pi*np.cumsum(f)/SR
    x=(np.sign(np.sin(ph))*0.25+np.sin(ph)*0.5)*env(k,0.005,0.3); return np.convolve(x,np.ones(8)/8,'same')*0.35
def put(t,x):
    i=int(t*SR); buf[i:i+len(x)]+=x[:len(buf)-i]
EV=eval(sys.argv[3])
for t,name in EV: put(t,{'click':click,'pop':pop,'whoosh':whoosh,'ding':ding,'ding2':ding2,'wah':wah}[name]())
buf=buf[:int(SR*dur)]; buf=buf/max(1e-9,np.abs(buf).max())*0.8
w=wave.open(out,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf*32767).astype(np.int16).tobytes()); w.close()
