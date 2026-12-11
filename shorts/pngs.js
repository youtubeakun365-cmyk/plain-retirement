const {chromium}=require('playwright');const fs=require('fs');const B='/home/user/channel-pensiun/shorts/build/';
const P=require('/home/user/channel-pensiun/shorts/plan.json');
const LOGO='data:image/svg+xml;base64,'+fs.readFileSync('/home/user/channel-pensiun/logo/plain-retirement.svg').toString('base64');
const css=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:'DejaVu Sans',Arial;position:relative;overflow:hidden}
.bg{background:#F4F1EA}.head{position:absolute;left:60px;right:60px;top:200px;height:400px;display:flex;align-items:center;justify-content:center;text-align:center;font:900 92px/1.08 'DejaVu Sans';color:#0F2A44}
.head span{color:#C0392B}.frame{position:absolute;left:0;top:660px;width:1080px;height:608px;border-top:8px solid #0F2A44;border-bottom:8px solid #0F2A44}
.brand{position:absolute;left:50%;transform:translateX(-50%);bottom:150px;background:#0F2A44;padding:10px 30px 10px 10px;border-radius:60px;display:flex;align-items:center;gap:18px;font:700 40px Georgia,'DejaVu Serif',serif;color:#F4F1EA;white-space:nowrap}
.brand img{width:72px;height:72px;border-radius:50%}
.cap{position:absolute;left:60px;right:60px;top:1330px;text-align:center;font:800 58px/1.32 'DejaVu Sans';color:#fff}
.cap span{background:#0F2A44;padding:8px 22px;border-radius:16px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.end{background:#0F2A44;color:#F4F1EA;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:50px}
.end h1{font:900 84px/1.1 'DejaVu Sans';color:#E2B547;padding:0 70px}.end p{font:700 50px/1.3 'DejaVu Sans';padding:0 80px}.end img{width:260px;height:260px;border-radius:50%}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const s of P){
 await p.setContent(`<html><head><style>${css}</style></head><body class="bg"><div class="head"><div>${s.head}</div></div><div class="frame" style="background:#ddd"></div><div class="brand"><img src="${LOGO}">Plain Retirement</div></body></html>`);await p.waitForTimeout(200);
 await p.screenshot({path:`${B}${s.id}_bg.png`});
 await p.setContent(`<html><head><style>${css}</style></head><body class="end"><img src="${LOGO}"><h1>Full breakdown on the channel</h1><p>Watch the full video ↑<br>and subscribe for plain retirement math.</p></body></html>`);await p.waitForTimeout(200);
 await p.screenshot({path:`${B}${s.id}_end.png`});
 let k=0;for(const [v,id] of s.scenes){const sc=require(`/home/user/channel-pensiun/${v}/meta.json`).find(x=>x.id==id);
  for(const c of sc.sents){await p.setContent(`<html><head><style>${css}</style></head><body style="background:transparent"><div class="cap"><span>${c.cap}</span></div></body></html>`);
   await p.screenshot({path:`${B}${s.id}_cap${k++}.png`,omitBackground:true});}}}
await b.close();console.log('ok')})();
