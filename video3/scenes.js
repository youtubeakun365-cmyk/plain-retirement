const SCN={
hook:{svg:()=>room+`<g id="charT" transform="translate(560,560)">${charSit}</g>`+table+
 G('age',300,520,`<rect x="-90" y="-44" width="180" height="88" rx="44" fill="${NAVY}"/>${T(0,16,44,'AGE 63',{f:GOLD})}`)+
 G('job',820,470,`<rect x="-150" y="-95" width="300" height="190" rx="18" fill="#fff" stroke="${NAVY}" stroke-width="6"/><rect x="-150" y="-95" width="300" height="60" rx="18" fill="${BLUE}"/><rect x="-150" y="-55" width="300" height="20" fill="${BLUE}"/>${T(0,-52,28,'PART-TIME JOB',{f:'#fff'})}${T(0,20,30,'Hello, I’m',{w:400,f:INK})}${T(0,62,36,'Frank')}`)+
 G('letter',1440,520,card(660,700)+`<rect x="-330" y="-350" width="660" height="110" rx="22" fill="${NAVY}"/><rect x="-330" y="-270" width="660" height="30" fill="${NAVY}"/>${T(0,-283,34,'JANUARY PAYMENT',{f:CREAM})}
  ${T(0,-150,34,'Social Security deposit',{w:400,f:INK})}<text id="amt" x="0" y="20" font-size="150" font-weight="800" text-anchor="middle" fill="${RED}">$0.00</text>
  <g id="gone" opacity="0" transform="rotate(-8)"><rect x="-230" y="90" width="460" height="130" rx="16" fill="none" stroke="${RED}" stroke-width="10"/>${T(0,180,80,'WITHHELD',{f:RED,w:800})}</g>`)+
 G('q',560,300,`<text x="-160" y="0" font-size="110" font-weight="800" fill="${RED}">?</text><text x="120" y="-40" font-size="90" font-weight="800" fill="${RED}">?</text><text x="-20" y="-110" font-size="80" font-weight="800" fill="${RED}">?</text>`)+
 `<g id="title" opacity="0"><rect x="560" y="420" width="800" height="200" rx="30" fill="${NAVY}"/><text x="960" y="548" text-anchor="middle" font-size="90" font-weight="800" fill="${GOLD}">Picture this…</text></g>`,
 up:t=>{$('hand1').setAttribute('transform',`rotate(${t*30})`);
  const ti=seg(t,A[0]-0.1,0.35),to=seg(t,A[1]-0.3,0.3);$('title').setAttribute('opacity',ti*(1-to));
  pop('age',t,A[1]);fade('age',t,A[1],0.3,A[3],0.3);pop('job',t,A[2]+0.5);fade('job',t,A[2]+0.5,0.3,A[3]+0.2,0.3);
  const bob=Math.sin(t*2.2)*4,happy=eo(seg(t,A[2]+0.6,0.4))*(1-seg(t,A[3],0.1));
  const shock=eo(seg(t,A[6],0.3));const lean=t>A[4]&&t<A[6];
  $('armL').setAttribute('transform',`translate(-100,${10+bob}) rotate(${10+35*shock})`);$('armR').setAttribute('transform',`translate(100,${10+bob}) rotate(${-10-35*shock})`);
  $('head').setAttribute('transform',`translate(0,${-140+bob*1.3-shock*12}) rotate(${lean?8:Math.sin(t*1.3)*2})`);
  if(shock>0)face('shock',shock);else if(lean)face('squint',1);else if(happy>0)face('happy',happy);else face('n',0);
  if(((t%3.1)<0.12)&&!lean&&shock==0){$('eyeL').setAttribute('ry',1.5);$('eyeR').setAttribute('ry',1.5);}
  pop('letter',t,A[3]+0.4);const am=seg(t,A[4],0.3);$('amt').setAttribute('opacity',am);
  $('amt').setAttribute('transform',`translate(0,-20) scale(${0.4+0.6*back(am)}) translate(0,20)`);
  $('gone').setAttribute('opacity',eo(seg(t,A[6],0.25)));pop('q',t,A[7]);
  if(t>A[7]){const w=Math.sin(t*6)*6;$('q').setAttribute('transform',`translate(0,${w})`);}}},
rule:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,170,T(0,0,64,'The earnings test (2027)',{fam:SERIF}))+
 G('who',960,340,`<rect x="-520" y="-50" width="1040" height="100" rx="50" fill="${NAVY}"/>${T(0,14,36,'Under full retirement age + working + collecting',{f:CREAM})}`)+
 G('lim',960,560,card(820,240)+T(0,-50,34,'2027 earnings limit',{w:400,f:INK})+`<text id="limN" x="0" y="60" font-size="120" font-weight="800" text-anchor="middle" fill="${NAVY}">$25,560</text>`+T(310,60,34,'/ year',{w:400,f:INK,a:'start'}))+
 G('ratio',960,600,`<g transform="translate(-380,0)">${[0,1].map(i=>`<g transform="translate(${i*130-65},0)"><circle r="56" fill="${GREEN}" stroke="${NAVY}" stroke-width="5"/>${T(0,18,50,'$1',{f:'#fff'})}</g>`).join('')}${T(0,120,32,'you earn over the limit')}</g>
  <path d="M-180,0 L120,0 M90,-30 L125,0 L90,30" stroke="${NAVY}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <g transform="translate(380,0)"><circle r="56" fill="${RED}" stroke="${NAVY}" stroke-width="5"/>${T(0,18,50,'$1',{f:'#fff'})}${T(0,120,32,'benefits held back',{f:RED})}</g>`),
 up:t=>{pop('h1',t,A[0]);pop('who',t,A[1]);pop('lim',t,A[2]);counter('limN',0,25560,seg(t,A[2]+0.2,1.2));
  const up=eo(seg(t,A[3],0.5));$('lim').parentNode.setAttribute('transform',`translate(960,${560-140*up})`);$('lim').setAttribute('opacity',1);
  if(t<A[2])$('lim').setAttribute('opacity',0);pop('ratio',t,A[3]+0.4);fade('who',t,A[1],0.3,A[3],0.3);$('ratio').parentNode.setAttribute('transform','translate(960,700)');}},
