const cal2=(m,b,bs)=>`<rect x="-110" y="-110" width="220" height="220" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="6"/><rect x="-110" y="-110" width="220" height="70" rx="20" fill="${RED}"/><rect x="-110" y="-60" width="220" height="20" fill="${RED}"/>${T(0,-62,34,m,{f:'#fff'})}${b}`;
const bld=(x=0)=>`<g transform="translate(${x},0)"><rect x="-60" y="-80" width="120" height="150" fill="${BLUE}" stroke="${NAVY}" stroke-width="5"/>${[0,1,2].map(r=>[0,1].map(c=>`<rect x="${-40+c*50}" y="${-62+r*42}" width="30" height="26" fill="#CFE6F2"/>`).join('')).join('')}</g>`;
const doc=(lab,sub)=>`<rect x="-80" y="-100" width="160" height="200" rx="12" fill="#fff" stroke="${NAVY}" stroke-width="5"/>${[0,1,2,3].map(i=>`<rect x="-55" y="${-55+i*30}" width="${i==3?60:110}" height="10" rx="5" fill="#ccc"/>`).join('')}${T(0,140,30,lab)}${T(0,178,24,sub,{w:400,f:INK})}`;
const SCN={
hook:{svg:()=>room+`<g id="charT" transform="translate(560,560)">${charSit}</g>`+table+
 G('ret',1440,250,pill(520,'RETIRED AT 66',GOLD,NAVY,46,100))+
 G('ins',1440,560,card(620,380)+`<rect x="-310" y="-190" width="620" height="100" rx="22" fill="${BLUE}"/><rect x="-310" y="-120" width="620" height="30" fill="${BLUE}"/>${T(0,-125,40,'COBRA HEALTH PLAN',{f:'#fff'})}${ML(['✓ Same plan','✓ Same doctors','✓ Same card'],0,-10,40,62,{f:GREEN})}`)+
 G('safe',1440,820,pill(420,'Feels safe…',GREEN,'#fff',36,80))+
 G('later',1440,280,pill(760,'SEPT 2028: COBRA ENDS',NAVY,GOLD,44,100))+
 G('miss',1440,600,card(680,440)+`<rect x="-340" y="-220" width="680" height="100" rx="22" fill="${RED}"/><rect x="-340" y="-150" width="680" height="30" fill="${RED}"/>${T(0,-155,36,'MEDICARE SIGN-UP WINDOW',{f:'#fff'})}${T(0,-40,60,'Closed: Nov 2027',{f:RED,w:800})}
  <g id="p1" opacity="0" transform="translate(0,60)">${pill(520,'Months with no coverage',NAVY,'#fff',32,72)}</g><g id="p2" opacity="0" transform="translate(0,150)">${pill(520,'+10% on Part B, for life',RED,'#fff',32,72)}</g>`),
 up:t=>{$('hand1').setAttribute('transform',`rotate(${t*30})`);
  pop('ret',t,A[0]);fade('ret',t,A[0],0.01,A[3],0.3);pop('ins',t,A[1]+0.2);fade('ins',t,A[1]+0.2,0.01,A[3],0.3);pop('safe',t,A[2]);fade('safe',t,A[2],0.01,A[3],0.3);
  pop('later',t,A[3]);pop('miss',t,A[4]);fade('p1',t,A[5],0.3);fade('p2',t,A[5]+2,0.3);
  if(t>=A[4])charAnim(t,'shock',eo(seg(t,A[4],0.3)));else if(t>=A[3])charAnim(t,'squint',1);else if(t>=A[1])charAnim(t,'happy',eo(seg(t,A[1],0.4)));else charAnim(t,'n',0);}},
why:{svg:()=>BG+header('Does COBRA count?',150)+
 G('L',520,520,card(720,460)+`<g transform="translate(0,-110)">${bld()}</g>`+T(0,40,38,'Health plan from a CURRENT job')+`<g id="Lp" opacity="0">${T(0,95,30,'“coverage based on current employment”',{w:400,f:INK})}</g>`+`<g transform="translate(0,165)">${pill(560,'✓ Delay Part B, no penalty',GREEN,'#fff',32,72)}</g>`)+
 G('R',1400,520,card(720,460)+`<g transform="translate(0,-110)">${bld()}<path d="M-80,-100 L80,90 M80,-100 L-80,90" stroke="${RED}" stroke-width="14" stroke-linecap="round"/></g>`+T(0,40,38,'COBRA')+`<g id="Rp" opacity="0">${T(0,95,30,'same plan — but the job is gone',{w:400,f:INK})}</g>`+`<g id="Rv" opacity="0" transform="translate(0,165)">${pill(560,'✗ Doesn’t count',RED,'#fff',34,72)}</g>`),
 up:t=>{pop('hdr',t,A[0]);pop('L',t,A[1]);fade('Lp',t,A[2],0.4);pop('R',t,A[3]);fade('Rp',t,A[4],0.4);const v=seg(t,A[5],0.35);$('Rv').setAttribute('opacity',v);}},
clock:{svg:()=>BG+header('Tom’s calendar',150)+
 [...Array(19)].map((_,i)=>{const m=['M','A','M','J','J','A','S','O','N','D','J','F','M','A','M','J','J','A','S'][i];return G('c'+i,240+i*80,540,`<rect id="cr${i}" x="-36" y="-36" width="72" height="72" rx="10" fill="#fff" stroke="${NAVY}" stroke-width="4"/>${T(0,12,32,m)}`)}).join('')+
 G('yr',960,770,T(-560,0,34,'2027',{w:800})+`<line x1="-150" y1="-30" x2="-150" y2="20" stroke="${NAVY}" stroke-width="4"/>`+T(320,0,34,'2028',{w:800}))+
 G('job',240,540,`<path d="M0,-50 L0,-150" stroke="${RED}" stroke-width="8"/><circle cy="-160" r="14" fill="${RED}"/>`+T(0,-190,30,'Last day of work',{f:RED}))+
 G('sep',600,410,`<path d="M-300,30 L-300,10 L300,10 L300,30" fill="none" stroke="${GREEN}" stroke-width="8"/>`+T(0,-12,32,'8-month window: Apr–Nov 2027',{f:GREEN}))+
 `<g id="cbg" opacity="0"><rect id="cbar" x="284" y="610" width="0" height="56" rx="12" fill="${BLUE}"/><text x="1000" y="650" font-size="32" font-weight="700" text-anchor="middle" fill="#fff">COBRA: 18 months</text></g>`+
 G('clo',1320,410,`<path d="M-380,30 L-380,10 L380,10 L380,30" fill="none" stroke="${RED}" stroke-width="8"/>`+T(0,-12,32,'Window closed for 10 months',{f:RED})),
 up:t=>{pop('hdr',t,A[0]);for(let i=0;i<19;i++){pop('c'+i,t,A[0]+0.3+i*0.05,0.3);
   const g=i>=1&&i<=8?eo(seg(t,A[2]+0.3+(i-1)*0.12,0.3)):0,r=i>=9?eo(seg(t,A[4]+0.3+(i-9)*0.08,0.3)):0;
   $('cr'+i).setAttribute('fill',i==0&&t>A[1]?'#F6D5D0':g?`rgba(63,179,127,${0.55*g})`:r?`rgba(192,57,43,${0.3*r})`:'#fff');}
  fade('yr',t,A[0]+1,0.4);pop('job',t,A[1]+0.3);pop('sep',t,A[2]+0.5);
  $('cbg').setAttribute('opacity',seg(t,A[3],0.3));$('cbar').setAttribute('width',1432*eo(seg(t,A[3],1.4)));pop('clo',t,A[4]+0.4);}},
cost:{svg:()=>BG+header('What Tom’s mistake costs',150)+
 G('k1',360,500,card(520,420)+T(0,-140,32,'Only sign-up option now')+`<g transform="translate(0,-10) scale(0.8)">${cal2('ONLY',T(0,40,40,'Jan–Mar'))}</g>`+T(0,150,28,'General Enrollment Period',{w:400,f:INK}))+
 G('k2',960,500,card(520,420)+T(0,-140,32,'Months with')+T(0,-100,32,'NO Part B',{f:RED})+`<g transform="translate(0,30)"><path d="M0,-80 L70,-55 L70,5 Q70,60 0,85 Q-70,60 -70,5 L-70,-55Z" fill="#F6D5D0" stroke="${RED}" stroke-width="6"/><path d="M-30,-25 L30,35 M30,-25 L-30,35" stroke="${RED}" stroke-width="12" stroke-linecap="round"/></g>`+T(0,160,28,'COBRA ended, no Medicare yet',{w:400,f:INK}))+
 G('k3',1560,500,card(520,420)+T(0,-140,32,'Late penalty, for life')+T(0,-20,96,'+10%',{f:RED,w:800})+T(0,60,30,'$209.40 × 10%',{w:400,f:INK})+T(0,130,48,'≈ $21 / month',{f:NAVY,w:800}))+
 G('gr',960,820,pill(1000,'…and it grows every time the premium rises',NAVY,GOLD,32,80)),
 up:t=>{pop('hdr',t,A[0]);pop('k1',t,A[1]);pop('k2',t,A[2]);pop('k3',t,A[3]);pop('gr',t,A[4]+2.2);}},
both:{svg:()=>BG+header('Medicare pays first. COBRA pays second.',150)+
 G('bill',340,520,card(400,300)+T(0,-80,34,'Doctor bill',{w:400,f:INK})+T(0,20,80,'$10,000',{w:800})+`<path d="M220,0 L330,0 M300,-25 L335,0 L300,25" stroke="${NAVY}" stroke-width="10" fill="none" stroke-linecap="round"/>`)+
 G('m1',1030,400,box(560,130,'#fff',NAVY,'')+`<circle cx="-220" cy="0" r="40" fill="${NAVY}"/>${T(-220,14,40,'1',{f:GOLD})}${T(40,-8,36,'Medicare Part B')}${T(40,34,26,'pays first',{w:400,f:INK})}<g id="x1" opacity="0"><rect x="-280" y="-65" width="560" height="130" rx="16" fill="${RED}" opacity=".15"/><path d="M-120,-45 L200,45 M200,-45 L-120,45" stroke="${RED}" stroke-width="10"/>${T(40,100,30,'Never signed up',{f:RED})}</g>`)+
 G('m2',1030,660,box(560,130,'#fff',NAVY,'')+`<circle cx="-220" cy="0" r="40" fill="${NAVY}"/>${T(-220,14,40,'2',{f:GOLD})}${T(40,-8,36,'COBRA')}${T(40,34,26,'pays only its share',{w:400,f:INK})}`)+
 G('you',1600,530,box(380,300,'#F6D5D0',RED,'')+ML(['YOU may owe','Medicare’s part'],0,-30,38,54,{f:RED})+T(0,90,26,'+ COBRA premiums',{w:400,f:INK})),
 up:t=>{pop('hdr',t,A[0]);pop('bill',t,A[1]);pop('m1',t,A[1]+0.6);pop('m2',t,A[1]+1.4);fade('x1',t,A[2]+0.5,0.4);pop('you',t,A[3]);}},
fix:{svg:()=>BG+header('What Tom should have done',150)+
 G('s0',360,540,card(520,560)+`<rect x="-260" y="-280" width="520" height="90" rx="22" fill="${GOLD}"/><rect x="-260" y="-220" width="520" height="30" fill="${GOLD}"/>${T(0,-222,40,'STEP 1')}<g transform="translate(0,-60) scale(0.7)">${cal2('BEFORE',T(0,25,44,'last')+T(0,75,44,'day'))}</g>${ML(['Sign up for Part B','before the job ends'],0,90,32,44)}${T(0,190,26,'coverage starts the month after',{w:400,f:INK})}`)+
 G('s1',960,540,card(520,560)+`<rect x="-260" y="-280" width="520" height="90" rx="22" fill="${GOLD}"/><rect x="-260" y="-220" width="520" height="30" fill="${GOLD}"/>${T(0,-222,40,'STEP 2')}
  <g id="f1" opacity="0" transform="translate(-120,-60) scale(0.8)">${doc('CMS-40B','Part B application')}</g><g id="f2" opacity="0" transform="translate(120,-60) scale(0.8)">${doc('CMS-L564','Employer signs')}</g><g id="on" opacity="0" transform="translate(0,200)">${pill(420,'or apply at ssa.gov',NAVY,GOLD,30,70)}</g>`)+
 G('s2',1560,540,card(520,560)+`<rect x="-260" y="-280" width="520" height="90" rx="22" fill="${GOLD}"/><rect x="-260" y="-220" width="520" height="30" fill="${GOLD}"/>${T(0,-222,40,'STEP 3')}<g transform="translate(0,-60)">${icPill}</g>${ML(['Line up a drug plan','+ Medigap'],0,90,32,44)}${T(0,190,26,'6-month Medigap window starts',{w:400,f:INK})}`),
 up:t=>{pop('hdr',t,A[0]);pop('s0',t,A[1]);pop('s1',t,A[2]);fade('f1',t,A[3],0.4);fade('f2',t,A[4],0.4);fade('on',t,A[5],0.4);pop('s2',t,A[6]);}},
missed:{svg:()=>BG+header('Already missed the deadline?',150)+
 G('L',520,500,card(720,480)+`<rect x="-360" y="-240" width="720" height="90" rx="22" fill="${NAVY}"/><rect x="-360" y="-180" width="720" height="30" fill="${NAVY}"/>${T(0,-182,36,'1. General Enrollment Period',{f:GOLD})}<g transform="translate(0,-20) scale(0.75)">${cal2('SIGN UP',T(0,25,44,'Jan 1 –')+T(0,80,44,'Mar 31'))}</g><g id="Ls" opacity="0">${T(0,150,30,'Coverage starts the month after',{w:400,f:INK})}</g>`)+
 G('R',1400,500,card(720,480)+`<rect x="-360" y="-240" width="720" height="90" rx="22" fill="${NAVY}"/><rect x="-360" y="-180" width="720" height="30" fill="${NAVY}"/>${T(0,-182,34,'2. Exceptional conditions SEP',{f:GOLD})}${ML(['Employer or health plan','gave you wrong information?'],0,-60,34,48)}<g transform="translate(0,60)">${pill(520,'Ask Social Security',GREEN,'#fff',32,72)}</g><g id="Rs" opacity="0">${T(0,170,30,'It may let you sign up sooner',{w:400,f:INK})}</g>`)+
 G('keep',960,820,pill(1020,'Keep every letter and email about your coverage',GOLD,NAVY,32,80)),
 up:t=>{pop('hdr',t,A[0]);pop('L',t,A[1]);fade('Ls',t,A[2],0.4);pop('R',t,A[3]);fade('Rs',t,A[4],0.4);pop('keep',t,A[5]);}},
recap:{svg:()=>BG+header('COBRA + Medicare: the recap',150)+
 ['COBRA ≠ coverage from a current job','8 months start when the job or work coverage ends','Sign up for Part B <tspan fill="'+GREEN+'">before</tspan> COBRA, not after','Forms CMS-40B + CMS-L564 (or apply online)','Missed it? General Enrollment: Jan–Mar'].map((x,i)=>
 G('r'+i,960,290+i*120,`<rect x="-720" y="-48" width="1440" height="96" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="4"/><circle cx="-650" cy="0" r="34" fill="${NAVY}"/>${T(-650,14,38,i+1,{f:GOLD})}${T(-590,14,38,x,{a:'start'})}`)).join(''),
 up:t=>{pop('hdr',t,A[0]);[0,1,2,3,4].forEach(i=>slide('r'+i,t,A[i+1],-80,0));}}
};
