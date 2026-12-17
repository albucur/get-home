import subprocess, os, json, re, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
# Self-contained re-cut of teaser v4. Run from anywhere: python3 render.py
# Needs ffmpeg/ffprobe on PATH and Python 3 with numpy and Pillow. Writes work files to ./work and the video to ./teaser-recut.mp4
T=os.path.dirname(os.path.abspath(__file__)); F=T+'/frames'; V=T+'/voices'; S=T+'/sfx'; X=T+'/sfx'; W=T+'/work'
os.makedirs(W,exist_ok=True)
FPS=30; Wd,Hd=1280,720
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
def speech_end(f):
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-40dB:d=0.03','-f','null','-'],capture_output=True,text=True).stderr
    ev=re.findall(r'silence_(start|end): ([0-9.]+)',o); D=dur(f)
    if ev and ev[-1][0]=='end' and abs(float(ev[-1][1])-D)<0.08:
        return [float(v) for k,v in ev if k=='start'][-1]
    return D
def run(a): subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
K,A,N,H='KAY','Avi','Narrator','Hab system'
# lines: (clip, speaker, caption text)
shots=[
 ('s00','beat00_title.png',[],[]),
 ('s02','beat02-03_black.png',[],['bang']),
 ('s03','beat02-03_black.png',[('beat03_habsystem_1',H,'Crew revival overdue. Please respond.')],['alarm']),
 ('s01','beat02-03_black.png',[('beat01_narrator_1',N,"Mars. Nostos Base. You're fourteen, and you're about to wake up alone.")],[]),
 ('s04','beat04_pod.jpg',[('beat04_avi_1',A,"Okay. That's not the welcome party.")],['alarm']),
 ('s05','beat05_kay_teen.jpg',[('beat05_kay_1',K,'Pod 4. Heart rate 140 bpm. Hello, Avi.'),('beat05_kay_2',K,"I'm KAY, flight engineering. Currently about 40% of me."),('beat05_kay_3',K,"Cabin pressure: 98 kPa. Don't believe me. There's a dial by the hatch.")],['emitter']),
 ('s06','beat06_gauge.jpg',[('beat06_avi_1',A,'88.'),('beat06_kay_1',K,"Good. You'll be doing that a lot.")],['tap']),
 ('s07','beat07_pods.jpg',[('beat07_avi_1',A,'Rest of the crew?'),('beat07_kay_1',K,"They're alive. Asleep, and holding."),('beat07_kay_2',K,'The revival gear is wrecked.')],[]),
 ('s08','beat08_kestrel.jpg',[('beat08_kay_1',K,"That's Kestrel, our ride back to orbit. It's had a bad day."),('beat08_avi_1',A,'Join the club.')],[]),
 ('s09','beat09_seam.jpg',[('beat09_habsystem_1',H,'Pressure loss alert. 2 kPa/min.'),('beat09_kay_1',K,'In about 20 min the air in here is as thin as Everest base camp.')],['alert','hiss']),
 ('s10','beat10_comms.jpg',[('beat10_avi_0',A,'Can we call Earth?'),('beat10_kay_1',K,'Earth is 11 light-minutes away. Ask them anything, the answer is 22 min out.'),('beat10_avi_1',A,'So… no, then.')],['send']),
 ('s11','beat11_tape.jpg',[('beat11_kay_1',K,"Tape. Humanity's oldest aerospace technology. It buys us hours, not sols.")],['tape','hiss']),
 ('s12','beat12_tradeoff.jpg',[('beat12_kay_1',K,"Three ways to fix a wall. Each one costs something you'll need later."),('beat12_avi_1',A,"Pick the one that doesn't."),('beat12_kay_2',K,"There isn't one."),('beat12_kay_3',K,'Everything is a trade-off.')],[]),
 ('s13','beat13_window.jpg',[('beat13_kay_1',K,'Before you touch anything. The wall split along its length, not around it. Tell me why.'),('beat13_avi_1',A,"And if I'm wrong?"),('beat13_kay_2',K,'Then we test it before the air does.')],[]),
 ('s14','beat14_title.png',[('beat14_narrator_1',N,'The only way home is the one you build.')],[]),
]
LEAD=0.3; GAP=0.2; HOLD=1.35; TR=0.7
plan=[]; 
for name,fr,lines,sfx in shots:
    starts=[]; x=0.3 if name=='s03' else LEAD
    if name=='s09': x=1.1  # alert first
    ev=[]
    for k,(clip,sp,txt) in enumerate(lines):
        if name=='s09' and k==1: x+=0.3
        starts.append(x); se=speech_end(f'{V}/{clip}.mp3'); ev.append((x,se,dur(f'{V}/{clip}.mp3')))
        x+=se+GAP
    last_end=max([s+d for s,_,d in ev] or [0])
    if name=='s00': L=0.1
    elif name=='s02': L=3.2
    elif name=='s14': L=last_end+3.0
    else: L=max(x-GAP,last_end)+HOLD*(0.5 if name in ('s08','s10') else 1)
    L=round(L*FPS)/FPS
    plan.append(dict(name=name,frame=fr,lines=lines,starts=starts,ev=ev,sfx=sfx,L=L,n=int(round(L*FPS))))
