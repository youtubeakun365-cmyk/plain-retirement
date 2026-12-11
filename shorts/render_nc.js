const {chromium}=require('playwright');const {spawn}=require('child_process');
const P=require('/home/user/channel-pensiun/shorts/plan.json');const FPS=30;
const jobs=[];const seen=new Set();for(const s of P)for(const [v,id] of s.scenes){const k=v+'_'+id;if(!seen.has(k)){seen.add(k);jobs.push([v,id])}}
async function one([v,id]){const D=`/home/user/channel-pensiun/${v}/`;const sc=require(D+'meta.json').find(x=>x.id==id);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
 await p.goto('file://'+D+'anim.html');await p.evaluate(s=>{setScene(s);document.getElementById('cap').style.display='none'},sc);
 const N=Math.round(sc.dur*FPS);const out=`/home/user/channel-pensiun/shorts/build/nc_${v}_${id}.mp4`;
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r','30',out]);
 for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',v,id,N);}
(async()=>{require('fs').mkdirSync('/home/user/channel-pensiun/shorts/build',{recursive:true});const q=[...jobs];await Promise.all([0,1,2,3].map(async()=>{while(q.length)await one(q.shift())}));})();
