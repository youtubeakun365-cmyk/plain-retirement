import json,subprocess as sp
B='/home/user/channel-pensiun/shorts/build/';P=json.load(open('plan.json'))
for s in P:
    ins=[];fl=[];caps=[];off=0;aud=[]
    for j,(v,id) in enumerate(s['scenes']):
        sc=[x for x in json.load(open(f'/home/user/channel-pensiun/{v}/meta.json')) if x['id']==id][0]
        ins+=['-i',f'{B}nc_{v}_{id}.mp4'];
        aud.append((f'/home/user/channel-pensiun/{v}/narration.wav',sc['g0'],sc['dur']))
        for k,c in enumerate(sc['sents']):
            nx=sc['sents'][k+1]['start'] if k+1<len(sc['sents']) else sc['dur']
            caps.append((off+c['start']-0.05,off+nx-0.06))
        off+=sc['dur']
    n=len(s['scenes']);END=2.5
    ins+=['-loop','1','-t',str(off+END),'-i',f"{B}{s['id']}_bg.png",'-loop','1','-t',str(END),'-i',f"{B}{s['id']}_end.png"]
    bg=n;en=n+1
    for k in range(len(caps)): ins+=['-loop','1','-t',str(off),'-i',f"{B}{s['id']}_cap{k}.png"]
    for j,(f,g0,d) in enumerate(aud): ins+=['-ss',f'{g0:.3f}','-t',f'{d:.3f}','-i',f]
    a0=n+2+len(caps)
    fl.append(''.join(f'[{j}:v]' for j in range(n))+f'concat=n={n}:v=1:a=0,scale=1080:608,setsar=1[sc]')
    fl.append(f'[{bg}:v][sc]overlay=0:664:shortest=0:eof_action=pass,trim=duration={off}[v0]');last='v0'
    for k,(t0,t1) in enumerate(caps):
        fl.append(f"[{last}][{n+2+k}:v]overlay=0:0:enable='between(t,{t0:.3f},{t1:.3f})'[c{k}]");last=f'c{k}'
    fl.append(f'[{last}]fps=30,format=yuv420p,setsar=1[main];[{en}:v]fps=30,format=yuv420p,setsar=1[endv];[main][endv]concat=n=2:v=1:a=0[vout]')
    fl.append(''.join(f'[{a0+j}:a]' for j in range(len(aud)))+f'concat=n={len(aud)}:v=0:a=1,apad=whole_dur={off+END}[aout]')
    out=f"/home/user/channel-pensiun/shorts/{s['id']}.mp4"
    sp.run(['ffmpeg','-y','-loglevel','error']+ins+['-filter_complex',';'.join(fl),'-map','[vout]','-map','[aout]','-c:v','libx264','-preset','medium','-crf','20','-c:a','aac','-b:a','192k','-t',f'{off+END:.3f}',out],check=True)
    print(s['id'],round(off+END,1),'s')
