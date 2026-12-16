const HO={bg:MINTBG,big:bigTxt('$0','CHECKUP?'),extra:hpill('your free Medicare visit')+hstamp('SURPRISE BILL',true,560,72),cx:830,cy:1185,s0:'shock',s1:'squint'};
const SCN={hook:HOOK(HO),
rule:{svg:()=>BGV+HDR('WHAT’S FREE',GREEN,'#fff')+G('r0',540,520,rowI('Yearly wellness visit'))+G('r1',540,680,rowI('Doctor accepts assignment'))+
 G('res',540,880,pill(520,'= $0',GREEN,'#fff',64,124)),
 up:t=>{show('hdr');show('r0');pop('r1',t,A[0]+3.4);pop('res',t,A[0]+4.4);}},
trap:{svg:()=>BGV+HDR('THE CATCH',RED,'#fff')+G('x0',540,480,xrow('Not a full physical exam'))+
 G('c1',290,800,card(440,300,'#fff',GREEN)+T(0,-60,42,'Wellness')+T(0,10,40,'checklist',{f:INK})+T(0,90,72,'$0',{f:GREEN,w:900}))+
 G('c2',790,800,card(440,300,'#fff',RED)+T(0,-60,42,'New problem')+T(0,10,40,'checked',{f:INK})+T(0,70,38,'Copay +',{f:RED,w:800})+T(0,115,38,'deductible',{f:RED,w:800})),
 up:t=>{show('hdr');show('x0');pop('c1',t,A[1]);pop('c2',t,A[1]+1.8);}},
tip:{svg:()=>BGV+HDR('ASK FIRST',GREEN,'#fff')+G('bb',540,620,bubble(900,280,['What’s covered as wellness?','What may be billed?'],50))+
 at(540,1080,charW,0.6),
 up:t=>{show('hdr');show('bb');charAnim(t,'happy',1);}},
cta:CTA(HO,CTA_MED)};