# render shot videos (slow push), no fades
for p in plan:
    n=p['n']; out=f"{W}/{p['name']}.mp4"
    old=f"{W}/reuse/{p['name']}.mp4"  # optional cache; renders fresh from frames when absent
    if os.path.exists(old) and int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',old]))>=n and p['name'] not in ('s12',):
        run(['ffmpeg','-y','-i',old,'-frames:v',str(n),'-c:v','libx264','-crf','12','-preset','medium',out]); continue
    if p['name']=='s00' or p['frame'].endswith('black.png'):
        vf=f'scale={Wd}:{Hd},fps={FPS},format=rgb24'
    else:
        z=0.05 if p['name']!='s14' else 0.02
        vf=f"scale=2560:1440,zoompan=z='1+{z}*on/{max(n-1,1)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={Wd}x{Hd}:fps={FPS},format=rgb24"
    run(['ffmpeg','-y','-loop','1','-i',f"{F}/{p['frame']}",'-vf',vf,'-frames:v',str(n),'-r',str(FPS),'-c:v','libx264','-crf','12','-preset','medium',out])
def frames_of(path):
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',path,'-f','rawvideo','-pix_fmt','rgb24','-'])
    a=np.frombuffer(raw,np.uint8); return a.reshape(-1,Hd,Wd,3)
