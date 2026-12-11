import json,re,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/787180503265/scratchpad/tts/'
V='/home/user/channel-pensiun/video4/'
R=[("two hundred nine dollars and forty cents","$209.40"),("forty-two dollars","$42"),("five hundred dollars","$500"),
("twenty-four percent","24%"),("twenty percent","20%"),("ten percent","10%"),("one percent","1%"),
("sixty-fifth","65th"),("sixty-five","65"),("sixty-three","63"),("twenty employees","20 employees"),("twelve months","12 months"),
("seven-month","7-month"),("eight-month","8-month"),("six-month","6-month"),("seven months","7 months"),("eight months","8 months"),
("six months","6 months"),("three months","3 months"),("two years","2 years"),("four of them","4 of them"),("all four","all 4"),("four deadlines","4 deadlines"),("Seven months","7 months"),("Eight months","8 months"),("Six months","6 months"),("Three months","3 months"),("Two years","2 years")]
def say(s): return s.replace("ssa.gov","S S A dot gov")
def cap(s):
    for a,b in R: s=s.replace(a,b)
    return s
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin');sr=24000
S=json.load(open(V+'script.json'));allaud=[];T=0
for sc in S:
    parts=[np.zeros(int(sr*0.25),dtype=np.float32)];t=0.25;sents=[]
    for i,txt in enumerate(sc['text']):
        x,sr=k.create(say(txt),voice='af_heart',speed=0.95,lang='en-us');x=x.astype(np.float32);d=len(x)/sr
        sents.append({'text':txt,'cap':cap(txt),'start':round(t,3),'end':round(t+d,3)})
        g=0.3 if txt.endswith(('.','!','?')) else 0.15
        parts+=[x,np.zeros(int(sr*g),dtype=np.float32)];t+=d+g
    parts.append(np.zeros(int(sr*0.35),dtype=np.float32))
    a=np.concatenate(parts)
    n=round(len(a)/sr*30);a=np.pad(a,(0,max(0,int(n/30*sr)-len(a))))[:int(n/30*sr)]  # frame-aligned
    sc['dur']=n/30;sc['g0']=T;sc['sents']=sents;T+=sc['dur'];allaud.append(a)
    print(sc['id'],round(sc['dur'],1),flush=True)
sf.write(V+'narration.wav',np.concatenate(allaud),sr)
json.dump(S,open(V+'meta.json','w'),indent=1)
print('TOTAL',round(T,1),'s =',round(T/60,2),'min')
