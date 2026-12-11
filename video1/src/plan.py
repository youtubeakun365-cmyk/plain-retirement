import json,re
V='/home/user/channel-pensiun/video1/'
m=json.load(open(V+'audio/meta.json'))
st=[];t=0
for x in m: st.append(t); t+=x['dur']
L6=['Your health is poor or family longevity is short','You stopped working and need the income','You are the lower earner and your spouse waits']
L7=['You are healthy and longevity runs in your family','You have savings to bridge the gap','You are the higher earner (protects your spouse)']
# (scene, a, b, type, clips[(id,dur)], panel)
P=[
(1,0,None,'F',['7477605','6970209','6975457'],{'t':'One decision. Three ages.','s':'Claim at 62 · 67 · or 70?'}),
(2,0,None,'F',['1793371','8124014'],{'t':'Full retirement age: 67','s':'If you were born in 1960 or later'}),
(3,0,5,'F',['8439149'],{'t':'Your benefit depends on','s':'when you claim'}),
(3,5,None,'A',None,None),
(4,0,None,'F',['5466769','5981353','6266432','5466780'],{'t':'Example: $2,000 full benefit at 67','l':['Claim at 62  →  about $1,400 / month','Claim at 67  →  $2,000 / month','Claim at 70  →  about $2,480 / month','2027 cost-of-living adjustment: +3.6%']}),
(5,0,12,'F',['6963492','31250072'],{'t':'Which pays more in total?','s':'It depends on how long you live'}),
(5,12,None,'A',None,None),
(6,0,None,'F',['8413541','8375706'],{'t':'When claiming at 62 can make sense','l':L6}),
(7,0,None,'F',['8939279','6816825','8939290'],{'t':'When waiting to 70 can make sense','l':L7}),
(8,0,12,'F',['8123994','8719391'],{'t':'The earnings test trap','s':'Working while claiming early'}),
(8,12,None,'A',None,None),
(9,0,None,'F',['7329851','8161471','7893131'],{'t':'The summary','l':['62  →  smaller checks, sooner','67  →  your full benefit','70  →  the biggest check you can get']}),
(10,0,12,'F',['7393805','5591299'],{'t':'Check your own numbers','s':'ssa.gov/myaccount'}),
(10,12,None,'A',None,None),
]
segs=[];caps=[];fdur=0
for i,(n,a,b,ty,clips,panel) in enumerate(P):
    x=m[n-1];D=x['dur'];b=D if b is None else b
    g0=st[n-1]+a;g1=st[n-1]+b
    s={'i':i,'scene':n,'type':ty,'g0':g0,'g1':g1,'dur':g1-g0,'clips':clips,'panel':panel}
    if ty=='F':
        fdur+=g1-g0
        sents=[y.strip() for y in re.findall(r'[^.!?]+[.!?]+["”]?|[^.!?]+$',x['text'])]
        tot=len(''.join(sents));speak=D-0.6;c=0;wins=[]
        for k,se in enumerate(sents):
            s0=c/tot*speak;c+=len(se);s1=c/tot*speak if k<len(sents)-1 else D
            lo=max(s0,a);hi=min(s1,b)
            if hi>lo: wins.append({'text':se,'t0':lo-a,'t1':hi-a,'id':f'cap_{i}_{k}'})
        s['caps']=wins;caps+=wins
    segs.append(s)
json.dump(segs,open(V+'build/plan.json','w'),indent=1)
print('footage %.1fs of %.1fs = %.0f%%'%(fdur,t,fdur/t*100))
