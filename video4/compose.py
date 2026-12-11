import json,subprocess as sp
V='/home/user/channel-pensiun/video4/';B=V+'build/';BR='/home/user/channel-pensiun/video4/broll/';F=30
S=json.load(open(V+'meta.json'))
def dur(f):return float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
enc=['-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r',str(F),'-an']
out=[]
for s in S:
    o=f"{B}seg_{s['id']}.mp4";out.append(o);nf=round(s['dur']*F)
    if s['type']=='A':continue
    D=nf/F;clips=s['clips'];per=D/len(clips);args=[];fl=[]
    for k,c in enumerate(clips):
        f=f"{BR}{c}.mp4";L=dur(f);ss=min(0.5,max(0,L-per-0.1));z=0.06
        args+=['-i',f]
        fl.append(f"[{k}:v]trim=start={ss:.2f}:duration={per+0.1:.3f},setpts=PTS-STARTPTS,scale=2016:1134:force_original_aspect_ratio=increase,crop=1920:1080,fps={F},eq=brightness=-0.05:saturation=0.92,setsar=1,trim=end_frame={round(per*F)+2}[c{k}]")
    n=len(clips);fl.append(''.join(f'[c{k}]' for k in range(n))+f'concat=n={n}:v=1:a=0[base]')
    args+=['-loop','1','-i',f"{B}panel_{s['id']}.png"];pi=n
    fl.append(f"[{pi}:v]format=rgba,fade=in:st=0.2:d=0.5:alpha=1[pn]");fl.append('[base][pn]overlay=0:0:shortest=1[v0]');last='v0'
    for j,c in enumerate(s['sents']):
        nx=s['sents'][j+1]['start'] if j+1<len(s['sents']) else D
        args+=['-loop','1','-i',f"{B}cap_{s['id']}_{j}.png"];idx=pi+1+j
        fl.append(f"[{last}][{idx}:v]overlay=0:0:shortest=1:enable='between(t,{c['start']-0.05:.3f},{nx-0.06:.3f})'[v{j+1}]");last=f'v{j+1}'
    sp.run(['ffmpeg','-y','-loglevel','error']+args+['-filter_complex',';'.join(fl),'-map',f'[{last}]','-frames:v',str(nf)]+enc+[o],check=True)
    print('seg',s['id'],round(dur(o),2),'/',round(D,2),flush=True)
open(B+'list.txt','w').write(''.join(f"file '{o}'\n" for o in out))
sp.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',B+'list.txt','-i',V+'narration.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',V+'plain-retirement-video4.mp4'],check=True)
print('final',dur(V+'plain-retirement-video4.mp4'))
