const {chromium}=require('playwright');const D=process.argv[2].replace(/\/?$/,'/');const S=require(D+'meta.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));require('fs').rmSync(D+'prev',{recursive:true,force:true});
await p.goto('file://'+D+'anim.html');require('fs').mkdirSync(D+'prev',{recursive:true});let n=0;
for(const sc of S){await p.evaluate(s=>setScene(s),sc);
 const ts=[0.02,...sc.sents.map(s=>s.end-0.1)];if(sc.id=='cta')ts.push(sc.dur-0.05);
 for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${D}prev/${String(n++).padStart(2,'0')}_${sc.id}.png`});}}
console.log(D,errs.join('\n')||'no errors',n);await b.close();})();
