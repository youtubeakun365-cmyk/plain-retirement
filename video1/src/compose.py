import json,subprocess as sp
V='/home/user/channel-pensiun/video1/';B=V+'build/';F=30
segs=json.load(open(B+'plan.json'))
def dur(f):return float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
out=[]
for s in segs:
    nf=round(s['g1']*F)-round(s['g0']*F);D=nf/F;o=f"{B}seg_{s['i']:02d}.mp4";out.append(o)
    enc=['-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-r',str(F),'-frames:v',str(nf),'-an']
    if s['type']=='A':
        sp.run(['ffmpeg','-y','-loglevel','error','-ss',f"{round(s['g0']*F)/F:.4f}",'-i',V+'silent.mp4']+enc+[o],check=True);continue
    clips=s['clips'];per=D/len(clips);args=[];fl=[]
    for k,c in enumerate(clips):
        f=f"{V}broll/{c}.mp4";L=dur(f);ss=min(0.5,max(0,L-per-0.1))
        args+=['-i',f];fl.append(f"[{k}:v]trim=start={ss:.2f}:duration={per+0.1:.3f},setpts=PTS-STARTPTS,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps={F},eq=brightness=-0.05:saturation=0.92,setsar=1,trim=end_frame={round(per*F)+2}[c{k}]")
    n=len(clips);fl.append(''.join(f'[c{k}]' for k in range(n))+f'concat=n={n}:v=1:a=0[base]')
    args+=['-loop','1','-i',f"{B}panel_{s['i']}.png"];pi=n
    fl.append(f"[{pi}:v]format=rgba,fade=in:st=0.2:d=0.5:alpha=1[pn]");fl.append('[base][pn]overlay=0:0:shortest=1[v0]')
    last='v0'
    for j,c in enumerate(s['caps']):
        args+=['-loop','1','-i',f"{B}{c['id']}.png"];idx=pi+1+j
        fl.append(f"[{last}][{idx}:v]overlay=0:0:shortest=1:enable='between(t,{c['t0']:.3f},{c['t1']:.3f})'[v{j+1}]");last=f'v{j+1}'
    sp.run(['ffmpeg','-y','-loglevel','error']+args+['-filter_complex',';'.join(fl),'-map',f'[{last}]']+enc+[o],check=True)
    print('seg',s['i'],'ok',round(dur(o),2),'/',round(D,2),flush=True)
open(B+'list.txt','w').write(''.join(f"file '{o}'\n" for o in out))
sp.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',B+'list.txt','-i',V+'audio/narration.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',V+'plain-retirement-video1-v2.mp4'],check=True)
print('final',dur(V+'plain-retirement-video1-v2.mp4'))