counts:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,170,T(0,0,62,'What counts toward the limit?',{fam:SERIF}))+
 G('c1',520,300,`<rect x="-380" y="-50" width="760" height="100" rx="20" fill="${GREEN}"/>${T(0,16,44,'✓ COUNTS',{f:'#fff'})}`)+
 G('c2',1400,300,`<rect x="-380" y="-50" width="760" height="100" rx="20" fill="${RED}"/>${T(0,16,44,'✗ DOESN’T COUNT',{f:'#fff'})}`)+
 [['Wages from a job',0],['Net self-employment earnings',1]].map(([x,i])=>G('y'+i,520,440+i*120,`<rect x="-380" y="-45" width="760" height="90" rx="16" fill="#fff" stroke="${GREEN}" stroke-width="5"/>${T(0,14,38,x)}`)).join('')+
 [['Pensions',0],['Interest, dividends, capital gains',1],['IRA / 401(k) withdrawals',2]].map(([x,i])=>G('n'+i,1400,440+i*120,`<rect x="-380" y="-45" width="760" height="90" rx="16" fill="#fff" stroke="${RED}" stroke-width="5"/>${T(0,14,38,x)}`)).join('')+
 G('ira',1400,800,`<rect x="-380" y="-40" width="760" height="80" rx="40" fill="${NAVY}"/>${T(0,14,32,'Big IRA? Withdraw freely — no effect',{f:GOLD})}`),
 up:t=>{pop('h1',t,A[0]);pop('c1',t,A[1]);slide('y0',t,A[2]+0.3,-60,0);slide('y1',t,A[2]+1.4,-60,0);
  pop('c2',t,A[3]-0.2);slide('n0',t,A[3],60,0);slide('n1',t,A[4],60,0);slide('n2',t,A[5],60,0);pop('ira',t,A[6]);}},
example:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,160,T(0,0,62,'Example: age 63, still working',{fam:SERIF}))+
 G('ben',420,330,`<rect x="-300" y="-60" width="600" height="120" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="5"/>${T(0,-14,28,'Social Security benefit',{w:400,f:INK})}${T(0,38,48,'$1,400 / month')}`)+
 `<line x1="300" y1="800" x2="1640" y2="800" stroke="${NAVY}" stroke-width="6"/>`+
 G('bar',1000,800,`<rect id="bw" x="-560" y="-120" width="0" height="120" rx="10" fill="${BLUE}"/><rect id="bo" x="0" y="-120" width="0" height="120" rx="10" fill="${RED}"/>
  <line id="lm" x1="0" y1="-170" x2="0" y2="30" stroke="${NAVY}" stroke-width="6" stroke-dasharray="14 10" opacity="0"/><text id="lmT" x="0" y="-185" font-size="30" font-weight="700" text-anchor="middle" fill="${NAVY}" opacity="0">Limit $25,560</text>
  <text id="jobT" x="-560" y="-140" font-size="34" font-weight="700" fill="${NAVY}" opacity="0">Job pays $35,560 / year</text>
  <text id="ovT" x="0" y="70" font-size="34" font-weight="700" fill="${RED}" opacity="0">$10,000 over</text>`)+
 G('calc',1250,400,`<rect x="-430" y="-90" width="860" height="180" rx="24" fill="${NAVY}"/>${T(0,-20,44,'$10,000 ÷ 2',{f:CREAM})}${T(0,55,60,'= $5,000 held back',{f:GOLD,w:800})}`),
 up:t=>{pop('h1',t,A[0]);pop('ben',t,A[1]);const S=560/25560;
  const w=eo(seg(t,A[2],1.2))*35560*S;fade('bar',t,A[2]-0.1,0.2);$('jobT').setAttribute('opacity',seg(t,A[2],0.3));
  $('bw').setAttribute('width',Math.min(w,560));$('lm').setAttribute('opacity',seg(t,A[2]+1.0,0.3));$('lmT').setAttribute('opacity',seg(t,A[2]+1.0,0.3));
  const o=eo(seg(t,A[3],0.8))*10000*S;$('bo').setAttribute('width',o);$('ovT').setAttribute('x',o/2);$('ovT').setAttribute('opacity',seg(t,A[3]+0.4,0.3));
  pop('calc',t,A[4]);}},
how:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,160,T(0,0,62,'How it’s held back: whole checks',{fam:SERIF}))+
 ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'].map((m,i)=>G('m'+i,300+(i%6)*264,400+Math.floor(i/6)*250,
 `<rect x="-115" y="-100" width="230" height="200" rx="18" fill="#fff" stroke="${NAVY}" stroke-width="5"/><rect x="-115" y="-100" width="230" height="56" rx="18" fill="${NAVY}"/><rect x="-115" y="-60" width="230" height="16" fill="${NAVY}"/>${T(0,-60,30,m,{f:CREAM})}${T(0,30,40,'$1,400',{f:GREEN})}
  <g id="x${i}" opacity="0"><rect x="-115" y="-100" width="230" height="200" rx="18" fill="${RED}" opacity=".18"/><path d="M-60,-20 L60,80 M60,-20 L-60,80" stroke="${RED}" stroke-width="16" stroke-linecap="round"/></g>
  <g id="ok${i}" opacity="0"><circle cx="80" cy="70" r="26" fill="${GREEN}"/><path d="M68,70 L78,80 L94,60" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>`)).join('')+
 G('sum',960,890,`<rect x="-560" y="-50" width="1120" height="100" rx="50" fill="${NAVY}"/>${T(0,16,38,'4 × $1,400 = $5,600  →  extra $600 paid back later',{f:GOLD})}`),
 up:t=>{pop('h1',t,A[0]);for(let i=0;i<12;i++){pop('m'+i,t,A[1]+i*0.08,0.35);
   $('x'+i).setAttribute('opacity',i<4?eo(seg(t,A[3]+i*0.35,0.3)):0);$('ok'+i).setAttribute('opacity',i>=4?eo(seg(t,A[6]+(i-4)*0.12,0.3)):0);}
  pop('sum',t,A[4]+0.3);}},
recalc:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,160,T(0,0,62,'At full retirement age: recalculated',{fam:SERIF}))+
 `<g id="axis" opacity="0"><line x1="260" y1="760" x2="1680" y2="760" stroke="${NAVY}" stroke-width="6"/>${[63,64,65,66,67,68,69,70].map((a,i)=>`<line x1="${300+i*190}" y1="750" x2="${300+i*190}" y2="770" stroke="${NAVY}" stroke-width="4"/>${T(300+i*190,810,30,a,{w:400,f:INK})}`).join('')}${T(1650,860,28,'age',{a:'end',w:400,f:INK})}</g>
 <path id="line1" d="M300,520 L1060,520" stroke="${BLUE}" stroke-width="14" fill="none" stroke-linecap="round"/>
 <path id="line2" d="M1060,520 L1060,450 L1680,450" stroke="${GREEN}" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="0 2000"/>`+
 G('l1',560,480,T(0,0,32,'Your monthly check',{f:BLUE}))+G('cred',720,620,`<rect x="-360" y="-46" width="720" height="92" rx="46" fill="${GOLD}"/>${T(0,14,34,'4 withheld months credited back')}`)+
 G('up',1060,380,`<rect x="-120" y="-40" width="240" height="80" rx="40" fill="${GREEN}"/>${T(0,14,36,'Higher',{f:'#fff'})}`)+
 G('life',1440,380,`<rect x="-230" y="-40" width="460" height="80" rx="40" fill="${NAVY}"/>${T(0,14,32,'for the rest of your life',{f:GOLD})}`)+
 G('slow',960,940,T(0,0,40,'You get it back — slowly, over time',{f:NAVY})),
 up:t=>{pop('h1',t,A[0]);fade('axis',t,A[0]+0.3,0.5);const l1=eo(seg(t,A[0]+0.5,1.2));
  $('line1').setAttribute('stroke-dasharray',`${760*l1} 2000`);fade('l1',t,A[0]+0.8,0.4);pop('cred',t,A[1]);
  $('line2').setAttribute('stroke-dasharray',`${700*eo(seg(t,A[2],1.4))} 2000`);pop('up',t,A[2]+0.3);pop('life',t,A[2]+1.3);
  pop('slow',t,A[4]);}},
