import json,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D='/tmp/claude-0/s/787180503265/scratchpad/tts/'
O='/home/user/channel-pensiun/contoh10s/'
lines=["Picture this.",
 "You open your Social Security letter.",
 "A three point six percent raise!",
 "But then you look closer...",
 "and Medicare quietly takes a big bite out of it."]
k=Kokoro(D+'kokoro-v1.0.onnx',D+'voices-v1.0.bin')
out=[];meta=[];t=0.3;sr=24000
out.append(np.zeros(int(sr*0.3),dtype=np.float32))
for i,l in enumerate(lines):
    x,sr=k.create(l,voice='am_michael',speed=1.0,lang='en-us')
    x=x.astype(np.float32);d=len(x)/sr
    meta.append({'text':l,'start':round(t,3),'end':round(t+d,3)})
    gap=0.25 if i<len(lines)-1 else 0.8
    out+= [x,np.zeros(int(sr*gap),dtype=np.float32)];t+=d+gap
a=np.concatenate(out);sf.write(O+'narr.wav',a,sr)
json.dump({'total':round(len(a)/sr,3),'lines':meta},open(O+'meta.json','w'),indent=1)
print(json.dumps(meta,indent=1),len(a)/sr)
