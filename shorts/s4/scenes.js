const BGV=`<rect width="1080" height="1920" fill="${CREAM}"/>`;
const FLOOR=(y)=>`<rect y="${y}" width="1080" height="${1920-y}" fill="#E8E1D3"/>`;
const HDR=(txt,col=NAVY,fg=GOLD)=>G('hdr',540,290,pill(Math.min(1000,txt.length*38+140),txt,col,fg,56,124));
const cells=(pre,n,y,col)=>Array.from({length:n},(_,i)=>`<rect id="${pre}${i}" x="${90+i*50}" y="${y}" width="46" height="90" rx="8" fill="${col}" stroke="${NAVY}" stroke-width="3" opacity="0"/>`).join('');
const SCN={
hook:{svg:()=>BGV+FLOOR(1120)+HDR('OVER 65 + COBRA?')+
 `<g transform="translate(540,880) scale(1.25)">${charSit}</g>`+
 G('card',850,520,card(300,190)+`<rect x="-150" y="-95" width="300" height="70" rx="22" fill="${BLUE}"/><rect x="-150" y="-45" width="300" height="20" fill="${BLUE}"/>${T(0,-48,36,'COBRA',{f:'#fff'})}${T(0,40,30,'Health plan',{w:400,f:INK})}`)+
 G('st',540,1180,stamp('FOR LIFE',540,96)),
 up:t=>{pop('hdr',t,A[0]);pop('card',t,A[0]+0.8);const s=t>A[1];charAnim(t,s?'shock':'neutral',eo(seg(t,A[1],0.4)));pop('st',t,A[1]+0.9);}},
rule:{svg:()=>BGV+HDR('THE TRAP',RED,'#fff')+
 G('c1',540,610,card(920,300)+T(0,-70,48,'Plan from a job')+T(0,-15,36,'you still have',{w:400,f:INK})+`<g transform="translate(0,80)">${pill(400,'✓ COUNTS',GREEN,'#fff',42,86)}</g>`)+
 G('c2',540,960,card(920,300)+T(0,-70,48,'COBRA')+T(0,-15,36,'same plan, but the job is gone',{w:400,f:INK})+`<g transform="translate(0,80)">${pill(520,'✗ DOESN’T COUNT',RED,'#fff',42,86)}</g>`)+
 G('pen',540,1250,pill(960,'No shield from the Part B penalty',NAVY,GOLD,40,100)),
 up:t=>{pop('hdr',t,A[0]);pop('c1',t,A[1]);pop('c2',t,A[1]+1.8);pop('pen',t,A[2]);}},
clock:{svg:()=>BGV+HDR('8-MONTH WINDOW')+
 `<g id="l1" opacity="0">${T(90,560,40,'Job ends ▼',{a:'start'})}</g>`+cells('w',8,600,GOLD)+
 `<g id="l2" opacity="0">${T(490,740,36,'8 months: sign up here',{a:'start',w:700,f:INK})}</g>`+
 `<g id="l3" opacity="0">${T(90,880,40,'COBRA keeps going…',{a:'start'})}</g>`+cells('c',18,920,BLUE)+
 G('cend',760,1090,pill(400,'COBRA ends',NAVY,'#fff',38,84))+G('late',540,1240,stamp('TOO LATE',520,84)),
 up:t=>{pop('hdr',t,A[0]);fade('l1',t,A[0]+0.2);for(let i=0;i<8;i++)fade('w'+i,t,A[0]+0.6+i*0.18,0.2);fade('l2',t,A[0]+2.2);
  fade('l3',t,A[1]);for(let i=0;i<18;i++)fade('c'+i,t,A[1]+0.3+i*0.07,0.15);pop('cend',t,A[1]+1.7);pop('late',t,A[1]+2.3);}},
cost:{svg:()=>BGV+HDR('MISSED IT?',RED,'#fff')+
 `<g id="g1">`+G('cal',540,640,`<g transform="scale(1.5)">${cal2('SIGN UP',T(0,25,44,'Jan 1 –')+T(0,80,44,'Mar 31'))}</g>`)+
 G('cov',540,940,pill(820,'Coverage starts the month after',NAVY,'#fff',38,90))+`</g>`+
 [120,240,360].map((h,i)=>G("b"+i,300+i*240,1060-h/2,`<rect x="-85" y="${-h/2}" width="170" height="${h}" rx="10" fill="${RED}"/>${T(0,-h/2-26,52,'+'+(i+1)*10+'%',{f:RED,w:800})}${T(0,h/2+50,34,(i+1)+(i?' yrs':' yr')+' late',{w:400,f:INK})}`)).join('')+
 G('pb',540,560,T(0,0,44,'Part B premium, every month')) + G('st',540,560,stamp('FOR LIFE',520,90)),
 up:t=>{pop('hdr',t,A[0]);pop('cal',t,A[0]+0.4);pop('cov',t,A[0]+3.4);fade('g1',t,0,0.01,A[1],0.3);
  fade('pb',t,A[1]+0.2,0.4,A[2]-0.1,0.2);[0,1,2].forEach(i=>pop('b'+i,t,A[1]+0.9+i*0.9));pop('st',t,A[2]);}},
fix:{svg:()=>BGV+FLOOR(1060)+HDR('THE FIX',GREEN,'#fff')+`<g transform="translate(290,840)">${charSit}</g>`+
 G('chk',790,720,`<circle r="130" fill="${GREEN}"/><path d="M-62,4 L-16,50 L66,-44" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>`)+
 G('p',540,1160,pill(980,'Sign up for Part B on time',NAVY,GOLD,48,116))+G('e',540,1290,T(0,0,42,'even if you keep COBRA',{f:INK})),
 up:t=>{pop('hdr',t,A[0]);charAnim(t,t>A[1]?'happy':'neutral',eo(seg(t,A[1],0.5)));pop('chk',t,A[0]+0.5);pop('p',t,A[1]);pop('e',t,A[1]+1.3);}},
cta:{svg:()=>BGV+G('lg',540,560,`<image href="file:///home/user/channel-pensiun/logo/plain-retirement.svg" x="-160" y="-160" width="320" height="320"/>`)+
 G('nm',540,830,T(0,0,72,'Plain Retirement',{fam:SERIF}))+
 G('arr',540,1030,pill(900,'Full COBRA guide: linked below',GOLD,NAVY,42,112))+
 `<g transform="translate(540,1200)"><g id="dn" opacity="0"><g transform="rotate(180)">${up(NAVY,1.5)}</g></g></g>`,
 up:t=>{pop('lg',t,A[0]-0.2);pop('nm',t,A[0]+0.2);pop('arr',t,A[0]+0.6);const e=$('dn');e.setAttribute('opacity',cl((t-A[0]-1)*3));e.setAttribute('transform',`translate(0,${Math.sin(t*6)*14})`);}}
};
