const HO={bg:SKYBG,big:bigTxt('3','NIGHTS',NAVY,NAVY,420),extra:hpill('in the hospital')+hstamp('NOT COVERED',true,520,72),cx:830,cy:1185,s0:'squint',s1:'shock'};
const dayBox=(i,col,lab)=>G('d'+i,240+i*300,600,`<rect x="-120" y="-90" width="240" height="180" rx="18" fill="${col}" stroke="${NAVY}" stroke-width="5"/>`+T(0,-20,44,'Day '+(i+1),{f:'#fff'})+T(0,40,30,lab,{f:'#fff'}));
const SCN={hook:HOOK(HO),
rule:{svg:()=>BGV+HDR('THE RULE')+[0,1,2].map(i=>dayBox(i,GREEN,'INPATIENT')).join('')+G('res',540,860,fpill(940,'→ Rehab (skilled nursing) covered',GREEN,'#fff',44,112)),
 up:t=>{show('hdr');show('d0');pop('d1',t,0.6);pop('d2',t,1.0);pop('res',t,A[0]+3.8);}},
trap:{svg:()=>BGV+HDR('THE TRAP',RED,'#fff')+[0,1,2].map(i=>dayBox(i,GOLD,'OBSERVATION')).join('')+
 G('lab',540,830,pill(820,'Observation = outpatient',NAVY,'#fff',46,108))+G('st',540,1040,stamp('DON’T COUNT',560,80)),
 up:t=>{show('hdr');[0,1,2].forEach(i=>show('d'+i));pop('lab',t,A[0]+1.6);pop('st',t,A[1]);}},
tip:{svg:()=>BGV+HDR('ASK THE HOSPITAL',GREEN,'#fff')+G('bb',540,560,bubble(920,240,['Am I an inpatient,','or under observation?'],50))+
 G('d',540,880,at(0,0,doc('MOON notice','after 24 hours'),1.3))+note('ma',1170,'Medicare Advantage plans may have different rules.'),
 up:t=>{show('hdr');show('bb');pop('d',t,A[1]);fade('ma',t,A[1]+1.5);}},
cta:CTA(HO,CTA_MED)};
