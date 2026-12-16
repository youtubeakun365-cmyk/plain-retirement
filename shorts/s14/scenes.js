const HO={bg:ROSEBG,big:bigTxt('6','MONTHS',RED,NAVY,420),extra:hpill('before Medicare: stop HSA deposits')+hstamp('STOP',true,360,100),cx:830,cy:1185,s0:'shock',s1:'squint'};
const cells=(col,lab)=>Array.from({length:6},(_,i)=>`<g id="c${i}" opacity="0"><rect x="${70+i*135}" y="560" width="120" height="140" rx="14" fill="${col}" stroke="${NAVY}" stroke-width="4"/>${T(130+i*135,645,40,'-'+(6-i),{f:'#fff'})}</g>`).join('')+
 `<rect x="880" y="560" width="140" height="140" rx="14" fill="${NAVY}"/>${T(950,625,30,'SIGN',{f:'#fff'})}${T(950,665,30,'UP',{f:'#fff'})}`+`<g id="cl" opacity="0">${T(540,780,40,lab,{f:INK})}</g>`;
const SCN={hook:HOOK(HO),
back:{svg:()=>BGV+HDR('PART A GOES BACK')+cells(GREEN,'Part A can start up to 6 months earlier')+note('n65',850,'(but not before age 65)',34),
 up:t=>{show('hdr');for(let i=0;i<6;i++)fade('c'+(5-i),t,A[0]+2.6+i*0.25,0.2);if(t<A[0]+2.6)show('c5');fade('cl',t,A[0]+3.6);fade('n65',t,A[0]+4.2);}},
tax:{svg:()=>BGV+HDR('THE TAX TRAP',RED,'#fff')+G('x0',540,430,xrow('No HSA deposits with Medicare',42))+cells(RED,'Deposits in these months = excess')+G('st',540,1000,stamp('TAX PENALTY',560,80)),
 up:t=>{show('hdr');show('x0');for(let i=0;i<6;i++)show('c'+i);fade('cl',t,A[0]+2.5);pop('st',t,A[1]);}},
tip:{svg:()=>BGV+HDR('GOOD TO KNOW',GREEN,'#fff')+G('c',540,560,card(900,280)+T(0,-60,46,'Social Security after 65')+T(0,20,44,'→ Part A starts automatically',{f:INK})+T(0,90,34,'(and HSA deposits must stop)',{f:RED,w:400}))+
 G('r0',540,880,rowI('HSA money still pays medical costs','check',GREEN,38)),
 up:t=>{show('hdr');show('c');pop('r0',t,A[1]);}},
cta:CTA(HO,CTA_MED)};
