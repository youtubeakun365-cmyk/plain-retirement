const {chromium}=require('playwright');const D='/home/user/channel-pensiun/video3/';
const S=require(D+'meta.json');const LOGO='data:image/svg+xml;base64,'+require('fs').readFileSync('/home/user/channel-pensiun/logo/plain-retirement.svg').toString('base64');
const css=`*{margin:0;box-sizing:border-box}body{width:1920px;height:1080px;background:transparent;font-family:"DejaVu Sans",Arial,sans-serif;color:#F4F1EA;position:relative;overflow:hidden}
.grad{position:absolute;left:0;right:0;bottom:0;height:340px;background:linear-gradient(transparent,#0F2A44e6)}
.logo{position:absolute;top:36px;left:44px;background:#0F2A44;padding:6px 18px 6px 6px;border-radius:40px;display:flex;align-items:center;gap:12px;font:700 26px Georgia,"DejaVu Serif",serif}
.logo img{width:50px;height:50px;border-radius:50%}
.panel{position:absolute;left:60px;top:130px;max-width:1100px;background:#0F2A44e8;border-left:10px solid #E2B547;border-radius:0 18px 18px 0;padding:30px 44px}
.t{font:700 56px Georgia,"DejaVu Serif",serif;line-height:1.15}.s{font-size:38px;margin-top:12px;color:#E2B547;font-weight:700}
.l{font-size:36px;margin-top:20px;display:flex;gap:18px;align-items:center}.l b{width:46px;height:46px;border-radius:50%;background:#3FB37F;color:#0F2A44;display:flex;align-items:center;justify-content:center;font-size:30px;flex:none}
.cap{position:absolute;left:140px;right:140px;bottom:46px;text-align:center;font:700 46px/1.35 "DejaVu Sans",Arial}
.cap span{background:#0F2A44;padding:8px 22px;border-radius:14px;box-decoration-break:clone;-webkit-box-decoration-break:clone}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
for(const s of S){if(s.type!='F')continue;const pn=s.panel;
 let h=`<div class="grad"></div><div class="logo"><img src="${LOGO}">Plain Retirement</div><div class="panel"><div class="t">${pn.t}</div>`;
 if(pn.s)h+=`<div class="s">${pn.s}</div>`;if(pn.l)h+=pn.l.map(x=>`<div class="l"><b>✓</b>${x}</div>`).join('');h+='</div>';
 await p.setContent(`<html><head><style>${css}</style></head><body>${h}</body></html>`);await p.waitForTimeout(150);
 await p.screenshot({path:`${D}build/panel_${s.id}.png`,omitBackground:true});
 for(const [k,c] of s.sents.entries()){await p.setContent(`<html><head><style>${css}</style></head><body><div class="cap"><span>${c.cap}</span></div></body></html>`);
  await p.screenshot({path:`${D}build/cap_${s.id}_${k}.png`,omitBackground:true});}}
await b.close();console.log('ok')})();
