const {chromium}=require('playwright');const D='/home/user/channel-pensiun/shorts/s14/';const S=require(D+'meta.json');
const only=process.argv[2]?process.argv[2].split(','):null;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+D+'anim.html');require('fs').mkdirSync(D+'prev',{recursive:true});
for(const sc of S){if(sc.type!='A'||(only&&!only.includes(sc.id)))continue;await p.evaluate(s=>setScene(s),sc);
 const ts=sc.sents.map(s=>s.end-0.1);let i=0;
 for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${D}prev/${sc.id}_${i++}.png`});}}
console.log(errs.join('\n')||'no errors');await b.close();})();