firstyear:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,160,T(0,0,62,'First-year rule: the monthly test',{fam:SERIF}))+
 `<line x1="240" y1="780" x2="1680" y2="780" stroke="${NAVY}" stroke-width="6"/>`+
 ['J','F','M','A','M','J','J','A','S','O','N','D'].map((m,i)=>{const h=i<6?360:90;return G('b'+i,300+i*120,780,`<rect x="-40" y="${-h}" width="80" height="${h}" rx="8" fill="${i<6?'#B9C4CF':GREEN}"/>${T(0,40,30,m,{w:400,f:INK})}`+(i>=6?`<g id="ck${i}" opacity="0"><circle cx="0" cy="${-h-170}" r="28" fill="${GREEN}"/><path d="M-12,${-h-170} L-2,${-h-160} L14,${-h-182}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>`:''))}).join('')+
 G('line',960,0,`<line x1="-720" y1="660" x2="720" y2="660" stroke="${RED}" stroke-width="6" stroke-dasharray="16 10"/>${T(720,640,30,'$2,130 a month',{a:'end',f:RED})}`)+
 G('ret',960,0,`<line x1="0" y1="330" x2="0" y2="790" stroke="${NAVY}" stroke-width="5"/><rect x="-110" y="290" width="220" height="60" rx="30" fill="${NAVY}"/>${T(0,331,28,'Retire',{f:GOLD})}${T(-360,400,30,'big paychecks',{w:400,f:INK})}`)+
 G('full',1320,280,`<rect x="-300" y="-46" width="600" height="92" rx="46" fill="${GREEN}"/>${T(0,14,34,'Full check for these months',{f:'#fff'})}`),
 up:t=>{pop('h1',t,A[0]);for(let i=0;i<12;i++)pop('b'+i,t,A[1]+i*0.1,0.35);fade('ret',t,A[1]+1.4,0.4);
  fade('line',t,A[2],0.4);for(let i=6;i<12;i++)$('ck'+i).setAttribute('opacity',eo(seg(t,A[2]+2+(i-6)*0.3,0.3)));pop('full',t,A[3]);}},
steps:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,160,T(0,0,62,'Working on Social Security: 4 steps',{fam:SERIF}))+
 [['Estimate earnings','for the year — honestly'],['Tell Social Security','if you’ll go over the limit'],['Consider waiting','to claim'],['Remember:','it’s a delay, not a penalty']].map((x,i)=>
 G('s'+i,330+i*420,560,card(370,440)+`<rect x="-185" y="-220" width="370" height="90" rx="22" fill="${GOLD}"/><rect x="-185" y="-160" width="370" height="30" fill="${GOLD}"/>${T(0,-162,40,'STEP '+(i+1))}<g transform="translate(0,-30)">${[icDoc,icChart,icWallet,`<circle r="60" fill="${GREEN}"/><path d="M-26,0 L-6,20 L28,-18" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`][i]}</g>${T(0,110,28,x[0])}${T(0,155,24,x[1],{w:400,f:INK})}`)).join(''),
 up:t=>{pop('h1',t,A[0]);[1,3,5,8].forEach((k,i)=>pop('s'+i,t,A[k]));}},
recap:{svg:()=>`<rect width="1920" height="1080" fill="${CREAM}"/>`+G('h1',960,160,T(0,0,64,'The summary',{fam:SERIF}))+
 ['2027 limit: <tspan fill="'+NAVY+'">$25,560</tspan> (under full retirement age)','Over it: <tspan fill="'+RED+'">$1 held back</tspan> for every $2','Only wages &amp; self-employment count','FRA year: limit jumps to $67,920 ($1 per $3)','Not lost: benefit <tspan fill="'+GREEN+'">recalculated up</tspan> at FRA'].map((x,i)=>
 G('r'+i,960,300+i*125,`<rect x="-720" y="-50" width="1440" height="100" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="4"/><circle cx="-650" cy="0" r="36" fill="${NAVY}"/>${T(-650,15,40,i+1,{f:GOLD})}${T(-590,15,40,x,{a:'start'})}`)).join(''),
 up:t=>{pop('h1',t,A[0]);[0,1,2,3,4].forEach(i=>slide('r'+i,t,A[i+1],-80,0));}}
};
