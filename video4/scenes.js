const MAUVE='#A35D7A';
const ML=(lines,x,y,s,gap,o={})=>lines.map((l,i)=>T(x,y+i*gap,s,l,o)).join('');
const charW=charSit.split(BLUE).join(MAUVE).replace(/<path d="M-86,-20 Q-90,-95[^>]*>/,`<path d="M-104,60 Q-120,-104 0,-108 Q120,-104 104,60 Q96,10 84,-36 Q40,-70 -10,-62 Q-60,-58 -84,-36 Q-96,10 -104,60 Z" fill="#CFCFCF"/><circle cx="-90" cy="40" r="9" fill="${GOLD}"/><circle cx="90" cy="40" r="9" fill="${GOLD}"/>`);
function charAnim(t,st,k){const bob=Math.sin(t*2.2)*4,sh=st=='shock'?k:0;
 $('armL').setAttribute('transform',`translate(-100,${10+bob}) rotate(${10+35*sh})`);$('armR').setAttribute('transform',`translate(100,${10+bob}) rotate(${-10-35*sh})`);
 $('head').setAttribute('transform',`translate(0,${-140+bob*1.3-sh*12}) rotate(${st=='squint'?8:Math.sin(t*1.3)*2})`);face(st,k);
 if(((t%3.1)<0.12)&&st!='squint'&&st!='shock'){$('eyeL').setAttribute('ry',1.5);$('eyeR').setAttribute('ry',1.5);}}
const pill=(w,txt,bg=NAVY,fg=CREAM,s=36,h=90)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${bg}"/>${T(0,s*0.36,s,txt,{f:fg})}`;
const box=(w,h,fill,st,lab,s=30,fg=NAVY)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${st}" stroke-width="5"/>${lab?T(0,s*0.36,s,lab,{f:fg}):''}`;
const stamp=(txt,w=460,s=80)=>`<g transform="rotate(-8)"><rect x="${-w/2}" y="-70" width="${w}" height="140" rx="16" fill="${CREAM}" fill-opacity=".85" stroke="${RED}" stroke-width="10"/>${T(0,s*0.36,s,txt,{f:RED,w:800})}</g>`;
const BG=`<rect width="1920" height="1080" fill="${CREAM}"/>`;
const SCN={
cold:{svg:()=>room+`<g id="charT" transform="translate(560,560)">${charW}</g>`+table+
 G('cal',1440,420,`<g transform="scale(1.4)">${cal('SPRING','65')}</g>`)+
 G('note',1440,740,pill(700,'Healthy · part-time · no health plan',NAVY,CREAM,32))+
 G('later',1440,460,pill(620,'2 YEARS LATER…',GOLD,NAVY,60,140))+
 G('letter',1440,500,card(660,680)+`<rect x="-330" y="-340" width="660" height="110" rx="22" fill="${NAVY}"/><rect x="-330" y="-260" width="660" height="30" fill="${NAVY}"/>${T(0,-273,38,'MEDICARE PART B',{f:CREAM})}
  ${T(0,-150,32,'Your monthly premium',{w:400,f:INK})}${T(0,-70,70,'$209.40')}
  <g id="pct" opacity="0">${T(0,40,110,'+20%',{f:RED,w:800})}</g>
  <g id="ny" opacity="0">${T(0,130,40,'1 year only',{w:400,f:INK})}<line x1="-120" y1="117" x2="120" y2="117" stroke="${RED}" stroke-width="7"/></g>
  <g id="life" opacity="0" transform="translate(0,230)">${stamp('FOR LIFE')}</g>`),
 up:t=>{$('hand1').setAttribute('transform',`rotate(${t*30})`);
  pop('cal',t,A[0]);fade('cal',t,A[0],0.01,A[2],0.3);pop('note',t,A[1]+0.2);fade('note',t,A[1]+0.2,0.01,A[2],0.3);
  pop('later',t,A[2]);fade('later',t,A[2],0.01,A[3],0.3);pop('letter',t,A[3]+0.2);
  $('pct').setAttribute('opacity',eo(seg(t,A[4]+0.6,0.3)));$('ny').setAttribute('opacity',eo(seg(t,A[5],0.3)));
  const l=seg(t,A[6]+0.1,0.3);$('life').setAttribute('opacity',l);$('life').setAttribute('transform',`translate(0,230) scale(${1.6-0.6*eo(l)})`);
  if(t>=A[4]+0.5)charAnim(t,'shock',eo(seg(t,A[4]+0.5,0.3)));else if(t>=A[3])charAnim(t,'squint',1);else if(t>=A[1]&&t<A[2])charAnim(t,'happy',eo(seg(t,A[1],0.4)));else charAnim(t,'n',0);}},
map:{svg:()=>BG+header('Your Medicare deadline road map',170)+
 `<line id="road" x1="200" y1="560" x2="1720" y2="560" stroke="${NAVY}" stroke-width="14" stroke-linecap="round" stroke-dasharray="1520" stroke-dashoffset="1520"/>`+
 [['7 months','Sign-up window'],['8 months','After work coverage'],['6 months','Medigap window'],['63 days','Drug coverage']].map((x,i)=>G('f'+i,380+i*380,560,
 `<line x1="0" y1="0" x2="0" y2="-170" stroke="${NAVY}" stroke-width="6"/><path d="M0,-170 L120,-140 L0,-110Z" fill="${[GREEN,BLUE,GOLD,RED][i]}"/>
  <circle r="40" fill="${NAVY}"/>${T(0,15,40,i+1,{f:GOLD})}${T(0,110,48,x[0])}${T(0,160,30,x[1],{w:400,f:INK})}`)).join(''),
 up:t=>{pop('hdr',t,A[0]);$('road').setAttribute('stroke-dashoffset',1520*(1-eo(seg(t,A[0]+0.2,1.0))));for(let i=0;i<4;i++)pop('f'+i,t,A[i+1]);}},
d1:{svg:()=>BG+header('Deadline 1: Initial Enrollment Period',150)+
 G('len',960,265,pill(520,'7 months long',NAVY,GOLD,40))+
 ['−3 mo','−2 mo','−1 mo','Birthday','+1 mo','+2 mo','+3 mo'].map((m,i)=>G('b'+i,300+i*220,500,
 `<rect id="bx${i}" x="-95" y="-95" width="190" height="190" rx="18" fill="#fff" stroke="${NAVY}" stroke-width="5"/>${i==3?`<circle cy="-20" r="34" fill="${GOLD}"/>${T(0,-6,34,'65')}`:`<rect x="-50" y="-55" width="100" height="70" rx="8" fill="none" stroke="${NAVY}" stroke-width="4"/>`}${T(0,60,32,m)}`)).join('')+
 G('n1',520,750,`<path d="M-200,-110 L-200,-140 L200,-140 L200,-110" fill="none" stroke="${GREEN}" stroke-width="8"/>`+box(620,150,'#fff',GREEN,'')+ML(['Sign up here →','coverage starts on','day 1 of birthday month'],0,-30,32,40,{f:NAVY}))+
 G('n2',1290,750,`<path d="M-330,-110 L-330,-140 L330,-140 L330,-110" fill="none" stroke="${BLUE}" stroke-width="8"/>`+box(620,150,'#fff',BLUE,'')+ML(['Sign up here →','coverage starts the','month after you sign up'],0,-30,32,40,{f:NAVY})),
 up:t=>{pop('hdr',t,A[0]);pop('len',t,A[1]);for(let i=0;i<7;i++){pop('b'+i,t,A[1]+0.3+i*0.12,0.35);
  const g=i<3?eo(seg(t,A[3],0.4)):0,b=i>3?eo(seg(t,A[4],0.4)):0;$('bx'+i).setAttribute('fill',g?`rgba(63,179,127,${0.35*g})`:b?`rgba(94,127,163,${0.3*b})`:i==3&&t>A[2]+2?'#FFF3CF':'#fff');}
  if(t>A[2]){const k=Math.floor((t-A[2])/0.4);for(let i=0;i<7;i++)if(k%8==i)$('b'+i).setAttribute('transform','scale(1.08)');}
  pop('n1',t,A[3]+0.3);pop('n2',t,A[4]+0.3);}},
penalty:{svg:()=>BG+header('The Part B late penalty',150)+
 G('prem',520,330,box(700,170,'#fff',NAVY,'')+T(0,-25,30,'2027 standard Part B premium',{w:400,f:INK})+`<text id="premN" x="0" y="50" font-size="68" font-weight="800" text-anchor="middle" fill="${NAVY}">$209.40</text>`)+
 G('rule',520,510,pill(700,'+10% for every full 12 months late',RED,'#fff',34))+
 G('calc',520,700,box(700,200,NAVY,NAVY,'')+T(0,-35,36,'Linda: 2 years late = +20%',{f:CREAM})+T(0,45,54,'+$41.88 / month',{f:GOLD,w:800}))+
 `<line x1="1080" y1="800" x2="1700" y2="800" stroke="${NAVY}" stroke-width="6"/>`+
 G('bar',1300,800,`<rect x="-90" y="-400" width="180" height="400" fill="${BLUE}"/>${T(0,-190,34,'$209.40',{f:'#fff'})}
  <rect id="ex" x="-90" y="-400" width="180" height="0" fill="${RED}"/><g id="exT" opacity="0">${T(120,-420,40,'+$42/mo',{f:RED,a:'start'})}${T(120,-370,34,'≈ $500 / year',{w:400,f:INK,a:'start'})}</g>`)+
 G('grow',1620,620,up(RED,1.4)+T(0,-90,30,'grows when premium rises',{f:RED})),
 up:t=>{pop('hdr',t,A[0]);pop('prem',t,A[1]);counter('premN',0,209.40,seg(t,A[1]+0.3,1.2),'$',2);pop('rule',t,A[2]);
  fade('bar',t,A[1]+0.5,0.4);const e=eo(seg(t,A[3]+0.3,0.7));$('ex').setAttribute('height',80*e);$('ex').setAttribute('y',-400-80*e);
  pop('calc',t,A[3]+0.3);$('exT').setAttribute('opacity',seg(t,A[4],0.3));pop('grow',t,A[5]);
  if(t>A[5]){$('grow').setAttribute('transform',`translate(0,${Math.sin(t*4)*8})`);}}},
d2:{svg:()=>BG+header('Deadline 2: Still working at 65?',150)+
 G('job',960,300,box(1300,130,'#fff',NAVY,'')+T(0,-12,36,'Health plan from a CURRENT job (yours or your spouse’s)')+T(0,38,32,'→ you can usually delay Part B, no penalty',{f:GREEN}))+
 G('end',260,640,`<rect x="-14" y="-110" width="28" height="220" rx="8" fill="${RED}"/>${ML(['Job or','coverage','ends'],0,150,30,36,{f:RED})}`)+
 [...Array(8)].map((_,i)=>G('m'+i,420+i*165,640,box(145,130,GREEN,NAVY,String(i+1),48,'#fff'))).join('')+
 G('sep',1000,480,pill(900,'Special Enrollment Period: 8 months',GOLD,NAVY,36))+
 G('lab',1000,770,T(0,0,34,'whichever ends first starts the clock',{w:400,f:INK})),
 up:t=>{pop('hdr',t,A[0]);pop('job',t,A[1]);pop('end',t,A[2]);for(let i=0;i<8;i++)pop('m'+i,t,A[2]+0.6+i*0.25,0.35);fade('lab',t,A[2]+2,0.4);pop('sep',t,A[3]);}},
traps:{svg:()=>BG+header('Two traps to avoid',150)+
 G('c1',520,510,card(760,500)+`<rect x="-380" y="-250" width="760" height="100" rx="22" fill="${RED}"/><rect x="-380" y="-180" width="760" height="30" fill="${RED}"/>${T(0,-183,46,'TRAP 1: COBRA',{f:'#fff'})}
  <g id="c1a" opacity="0">${ML(['COBRA does NOT count as','coverage from current work'],0,-80,36,48)}</g>
  <g id="c1b" opacity="0"><g transform="translate(-230,110)"><circle r="70" fill="#fff" stroke="${NAVY}" stroke-width="7"/><line id="ch" x1="0" y1="0" x2="0" y2="-50" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><circle r="8" fill="${NAVY}"/></g>${ML(['Your 8-month clock','is already running'],70,90,36,48,{f:RED})}</g>`)+
 G('c2',1400,510,card(760,500)+`<rect x="-380" y="-250" width="760" height="100" rx="22" fill="${RED}"/><rect x="-380" y="-180" width="760" height="30" fill="${RED}"/>${T(0,-183,46,'TRAP 2: SMALL EMPLOYER',{f:'#fff'})}
  <g id="c2a" opacity="0">${ML(['Fewer than 20 employees?','Medicare usually pays first'],0,-80,36,48)}</g>
  <g id="c2b" opacity="0">${pill(560,'→ You likely need Part B at 65',GREEN,'#fff',32)}</g>`)+
 G('wr',960,830,pill(1020,'Ask your benefits office — get it in writing',NAVY,GOLD,34,80)),
 up:t=>{pop('hdr',t,A[0]);pop('c1',t,A[1]);fade('c1a',t,A[2],0.4);fade('c1b',t,A[3],0.4);$('ch').setAttribute('transform',`rotate(${(t-A[3])*120})`);
  pop('c2',t,A[4]);fade('c2a',t,A[5],0.4);fade('c2b',t,A[5]+2.8,0.4);$('c2b').parentNode&&$('c2b').setAttribute('transform','translate(0,110)');
  if(t<A[5]+2.8)$('c2b').setAttribute('opacity',0);pop('wr',t,A[6]);}},
d3:{svg:()=>BG+header('Deadline 3: Medigap open enrollment',150)+
 [...Array(6)].map((_,i)=>G('g'+i,260+i*160,370,box(140,130,GREEN,NAVY,String(i+1),46,'#fff'))).join('')+
 G('gl',660,270,T(0,0,32,'6 months from Part B start (age 65+)',{f:GREEN}))+
 G('rz',1440,370,box(500,130,'#F6D5D0',RED,'')+ML(['After that (most states):','health questions'],0,-10,32,42,{f:RED}))+
 G('sh',430,680,`<path d="M0,-130 L110,-90 L110,10 Q110,100 0,140 Q-110,100 -110,10 L-110,-90Z" fill="${GREEN}" stroke="${NAVY}" stroke-width="6"/><path d="M-45,0 L-10,35 L50,-35" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>`+ML(["Can’t turn you down","Can’t charge you more"],150,-10,36,54,{a:'start'}))+
 G('form',1440,680,card(520,320)+T(0,-110,32,'Health questionnaire',{f:NAVY})+['Diabetes?','Heart condition?','High blood pressure?'].map((q,i)=>`<rect x="-200" y="${-70+i*65}" width="36" height="36" rx="6" fill="#fff" stroke="${NAVY}" stroke-width="4"/><path id="q${i}" d="M-194,${-52+i*65} l10,12 l18,-24" stroke="${RED}" stroke-width="6" fill="none" opacity="0"/>${T(-145,-40+i*65,32,q,{a:'start',w:400,f:INK})}`).join('')+`<g transform="translate(40,70)"><g id="den" opacity="0">${stamp('DENIED',380,70)}</g></g>`),
 up:t=>{pop('hdr',t,A[0]);for(let i=0;i<6;i++)pop('g'+i,t,A[1]+0.3+i*0.15,0.35);pop('gl',t,A[2]);pop('sh',t,A[3]);pop('rz',t,A[4]);pop('form',t,A[5]-0.2);
  for(let i=0;i<3;i++)$('q'+i).setAttribute('opacity',seg(t,A[5]+i*0.6,0.2));$('den').setAttribute('opacity',eo(seg(t,A[5]+3.6,0.25)));}},
d4:{svg:()=>BG+header('Deadline 4: Drug coverage (Part D)',150)+
 G('days',500,420,`<g transform="translate(0,-20) scale(1.1)">${cal('MAX GAP','63')}</g>`+T(0,170,34,'days in a row without coverage',{w:400,f:INK}))+
 G('form',1340,420,box(820,240,NAVY,NAVY,'')+T(0,-50,40,'Penalty =',{f:CREAM})+T(0,10,36,'1% of national base premium',{f:GOLD})+T(0,65,36,'× months without coverage',{f:GOLD}))+
 [...Array(24)].map((_,i)=>G('p'+i,270+i*60,700,`<rect x="-24" y="-24" width="48" height="48" rx="8" fill="${RED}"/>`)).join('')+
 G('tot',960,800,T(0,0,40,'24 months without = +24%, for life',{f:RED}))+
 G('tip',960,800,pill(1120,'No prescriptions? A low-cost plan is cheap insurance',GREEN,'#fff',32,80)),
 up:t=>{pop('hdr',t,A[0]);pop('days',t,A[1]);pop('form',t,A[2]);for(let i=0;i<24;i++)pop('p'+i,t,A[3]+i*0.07,0.3);pop('tot',t,A[3]+1.2);fade('tot',t,A[3]+1.2,0.01,A[4],0.3);pop('tip',t,A[4]);}},
redo:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/><rect y="700" width="1920" height="380" fill="#E8E1D3"/>`+`<g transform="translate(450,580)">${charW}</g>`+
 G('h',960,150,T(0,0,62,'What Linda should have done',{fam:SERIF}))+
 G('list',1360,500,card(900,560)+[['3 months before her birthday:','check if her coverage counts'],['No coverage? Sign up for','Part B + a drug plan right away'],['Pick a Medigap plan in the','first 6 months — no health questions']].map((x,i)=>
  `<g id="it${i}" opacity="0" transform="translate(0,${-170+i*165})"><circle cx="-370" cy="0" r="36" fill="${GREEN}"/><path d="M-386,0 L-374,12 L-352,-12" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>${T(-310,-10,32,x[0],{a:'start'})}${T(-310,34,32,x[1],{a:'start',w:400,f:INK})}</g>`).join(''))+
 G('np',1360,500,`<rect x="-420" y="-110" width="840" height="220" rx="30" fill="${GREEN}" stroke="${NAVY}" stroke-width="6"/><text id="npT" x="0" y="30" font-size="80" font-weight="800" text-anchor="middle" fill="#fff">SAME LINDA.</text>`)+confettiSVG,
 up:t=>{pop('h',t,A[0]);pop('list',t,A[1]-0.2);for(let i=0;i<3;i++)fade('it'+i,t,A[i+1],0.4);
  fade('list',t,A[1]-0.2,0.01,A[4],0.3);pop('np',t,A[4]);$('npT').textContent=t>=A[6]?'EVER.':t>=A[5]?'NO PENALTY.':'SAME LINDA.';confetti(t,A[6]);
  if(t>=A[4])charAnim(t,'happy',1);else if(t>=A[1])charAnim(t,'happy',0.5);else charAnim(t,'n',0);}},
recap:{svg:()=>BG+header('The 4 Medicare deadlines',160)+
 [['7 months','around your 65th birthday',GREEN],['8 months','after work coverage ends (not COBRA)',BLUE],['6 months','Medigap — no health questions',GOLD],['63 days','max without drug coverage',RED]].map((x,i)=>
 G('r'+i,960,320+i*140,`<rect x="-720" y="-55" width="1440" height="110" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="4"/><rect x="-720" y="-55" width="320" height="110" rx="20" fill="${x[2]}"/>${T(-560,16,46,x[0],{f:'#fff'})}${T(-360,15,40,x[1],{a:'start'})}`)).join(''),
 up:t=>{pop('hdr',t,A[0]);[0,1,2,3].forEach(i=>slide('r'+i,t,A[i+1],-80,0));}}
};
