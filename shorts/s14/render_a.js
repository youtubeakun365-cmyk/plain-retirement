const {chromium}=require('playwright');const {spawn}=require('child_process');
const D='/home/user/channel-pensiun/shorts/s14/';const S=require(D+'meta.json');const FPS=30;
async function one(sc){const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+D+'anim.html');await p.evaluate(s=>setScene(s),sc);const N=Math.round(sc.dur*FPS);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r','30',D+'build/seg_'+sc.id+'.mp4']);
 for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',sc.id,N);}
(async()=>{const A=S.filter(s=>s.type=='A');const q=[...A];await Promise.all([0,1,2,3].map(async()=>{while(q.length)await one(q.shift())}));})();
