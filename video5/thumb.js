const {chromium}=require('playwright');const D='/home/user/channel-pensiun/video5/';const S=require(D+'meta.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+D+'anim.html');const sc=S.find(s=>s.id=='hook');await p.evaluate(s=>setScene(s),sc);await p.evaluate(t=>render(t),sc.sents[4].start+1.5);
await p.evaluate(()=>{document.getElementById('cap').remove();document.querySelector('.logo').remove();
 const st=document.getElementById('stage');const ch=document.getElementById('charT');[...st.children].forEach(c=>{if(c!==ch)c.remove()});
 st.insertAdjacentHTML('afterbegin','<rect width="1920" height="1080" fill="#0F2A44"/><circle cx="1420" cy="620" r="430" fill="#1B3B5C"/>');
 ch.setAttribute('transform','translate(1420,700) scale(1.55)');
 const d=document.createElement('div');d.innerHTML=`<div style="position:absolute;left:70px;top:90px;font:900 210px/0.95 'DejaVu Sans';color:#E2B547;letter-spacing:-4px">COBRA</div>
 <div style="position:absolute;left:76px;top:310px;font:900 150px/1 'DejaVu Sans';color:#F4F1EA;letter-spacing:-3px">AT 65?</div>
 <div style="position:absolute;left:70px;top:560px;background:#C0392B;color:#fff;font:900 96px/1 'DejaVu Sans';padding:28px 40px;border-radius:24px;transform:rotate(-3deg)">+10%<br><span style="font-size:70px">FOR LIFE</span></div>`;document.body.appendChild(d);});
await p.screenshot({path:D+'thumbnail-video5.png'});await b.close();})();
