const {chromium}=require('playwright');const D='/home/user/channel-pensiun/video4/';const S=require(D+'meta.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+D+'anim.html');const sc=S.find(s=>s.id=='cold');await p.evaluate(s=>setScene(s),sc);await p.evaluate(t=>render(t),sc.dur-0.2);
await p.evaluate(()=>{document.getElementById('cap').remove();document.querySelector('.logo').remove();
 document.querySelectorAll('#stage > g').forEach(g=>{const tr=g.getAttribute('transform')||'';if(tr.startsWith('translate(150')||tr.startsWith('translate(860,220')||tr.startsWith('translate(860,700'))g.remove()});
 document.querySelectorAll('#stage > rect').forEach(r=>{if(['#B88A5A','#9C7247'].includes(r.getAttribute('fill')))r.remove()});document.getElementById('charT').setAttribute('transform','translate(420,800) scale(1.25)');
 document.getElementById('letter').parentNode.setAttribute('transform','translate(1460,560) scale(1.12)');
 const d=document.createElement('div');d.innerHTML=`<div style="position:absolute;left:40px;top:34px;width:1000px;font:900 108px/1.0 'DejaVu Sans';color:#0F2A44;letter-spacing:-2px">MEDICARE<br>AT 65: <span style="color:#C0392B">4</span><br>DEADLINES</div>`;document.body.appendChild(d);});
await p.screenshot({path:D+'thumbnail-video4.png'});await b.close();})();
