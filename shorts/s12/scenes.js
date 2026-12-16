const HO={bg:MINTBG,big:bigTxt('100%','SURVIVOR',GREEN,NAVY,300),extra:hpill('of your late spouse’s Social Security')+hstamp('UP TO',false,380,90),cx:830,cy:1185,s0:'shock',s1:'happy'};
const bar=(x,h,col,l1,l2)=>`<rect x="${x-110}" y="${980-h}" width="220" height="${h}" rx="16" fill="${col}"/>`+T(x,1040,38,l1)+T(x,1085,34,l2,{w:400,f:INK});
const SCN={hook:HOOK(HO),
fra:{svg:()=>BGV+HDR('AT FULL RETIREMENT AGE')+`<g id="b1">${bar(320,420,BLUE,'Spouse’s','benefit')}</g>`+G('b2',0,0,bar(760,420,GREEN,'Your survivor','benefit'))+
 G('eq',540,470,pill(560,'= up to 100%',GOLD,NAVY,50,110)),
 up:t=>{show('hdr');fade('b2',t,A[0]+2.6);pop('eq',t,A[0]+3.6);}},
early:{svg:()=>BGV+HDR('START AT 60?')+G('r0',540,500,rowI('Start at 60 (reduced amount)','check',GOLD,42))+G('r1',540,660,rowI('Disabled? From 50','check',GOLD,42))+
 G('hi',540,880,fpill(960,'Own + survivor? You get the higher one',NAVY,'#fff',40,110)),
 up:t=>{show('hdr');show('r0');pop('r1',t,A[0]+2.2);pop('hi',t,A[1]);}},
remarry:{svg:()=>BGV+HDR('REMARRIED?')+
 G('c1',290,600,card(440,300,'#fff',RED)+T(0,-50,44,'Before 60')+T(0,40,38,'usually lose it',{f:RED}))+
 G('c2',790,600,card(440,300,'#fff',GREEN)+T(0,-50,44,'After 60')+T(0,40,38,'keep it ✓',{f:GREEN}))+at(540,1060,charW,0.6),
 up:t=>{show('hdr');show('c2');pop('c1',t,A[0]+1.2);charAnim(t,'happy',1);}},
cta:CTA(HO,CTA_MED)};
