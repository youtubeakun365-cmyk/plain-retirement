const HO={bg:SKYBG,big:at(540,600,cal2('PAYDAY',T(0,50,84,'WED')),2.2),extra:hpill('2nd, 3rd or 4th Wednesday?')+hstamp('PAYDAY',false,400,90),cx:830,cy:1185,s0:'squint',s1:'happy'};
const prow=(l,r)=>`<rect x="-440" y="-70" width="880" height="140" rx="22" fill="#fff" stroke="${NAVY}" stroke-width="5"/>`+T(-400,16,46,l,{a:'start'})+at(230,0,pill(340,r,GOLD,NAVY,44,96));
const SCN={hook:HOOK(HO),
days:{svg:()=>BGV+HDR('BIRTHDAY → PAYDAY')+G('r0',540,520,prow('Born 1st–10th','2nd Wed'))+G('r1',540,700,prow('Born 11th–20th','3rd Wed'))+G('r2',540,880,prow('Born 21st–31st','4th Wed')),
 up:t=>{show('hdr');show('r0');pop('r1',t,A[1]);pop('r2',t,A[2]);}},
late:{svg:()=>BGV+HDR('ONE MONTH BEHIND')+G('c1',280,640,at(0,0,cal2('JULY',T(0,50,48,'benefit')),1.4))+`<g id="ar" opacity="0">${arrowR(470,640,140)}</g>`+
 G('c2',800,640,at(0,0,cal2('AUGUST',T(0,50,48,'paid',{f:GREEN})),1.4))+note('ex',960,'Started before May 1997, or get SSI? Different dates.',34),
 up:t=>{show('hdr');show('c1');fade('ar',t,A[1]);pop('c2',t,A[1]+0.3);fade('ex',t,A[1]+1.2);}},
cta:CTA(HO,CTA_MED)};
