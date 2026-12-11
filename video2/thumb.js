const {chromium}=require('playwright');const D='/home/user/channel-pensiun/video2/';const S=require(D+'meta.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+D+'anim.html');const sc=S.find(s=>s.id=='hook');await p.evaluate(s=>setScene(s),sc);await p.evaluate(t=>render(t),sc.dur-0.2);
await p.evaluate(()=>{document.getElementById('cap').remove();document.querySelectorAll('#stage > g').forEach(g=>{const tr=g.getAttribute('transform')||'';if(tr.startsWith('translate(150')||tr.startsWith('translate(860,220'))g.remove()});document.querySelector('.logo').remove();
 const ch=document.getElementById('charT');ch.setAttribute('transform','translate(470,640) scale(1.45)');
 document.getElementById('letter').setAttribute('transform','translate(1430,560) scale(1.12)');
 const d=document.createElement('div');d.innerHTML=`<div style="position:absolute;left:40px;top:30px;width:900px;font:900 118px/1.02 'DejaVu Sans';color:#0F2A44;letter-spacing:-2px">YOUR RAISE<br>ISN'T <span style="color:#C0392B">3.6%</span></div>
 <div style="position:absolute;left:46px;bottom:40px;background:#0F2A44;color:#E2B547;font:800 58px 'DejaVu Sans';padding:10px 28px;border-radius:16px">2027 COLA, REAL MATH</div>`;document.body.appendChild(d);});
await p.screenshot({path:D+'thumbnail-video2.png'});await b.close();})();
