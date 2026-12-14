import json,re,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/787180503265/scratchpad/tts/'
V='/home/user/channel-pensiun/shorts/s5/'
R=[("Sixty-three days","63 days"),("sixty-three days","63 days"),("one percent","1%"),("twenty-four percent","24%"),("Two years","2 years"),("Twenty-four percent","24%"),
("eight-month","8-month"),("six-month","6-month"),("Eighteen months","18 months"),("eighteen months","18 months"),("twelve months","12 months"),
("ten months","10 months"),("eight months","8 months"),("January first to March thirty-first","January 1 to March 31"),("Step one","Step 1"),("Step two","Step 2"),("Step three","Step 3"),("two forms","2 forms"),("four Medicare","4 Medicare")]
def say(s): return s.replace("ssa.gov","S S A dot gov").replace("healthcare.gov","healthcare dot gov").replace("CMS-40B","C M S forty B").replace("CMS-L564","C M S, L five sixty-four").replace("COBRA","Cobra")
def cap(s):
    for a,b in R: s=s.replace(a,b)
    return s
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin');sr=24000
S=json.load(open(V+'script.json'));allaud=[];T=0
for sc in S:
    L0=0.04 if sc['id']=='hook' else 0.25;parts=[np.zeros(int(sr*L0),dtype=np.float32)];t=L0;sents=[]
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
