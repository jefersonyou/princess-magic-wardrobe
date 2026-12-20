"""Render original scene loops using FluidSynth and the system GM soundfont."""
import ctypes as c, subprocess, numpy as np
lib=c.CDLL('libfluidsynth.so.3')
for name in ('new_fluid_settings','new_fluid_synth'):
    getattr(lib,name).restype=c.c_void_p
settings=c.c_void_p(lib.new_fluid_settings())
s=c.c_void_p(lib.new_fluid_synth(settings))
assert lib.fluid_synth_sfload(s,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)>=0
# tempo, key, lead, accompaniment, progression, rhythmic motif, response
scores=[
(124,0,56,46,'1403503414033140','0-242-12','42-10-24'),
(142,2,71,45,'0304310403041344','024-2-10','2-124210'),
(116,5,11,12,'0314031402531344','42-402-1','024-542-'),
(132,3,40,46,'0514301405143144','02464210','2-4-6542'),
(126,-2,68,0,'3140314031503144','2-124-21','4-521-02'),
(108,0,8,46,'0354031403541344','4-20-124','2-10-420'),
(146,2,73,45,'0434053404341344','04245421','024-642-'),
(138,-3,61,0,'5334053453140344','0-024-42','6-542-10'),
(68,0,10,46,'0354031403541344','4---2-0-','2---1-0-')]
def render(idx,score):
    bpm,key,lead,arp,seq,first,reply=score
    lib.fluid_synth_system_reset(s)
    for ch,prog in enumerate([lead,arp,48,42,60,47,9]):
        lib.fluid_synth_program_change(s,ch,prog)
    step=round(44100*30/bpm)
    events={}
    def hit(t,ch,n,d,v):
        events.setdefault(t,[]).append((ch,n,v))
        events.setdefault(t+d,[]).append((ch,n,0))
    def pitch(i):return 60+key+[0,2,4,5,7,9,11][i%7]+12*(i//7)
    for bar,root in enumerate(map(int,seq)):
        t=bar*16
        if root>3:root-=7
        motif=first if bar%4 in (0,2) else reply
        if bar%4==3:motif='4-2-0---'
        if bar>=8 and bar%4==2:motif='642-124-'
        for j,k in enumerate(motif):
            if k=='-':continue
            duration=2
            while j+duration//2<8 and motif[j+duration//2]=='-':duration+=2
            n=pitch(root+int(k)+7)
            hit(t+2*j,0,n,duration,84 if j else 97)
            if bar>=8 and j%2==0:hit(t+2*j,6,n,duration,53)
        for k in [0,2,4]:
            hit(t,2,pitch(root+k),16,59 if bar<8 else 72)
            if idx!=8 and bar>=8:hit(t+8,4,pitch(root+k)-12,7,65)
        for j,k in enumerate([0,2,4,7,4,2,7,4]):
            hit(t+j*2,1,pitch(root+k),2,58+10*(j%2))
        for j in [0,8]:hit(t+j,3,pitch(root+(4 if j else 0))-24,8,87)
        if idx!=8:
            for j in ([0,4,8,12] if idx in [3,7] else [0,8]):
                hit(t+j,9,36,2,88)
            for j in [4,12]:hit(t+j,9,38,2,65)
            for j in [2,6,10,14]:hit(t+j,9,42,1,55)
            if bar%4==0:
                hit(t,9,49,6,54)
                hit(t,5,pitch(root)-12,8,90)
    buf=np.empty((272*step//2,2),np.float32)
    for i in range(272):
        for ch,n,v in events.get(i,[]):
            if v:lib.fluid_synth_noteon(s,ch,n,v)
            else:lib.fluid_synth_noteoff(s,ch,n)
        ptr=c.c_void_p(buf[i*step//2:].ctypes.data)
        lib.fluid_synth_write_float(s,step//2,ptr,0,2,ptr,1,2)
    audio=buf[:128*step]
    audio[:8*step]+=buf[128*step:]*np.linspace(1,0,8*step)[:,None]
    audio*=min(.88/np.max(np.abs(audio)),(.049 if idx==8 else .085)/np.std(audio))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','44100','-ac','2','-i','-','-b:a','128k',f'assets/theme{idx}.mp3'],input=audio.tobytes(),check=True)
for i,score in enumerate(scores):render(i,score)
