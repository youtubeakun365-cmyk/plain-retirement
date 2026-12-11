const {chromium}=require('playwright');const D='/home/user/channel-pensiun/video3/';const S=require(D+'meta.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+D+'anim.html');const sc=S.find(s=>s.id=='hook');await p.evaluate(s=>setScene(s),sc);await p.evaluate(t=>render(t),sc.dur-0.2);
await p.evaluate(()=>{document.getElementById('cap').remove();document.querySelectorAll('#stage > g').forEach(g=>{const tr=g.getAttribute('transform')||'';if(tr.startsWith('translate(150')||tr.startsWith('translate(860,220'))g.remove()});document.querySelector('.logo').remove();
 const ch=document.getElementById('charT');ch.setAttribute('transform','translate(470,700) scale(1.3)');
 document.getElementById('letter').setAttribute('transform','translate(0,60) scale(1.1)');document.getElementById('q').setAttribute('opacity',0);
 const d=document.createElement('div');d.innerHTML=`<div style="position:absolute;left:40px;top:30px;width:900px;font:900 104px/1.0 'DejaVu Sans';color:#0F2A44;letter-spacing:-2px">WORKING?<br>YOUR CHECK<br>CAN <span style="color:#C0392B">STOP</span></div>
 <div style="position:absolute;left:46px;bottom:40px;background:#0F2A44;color:#E2B547;font:800 58px 'DejaVu Sans';padding:10px 28px;border-radius:16px">THE $25,560 RULE</div>`;document.body.appendChild(d);});
await p.screenshot({path:D+'thumbnail-video2.png'});await b.close();})();
