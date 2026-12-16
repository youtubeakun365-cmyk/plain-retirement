const HO={bg:ROSEBG,big:bigTxt('SSA-44','',NAVY,NAVY,220)+`<text x="540" y="840" font-size="58" font-weight="800" text-anchor="middle" fill="${RED}">MEDICARE BILL TOO HIGH?</text>`,
 extra:hpill('Retired? 1 form can lower it')+hstamp('OVERCHARGED',true,560,72),cx:830,cy:1185,s0:'shock',s1:'happy'};
const SCN={hook:HOOK(HO),
why:{svg:()=>BGV+HDR('HOW IRMAA WORKS')+
 G('c2',790,640,card(400,320)+T(0,-70,44,'2027')+T(0,10,40,'Medicare',{f:INK})+T(0,60,40,'bill',{f:INK,w:400}))+
 G('c1',290,640,card(400,320,'#FFF7E0',GOLD)+T(0,-70,44,'2025')+T(0,10,40,'Tax return',{f:INK})+T(0,60,40,'income',{f:INK,w:400}))+
 `<g id="ar" opacity="0">${arrowR(500,640,80)}</g>`+G('lab',540,920,pill(840,'Income from 2 years ago',GOLD,NAVY,46,108)),
 up:t=>{show('hdr');show('c2');pop('c1',t,A[0]+3.6);fade('ar',t,A[0]+4.0);pop('lab',t,A[0]+4.6);}},
gap:{svg:()=>BGV+HDR('JUST RETIRED?',RED,'#fff')+
 `<g id="b1">${`<rect x="230" y="480" width="200" height="520" rx="14" fill="${BLUE}"/>`+T(330,1060,38,'Old income')+T(330,460,40,'Work')}</g>`+
 G('b2',750,1000,`<rect x="-100" y="-180" width="200" height="180" rx="14" fill="${GREEN}"/>`+T(0,60,38,'Now')+T(0,-200,40,'Retired'))+
 G('st',540,1170,stamp('BILLED ON OLD INCOME',760,54)),
 up:t=>{show('hdr');pop('b2',t,A[0]+1.6);pop('st',t,A[0]+3.0);}},
fix:{svg:()=>BGV+HDR('THE FIX',GREEN,'#fff')+
 G('d',540,600,at(0,0,doc('SSA-44','Life-changing event'),1.8))+
 G('r0',540,1060,rowI('Stopping work counts')),
 up:t=>{show('hdr');show('d');pop('r0',t,A[1]);}},
cta:CTA(HO,CTA_MED)};
