const BGV=`<rect width="1080" height="1920" fill="${CREAM}"/>`;
const FLOOR=(y)=>`<rect y="${y}" width="1080" height="${1920-y}" fill="#E8E1D3"/>`;
const HDR=(txt,col=NAVY,fg=GOLD)=>G('hdr',540,290,pill(Math.min(1000,txt.length*38+140),txt,col,fg,56,124));
const show=id=>{const e=$(id);if(e){e.setAttribute('opacity',1);e.setAttribute('transform','')}};
const big63=(sub=true)=>`<text x="540" y="700" font-size="400" font-weight="900" text-anchor="middle" fill="${RED}" letter-spacing="-10">63</text><text x="540" y="840" font-size="130" font-weight="900" text-anchor="middle" fill="${NAVY}">DAYS</text>`;
const SCN={
hook:{svg:()=>`<rect width="1080" height="1920" fill="#FBE9E4"/>`+FLOOR(1150)+
 `<g id="h63">${big63()}</g>`+
 G('pen',330,1000,pill(560,'= Medicare penalty',NAVY,'#fff',42,100))+
 G('st',330,1185,stamp('FOR LIFE',480,88))+
 `<g transform="translate(830,1060) scale(0.85)">${charW}</g>`,
 up:t=>{['pen','st'].forEach(show);charAnim(t,'shock',1);const s=1+0.025*Math.sin(t*5);$('h63').setAttribute('transform',`translate(540,640) scale(${s}) translate(-540,-640)`);}},
rule:{svg:()=>BGV+HDR('THE RULE')+
 G('win',540,470,pill(820,'First sign-up window ends',NAVY,'#fff',40,100))+
 G('ar',540,590,`<path d="M0,-40 L0,30 M-30,5 L0,40 L30,5" stroke="${NAVY}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)+
 G('np',540,720,box(820,130,'#fff',RED,'')+`<g transform="translate(-300,0) scale(0.7)">${icPill}</g><line x1="-350" y1="-45" x2="-250" y2="45" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`+T(60,16,46,'No drug coverage',{f:RED}))+
 `<g id="barg" opacity="0"><rect x="90" y="840" width="900" height="80" rx="40" fill="#fff" stroke="${NAVY}" stroke-width="5"/><rect id="bar" x="95" y="845" width="0" height="70" rx="35" fill="${RED}"/>${T(540,1010,72,'',{f:NAVY}).replace('<text','<text id="dn"')}</g>`+
 G('st',540,1130,stamp('PENALTY',500,90)),
 up:t=>{show('hdr');show('win');pop('ar',t,A[0]+0.6);pop('np',t,A[0]+2.2);fade('barg',t,A[0]+2.8,0.3);
  const p=eo(seg(t,A[0]+3,3));$('bar').setAttribute('width',890*p);$('dn').textContent='Day '+Math.round(63*p);pop('st',t,A[0]+6.2);}},
cost:{svg:()=>BGV+HDR('+1% PER MONTH',RED,'#fff')+
 Array.from({length:24},(_,i)=>`<rect id="m${i}" x="${150+(i%6)*130}" y="${470+Math.floor(i/6)*92}" width="118" height="80" rx="12" fill="${RED}" opacity="0.12"/>`).join('')+
 `<text id="pc" x="540" y="1010" font-size="150" font-weight="900" text-anchor="middle" fill="${RED}">+1%</text>`+
 `<g id="exp" opacity="0">${T(540,1080,30,'1% of the national base premium × months without coverage',{w:600,f:INK})}</g>`+
 G('ev',540,1240,pill(940,'Every month, while you have Part D',NAVY,GOLD,38,100)),
 up:t=>{show('hdr');const n=t<A[1]?(t>=A[0]+0.3?1:0):Math.max(1,Math.round(24*eo(seg(t,A[1]+0.2,1.8))));
  for(let i=0;i<24;i++)$('m'+i).setAttribute('opacity',i<n?1:0.12);$('pc').textContent='+'+Math.max(n,1)+'%';fade('exp',t,A[0]+0.6);pop('ev',t,A[2]);}},
fix:{svg:()=>BGV+FLOOR(1060)+HDR('THE FIX',GREEN,'#fff')+`<g transform="translate(290,840)">${charW}</g>`+
 G('doc',790,690,doc('Yearly notice','from your plan'))+
 G('ok',790,640,`<g transform="rotate(-10)"><rect x="-200" y="-55" width="400" height="110" rx="14" fill="${CREAM}" fill-opacity=".9" stroke="${GREEN}" stroke-width="9"/>${T(0,22,56,'CREDITABLE ✓',{f:GREEN,w:800})}</g>`)+
 G('q',540,1170,pill(960,'Drug plan from a job or union?',NAVY,GOLD,42,110)),
 up:t=>{show('hdr');show('q');charAnim(t,t>A[1]+1?'happy':'neutral',eo(seg(t,A[1]+1,0.5)));pop('doc',t,A[1]);pop('ok',t,A[1]+1.2);}},
cta:{svg:()=>BGV+G('lg',540,500,`<image href="file:///home/user/channel-pensiun/logo/plain-retirement.svg" x="-140" y="-140" width="280" height="280"/>`)+
 G('nm',540,730,T(0,0,68,'Plain Retirement',{fam:SERIF}))+
 G('fl',540,900,pill(960,'1 Medicare deadline every week',GOLD,NAVY,42,112))+
 `<g id="rem" opacity="0"><rect width="1080" height="1920" fill="#FBE9E4"/>${big63()}</g>`,
 up:t=>{show('lg');show('nm');pop('fl',t,A[0]+0.4);fade('rem',t,A[1]+0.2,0.35);}}
};
