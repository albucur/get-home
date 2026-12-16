#!/usr/bin/env python3
"""Get Home intro sound effects, synthesized from scratch (no samples, no third-party audio).
Run from the app folder: python3 tools/sfx/make_sfx.py   -> assets/audio/sfx/<name>.mp3 (needs numpy and ffmpeg).
Every file this makes is original work for Get Home, dedicated to the public domain (CC0 1.0)."""
import numpy as np, subprocess, os, wave
SR=44100
OUT=os.path.join(os.path.dirname(__file__),'..','..','assets','audio','sfx')
os.makedirs(OUT,exist_ok=True)
rng=np.random.default_rng(7)
def t(d): return np.arange(int(SR*d))/SR
def env(n,a=0.005,r=0.2,shape=3.0):
    x=np.ones(n); A=max(1,int(SR*a)); R=max(1,int(SR*r)); x[:A]=np.linspace(0,1,A)
    if R<n: x[-R:]*=np.linspace(1,0,R)**shape*0+np.linspace(1,0,R)
    return x
def decay(n,k): return np.exp(-k*np.arange(n)/SR)
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0.0
    for i in range(len(x)): s=(1-a)*x[i]+a*s; y[i]=s
    return y
def hp(x,fc): return x-lp(x,fc)
def noise(d): return rng.standard_normal(int(SR*d))
def save(name,x,gain=0.8):
    x=x/ (np.max(np.abs(x))+1e-9)*gain
    p=os.path.join(OUT,name+'.wav'); w=wave.open(p,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-codec:a','libmp3lame','-q:a','5',p[:-4]+'.mp3'],check=True); os.remove(p)
# breaker: a heavy mechanical clunk (two clicks and a low body thump)
d=t(.45); n=len(d); thump=np.sin(2*np.pi*70*d)*decay(n,18); click=lp(noise(.45),3000)*decay(n,90); click2=np.zeros(n); k=int(SR*.035); click2[k:]=lp(noise(.45),5000)[:n-k]*decay(n-k,140)
save('breaker',thump*0.9+click*0.6+click2*0.5)
# power hum: mains-style hum with harmonics, loops cleanly at 2 s
d=t(2.0); x=sum(np.sin(2*np.pi*f*d)*a for f,a in [(60,1),(120,.6),(180,.35),(240,.2),(300,.1)]); x+=lp(noise(2.0),400)*0.05; save('hum',x,0.5)
# emitter flicker on: rising buzz with crackle
d=t(.9); n=len(d); f=200+900*d/.9; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.3*env(n,.02,.3); cr=(rng.random(n)<0.004)*rng.standard_normal(n)*3; save('emitter',lp(x,2500)+lp(cr,6000),0.6)
# KAY glitch: digital stutter (bit-crushed chirps, gated)
d=t(1.1); n=len(d); ch=np.sin(2*np.pi*np.cumsum(400+1600*np.abs(np.sin(2*np.pi*3.3*d)))/SR); gate=(np.sin(2*np.pi*13*d)+np.sin(2*np.pi*7.1*d)>0).astype(float); crush=np.round(ch*4)/4
x=crush*gate*env(n,.005,.25)+hp(noise(1.1),3000)*0.15*gate; save('glitch',x,0.6)
# KAY boot: soft rising sweep with a shimmer on top
d=t(1.6); n=len(d); f=180*2**(2*d/1.6); x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.3,.6)+0.3*np.sin(2*np.pi*np.cumsum(f*3.01)/SR)*env(n,.6,.6); save('boot',x,0.5)
# muffled alarm through a wall: two-tone, low-passed
d=t(2.4); n=len(d); tone=np.where((d*2.5)%1<.5,660,520); x=np.sign(np.sin(2*np.pi*np.cumsum(tone)/SR)); x=lp(lp(x,700),700)*env(n,.05,.4); save('alarm',x,0.55)
# distant thud through the hull
d=t(.9); n=len(d); x=np.sin(2*np.pi*48*d)*decay(n,7)+lp(noise(.9),250)*decay(n,10)*0.8; save('thud',x,0.85)
# leak hiss: steady filtered noise
d=t(3.0); n=len(d); x=hp(lp(noise(3.0),7000),1800)*env(n,.4,.6); save('hiss',x,0.45)
# frost wipe: short soft swish
d=t(.35); n=len(d); x=hp(lp(noise(.35),3500),600)*np.sin(np.pi*d/.35)**2; save('wipe',x,0.4)
# UI tap: short clean click
d=t(.06); n=len(d); x=np.sin(2*np.pi*1800*d)*decay(n,120)+lp(noise(.06),6000)*decay(n,300)*0.3; save('tap',x,0.45)
# pod read: soft double beep
d=t(.32); n=len(d); x=np.sin(2*np.pi*880*d)*((d<.1)|((d>.16)&(d<.26)))*env(n,.005,.05); save('beep',lp(x,4000),0.4)
# message sent: data chirps
d=t(.8); n=len(d); f=np.where((d*20).astype(int)%2==0,1200,1700); x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.01,.15); save('send',lp(x,5000),0.4)
# tape: a long rip
d=t(1.0); n=len(d); am=0.6+0.4*np.sin(2*np.pi*38*d); x=hp(noise(1.0),900)*am*env(n,.02,.2); save('tape',lp(x,6000),0.5)
# success: two rising notes
d=t(.45); n=len(d); f=np.where(d<.18,660,990); x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.01,.2); save('ok',x,0.4)
print('made',sorted(os.listdir(OUT)))
