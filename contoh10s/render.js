const {chromium}=require('playwright');const {spawn}=require('child_process');
const D='/home/user/channel-pensiun/contoh10s/';const meta=require(D+'meta.json');
const FPS=30;const N=Math.ceil(meta.total*FPS);const shot=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+D+'anim.html');await p.evaluate(m=>setMeta(m),meta);
if(shot){for(const s of shot.split(',')){await p.evaluate(t=>render(t),+s);await p.screenshot({path:D+'f_'+s+'.png'});}await b.close();return;}
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-i',D+'narr.wav','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',D+'contoh-10-detik.mp4']);
for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',N);})();
