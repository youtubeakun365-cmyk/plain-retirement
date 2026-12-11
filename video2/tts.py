import json,re,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/787180503265/scratchpad/tts/'
V='/home/user/channel-pensiun/video2/'
R=[("three point six percent","3.6%"),("two point eight percent","2.8%"),("two hundred two dollars and ninety cents","$202.90"),
("two hundred nine dollars and forty cents","$209.40"),("six dollars and fifty cents","$6.50"),("two hundred eighty-three dollars","$283"),
("two hundred ninety-two","$292"),("two-thousand-dollar","$2,000"),("seventy-two dollars","$72"),("seventy-two","$72"),("six fifty","$6.50"),
("sixty-five dollars and fifty cents","$65.50"),("fifteen hundred dollars","$1,500"),("fifty-four dollars","$54"),
("one hundred and eight dollars","$108"),("three thousand","$3,000"),("two thousand","$2,000"),("eighty-five percent","85%"),("twenty-five thousand dollars","$25,000"),
("thirty-two thousand","$32,000"),("sixty-five and older","65 and older"),("six thousand dollars","$6,000"),
("seven, ten, twelve, or twenty-two percent","7, 10, 12, or 22%"),("two hundred nine forty","$209.40"),("SSA forty-four","SSA-44"),
("January first","January 1"),("March thirty-first","March 31")]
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
