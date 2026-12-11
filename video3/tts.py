import json,re,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/787180503265/scratchpad/tts/'
V='/home/user/channel-pensiun/video3/'
R=[("twenty-five thousand, five hundred sixty dollars","$25,560"),("thirty-five thousand, five hundred sixty dollars","$35,560"),
("sixty-seven thousand, nine hundred twenty dollars","$67,920"),("sixty-seven thousand, nine hundred twenty","$67,920"),
("two thousand one hundred thirty dollars","$2,130"),("fourteen hundred dollars","$1,400"),("fifty-six hundred dollars","$5,600"),
("ten thousand dollars","$10,000"),("five thousand dollars","$5,000"),("six hundred more","$600 more"),("Four times fourteen hundred","4 × $1,400"),
("one dollar","$1"),("two dollars","$2"),("three dollars","$3"),("sixty-three","63"),("sixty-seven","67"),("first four checks","first 4 checks"),("four withheld","4 withheld")]
def cap(s):
    for a,b in R: s=s.replace(a,b)
    return s
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin');sr=24000
S=json.load(open(V+'script.json'));allaud=[];T=0
for sc in S:
    parts=[np.zeros(int(sr*0.25),dtype=np.float32)];t=0.25;sents=[]
    for i,txt in enumerate(sc['text']):
        x,sr=k.create(txt,voice='am_michael',speed=1.0,lang='en-us');x=x.astype(np.float32);d=len(x)/sr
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
