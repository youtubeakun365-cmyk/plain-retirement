import json,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/787180503265/scratchpad/tts/'
V=sys.argv[1].rstrip('/')+'/'
CAP=[("sixty-five","65"),("sixty","60"),("fifty","50"),("one hundred percent","100%"),("twenty-four hours","24 hours"),("twelve months","12 months"),
("six months","6 months"),("two years","2 years"),("three-day","3-day"),("Three nights","3 nights"),("S S A forty-four","SSA-44"),("S S A five twenty-one","SSA-521"),
("first to the tenth","1st to the 10th"),("Eleventh to the twentieth","11th to the 20th"),("Twenty-first","21st"),("Second Wednesday","2nd Wednesday"),("Third Wednesday","3rd Wednesday"),("Fourth Wednesday","4th Wednesday")]
SAY=[("IRMAA","Irma"),("HSA","H S A")]
def say(s):
    for a,b in SAY: s=s.replace(a,b)
    return s
def cap(s):
    for a,b in CAP: s=s.replace(a,b)
    return s
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin');sr=24000
S=json.load(open(V+'script.json'));allaud=[];T=0
for sc in S:
    L0=0.04 if sc['id']=='hook' else 0.25;parts=[np.zeros(int(sr*L0),dtype=np.float32)];t=L0;sents=[]
    for txt in sc['text']:
        x,sr=k.create(say(txt),voice='af_heart',speed=0.95,lang='en-us');x=x.astype(np.float32);d=len(x)/sr
        sents.append({'text':txt,'cap':cap(txt),'start':round(t,3),'end':round(t+d,3)})
        g=0.3 if txt.endswith(('.','!','?')) else 0.15
        parts+=[x,np.zeros(int(sr*g),dtype=np.float32)];t+=d+g
    parts.append(np.zeros(int(sr*0.35),dtype=np.float32))
    a=np.concatenate(parts)
    n=round(len(a)/sr*30);a=np.pad(a,(0,max(0,int(n/30*sr)-len(a))))[:int(n/30*sr)]
    sc['dur']=n/30;sc['g0']=T;sc['sents']=sents;T+=sc['dur'];allaud.append(a)
sf.write(V+'narration.wav',np.concatenate(allaud),sr)
json.dump(S,open(V+'meta.json','w'),indent=1)
print(V.split('/')[-2],' '.join(f"{s['id']}:{s['dur']:.1f}" for s in S),'TOTAL',round(T,1))
