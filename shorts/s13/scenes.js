const HO={bg:MINTBG,big:bigTxt('12','MONTHS'),extra:hpill('to undo your Social Security claim')+hstamp('UNDO',false,380,96),cx:830,cy:1185,s0:'squint',s1:'happy'};
const SCN={hook:HOOK(HO),
rule:{svg:()=>BGV+HDR('THE RULE')+Array.from({length:12},(_,i)=>`<g id="m${i}" opacity="${i?0:1}"><rect x="${66+i*80}" y="480" width="70" height="110" rx="10" fill="${GOLD}" stroke="${NAVY}" stroke-width="4"/>${T(101+i*80,548,32,i+1)}</g>`).join('')+
 `<g id="ml" opacity="0">${T(540,660,42,'12 months after you claim',{f:INK})}</g>`+G('d',540,860,at(0,0,doc('SSA-521','Withdrawal form'),1.4)),
 up:t=>{show('hdr');for(let i=1;i<12;i++)fade('m'+i,t,0.2+i*0.18,0.2);fade('ml',t,2.4);pop('d',t,A[1]);}},
catch:{svg:()=>BGV+HDR('THE CATCH',RED,'#fff')+G('r0',540,500,rowI('Every check you got','usd',RED))+G('r1',540,660,rowI('Medicare premiums withheld','usd',RED,42))+
 G('r2',540,820,rowI('Family benefits on your record','usd',RED,40))+G('st',540,1040,stamp('PAY IT ALL BACK',640,64)),
 up:t=>{show('hdr');show('r0');pop('st',t,A[0]+1.2);pop('r1',t,A[1]);pop('r2',t,A[1]+1.4);}},
then:{svg:()=>BGV+HDR('AFTER THAT',GREEN,'#fff')+[[300,200,'later'],[540,320,''],[780,440,'']].map((b,i)=>G('g'+i,b[0],980,`<rect x="-90" y="${-b[1]}" width="180" height="${b[1]}" rx="14" fill="${GREEN}"/>`)).join('')+
 G('up',900,520,up(GREEN,1.6))+`<g id="gl" opacity="0">${T(540,1040,40,'Your benefit can keep growing',{f:INK})}</g>`+G('once',540,1150,pill(760,'Only once in your life',GOLD,NAVY,46,104)),
 up:t=>{show('hdr');show('g0');pop('g1',t,0.8);pop('g2',t,1.4);pop('up',t,1.9);fade('gl',t,2.2);pop('once',t,A[1]);}},
cta:CTA(HO,CTA_MED)};