FS=Wd*Hd*3
def reader(path):
    return subprocess.Popen(['ffmpeg','-v','error','-i',path,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
def rd(p):
    b=p.stdout.read(FS)
    return None if len(b)<FS else np.frombuffer(b,np.uint8).reshape(Hd,Wd,3)
def curtain(A_,B_,i,tn):
    out=[]; horiz=(i%2==0)
    for k in range(tn):
        pr=(k+0.5)/tn; pr=pr*pr*(3-2*pr)
        if horiz:
            pos=pr*(Hd+80)-40; dist=np.arange(Hd)[:,None]-pos
        else:
            pos=pr*(Wd+80)-40; dist=np.arange(Wd)[None,:]-pos
        m=np.broadcast_to((dist<0).astype(np.float32),(Hd,Wd))
        env=math.sin(math.pi*min(1,max(0,(k+0.5)/tn)))**0.5
        glow=np.broadcast_to(np.exp(-(dist/9.0)**2)+np.exp(-(dist/34.0)**2)*0.45,(Hd,Wd))*env
        img=A_[k].astype(np.float32)*(1-m[...,None])+B_[k].astype(np.float32)*m[...,None]
        img=img+glow[...,None]*np.array([120,225,255],np.float32)
        core=np.broadcast_to(np.exp(-(dist/2.2)**2),(Hd,Wd))
        img=img*(1-0.85*core[...,None])+255*0.85*core[...,None]
        out.append(np.clip(img,0,255).astype(np.uint8))
    return out
ENC=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{Wd}x{Hd}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p',f'{W}/video.mp4']
tn0=int(round(TR*FPS)); acc=0
for i,p in enumerate(plan):
    if i>=2: acc-=tn0
    p['t0']=acc/FPS; acc+=p['n']
# captions
FB=T+'/fonts/BarlowSemiCondensed-Medium.ttf'
FM=T+'/fonts/IBMPlexMono-Medium.ttf'
if not os.path.exists(FM):
    import glob; FM=glob.glob('/usr/share/fonts/**/IBMPlexMono-Medium.ttf',recursive=True)[0]
fnt=ImageFont.truetype(FB,31); lab=ImageFont.truetype(FM,17)
COL={K:(79,216,235),A:(255,255,255),N:(176,186,204),H:(242,169,59)}
def wrap(text,font,maxw):
    words=text.split(); lines=[]; cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if font.getlength(t)<=maxw: cur=t
        else: lines.append(cur); cur=w
    lines.append(cur); return lines
caps=[]
for p in plan:
    if p['name']=='s14': continue
    for k,(clip,sp,txt) in enumerate(p['lines']):
        st=p['t0']+p['starts'][k]; fd=p['ev'][k][2]
        if k+1<len(p['lines']): en=p['t0']+p['starts'][k+1]-0.05
        else:
            en=st+fd+0.6
            if p['name']!='s14': en=min(en,p['t0']+p['L']-TR+0.1)
        caps.append((st,en,sp,txt,p['name']))
def caption_img(sp,txt,name):
    im=Image.new('RGBA',(Wd,Hd),(0,0,0,0)); d=ImageDraw.Draw(im)
    lines=wrap(txt,fnt,1000)
    tw=max(fnt.getlength(l) for l in lines); lw=lab.getlength(sp)+ (0)
    bw=int(max(tw,lw)+64); bh=int(20+28+len(lines)*38+13)
    x0=(Wd-bw)//2
    if name=='s14': y0=40; y1=y0+bh
    else: y1=Hd-34; y0=y1-bh
    d.rounded_rectangle([x0,y0,x0+bw,y1],radius=12,fill=(10,18,36,215),outline=(79,216,235,90) if sp==K else (90,110,150,120),width=2)
    c=COL[sp]
    d.text((x0+32,y0+12),sp,font=lab,fill=c+(255,))
    yy=y0+12+28
    for l in lines:
        d.text((x0+32,yy),l,font=fnt,fill=(232,238,248,255)); yy+=38
    return im
capimgs=[caption_img(sp,txt,nm) for _,_,sp,txt,nm in caps]

enc=subprocess.Popen(ENC,stdin=subprocess.PIPE)
gfi=0
def emit(fr):
    global gfi
    t=gfi/FPS
    active=[(c,ci) for c,ci in zip(caps,capimgs) if c[0]<=t<c[1]]
    if active:
        base=Image.fromarray(fr).convert('RGBA')
        for c,ci in active:
            a=min(1,(t-c[0])/0.12,(c[1]-t)/0.12)
            if a<1:
                ci2=ci.copy(); al=ci2.getchannel('A').point(lambda v:int(v*max(a,0))); ci2.putalpha(al); base.alpha_composite(ci2)
            else: base.alpha_composite(ci)
        fr=np.asarray(base.convert('RGB'))
    enc.stdin.write(np.ascontiguousarray(fr).tobytes()); gfi+=1
tn=int(round(TR*FPS))
starts_f=[]; held=[]
for i,p in enumerate(plan):
    rp=reader(f"{W}/{p['name']}.mp4"); frs=[]
    while True:
        f=rd(rp)
        if f is None: break
        frs.append(f)
    if i==0:
        starts_f.append(gfi)
        for f in frs: emit(f)
        continue
    if i==1:
        starts_f.append(gfi)
        for f in frs[:-tn]: emit(f)
        held=frs[-tn:]; continue
    starts_f.append(gfi)
    for f in curtain(held,frs[:tn],i,tn): emit(f)
    tail = 0 if i==len(plan)-1 else tn
    for f in frs[tn:len(frs)-tail]: emit(f)
    held=frs[len(frs)-tail:] if tail else []
enc.stdin.close(); enc.wait()
total_frames=gfi; total=gfi/FPS
for p,s0 in zip(plan,starts_f): p['t0']=s0/FPS
# audio
ins=[]; fc=[]; idx=0; labels=[]
def add(path, at, vol, extra=''):
    global idx
    ins.extend(['-i',path]); ms=int(round(at*1000))
    fc.append(f'[{idx}:a]aformat=sample_rates=44100:channel_layouts=stereo,volume={vol}{extra},adelay={ms}|{ms}[a{idx}]'); labels.append(f'[a{idx}]'); idx+=1
P={p['name']:p for p in plan}
add(f'{S}/hum.mp3',P['s02']['t0'],0.16,f',aloop=loop=-1:size=2e9,atrim=0:{total},afade=t=in:d=1.5,afade=t=out:st={total-2.5}:d=2.5')
for p in plan:
    for (clip,_,_),s in zip(p['lines'],p['starts']): add(f'{V}/{clip}.mp3',p['t0']+s,1.0)
    for s in p['sfx']:
        if s=='bang': add(f'{X}/bang.wav',p['t0']+0.15,1.0)
        elif s=='alarm': add(f'{S}/alarm.mp3',p['t0']+0.1,0.22 if p['name']=='s03' else 0.12,',aloop=loop=2:size=2e9' if p['name']=='s04' else '')
        elif s=='emitter': add(f'{S}/emitter.mp3',p['t0']+0.05,0.35)
        elif s=='tap': add(f'{S}/tap.mp3',p['t0']+0.2,0.5)
        elif s=='alert': add(f'{X}/alert.wav',p['t0']+0.15,0.55)
        elif s=='hiss': add(f'{S}/hiss.mp3',p['t0'],0.25 if p['name']=='s09' else 0.12,f',aloop=loop=4:size=2e9,atrim=0:{p["L"]},afade=t=in:d=0.5,afade=t=out:st={p["L"]-0.8}:d=0.8')
        elif s=='send': add(f'{S}/send.mp3',p['t0']+0.2,0.35)
        elif s=='tape': add(f'{S}/tape.mp3',p['t0']+0.3,0.45)
# curtain whooshes
for i,p in enumerate(plan):
    if i>=2:
        ins.extend(['-f','lavfi','-i',f'anoisesrc=color=pink:amplitude=0.5:duration={TR}:seed={i}']); ms=int(round(p['t0']*1000))
        fc.append(f'[{idx}:a]highpass=f=900,lowpass=f=5000,afade=t=in:d={TR/2}:curve=qsin,afade=t=out:st={TR/2}:d={TR/2}:curve=qsin,aformat=sample_rates=44100:channel_layouts=stereo,volume=0.10,adelay={ms}|{ms}[a{idx}]'); labels.append(f'[a{idx}]'); idx+=1
ins.extend(['-f','lavfi','-i','sine=frequency=82:duration=3.5']); ms=int(P['s14']['t0']*1000)
fc.append(f'[{idx}:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=0.12,afade=t=in:d=0.8,afade=t=out:st=2.0:d=1.5,adelay={ms}|{ms}[a{idx}]'); labels.append(f'[a{idx}]'); idx+=1
fc.append(''.join(labels)+f'amix=inputs={len(labels)}:normalize=0,volume=-1dB,alimiter=limit=0.87:level=0,apad=whole_dur={total}[aout]')
run(['ffmpeg','-y',*ins,'-filter_complex',';'.join(fc),'-map','[aout]','-t',str(total),'-c:a','aac','-b:a','192k',f'{W}/audio.m4a'])
run(['ffmpeg','-y','-i',f'{W}/video.mp4','-i',f'{W}/audio.m4a','-c:v','copy','-c:a','copy','-movflags','+faststart','-shortest',f'{T}/teaser-recut.mp4'])
json.dump(dict(plan=plan,caps=[(round(a,2),round(b,2),c,d) for a,b,c,d,_ in caps],total=total),open(f'{W}/plan4.json','w'),indent=1)
for p in plan: print(p['name'], round(p['t0'],2), round(p['L'],2))
print('total',round(total,2))
