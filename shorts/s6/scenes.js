const BGV=`<rect width="1080" height="1920" fill="${CREAM}"/>`;
const FLOOR=(y)=>`<rect y="${y}" width="1080" height="${1920-y}" fill="#E8E1D3"/>`;
const HDR=(txt,col=NAVY,fg=GOLD)=>G('hdr',540,290,pill(Math.min(1000,txt.length*38+140),txt,col,fg,56,124));
const show=id=>{const e=$(id);if(e){e.setAttribute('opacity',1);e.setAttribute('transform','')}};
const big6=`<text x="540" y="700" font-size="420" font-weight="900" text-anchor="middle" fill="${RED}">6</text><text x="540" y="850" font-size="130" font-weight="900" text-anchor="middle" fill="${NAVY}">MONTHS</text>`;
const row=(txt)=>`<rect x="-440" y="-62" width="880" height="124" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="5"/><circle cx="-360" cy="0" r="40" fill="${GREEN}"/><path d="M-380,2 L-366,16 L-338,-14" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(-300,16,46,txt,{a:'start'})}`;
const SCN={
hook:{svg:()=>`<rect width="1080" height="1920" fill="#FBE9E4"/>`+FLOOR(1150)+`<g id="h6">${big6}</g>`+
 G('no',540,970,pill(880,'then insurers can say NO',NAVY,'#fff',46,104))+
 G('st',320,1190,stamp('DENIED',460,88))+`<g transform="translate(830,1185) scale(0.75)">${charSit}</g>`,
 up:t=>{['no','st'].forEach(show);charAnim(t,'shock',1);const s=1+0.025*Math.sin(t*5);$('h6').setAttribute('transform',`translate(540,640) scale(${s}) translate(-540,-640)`);}},
window:{svg:()=>BGV+HDR('WHEN IT STARTS')+
 G('pb',540,480,pill(900,'Part B begins + you’re 65+',NAVY,'#fff',44,104))+
 Array.from({length:6},(_,i)=>`<g id="c${i}" opacity="0"><rect x="${95+i*150}" y="620" width="140" height="150" rx="16" fill="${GOLD}" stroke="${NAVY}" stroke-width="5"/>${T(165+i*150,712,48,'M'+(i+1))}</g>`).join('')+
 `<g id="lab" opacity="0">${T(540,850,44,'Your 6-month Medigap window',{f:INK})}</g>`+
 G('nb',540,1050,pill(760,'✗  Not your birthday',RED,'#fff',48,110)),
 up:t=>{show('hdr');show('pb');for(let i=0;i<6;i++)fade('c'+i,t,0.6+i*0.35,0.25);fade('lab',t,2.8);pop('nb',t,A[1]);}},
during:{svg:()=>BGV+HDR('FOR THOSE 6 MONTHS',GREEN,'#fff')+
 G('r0',540,560,row("Can’t deny you"))+G('r1',540,720,row("Can’t charge you more"))+
 `<g id="why" opacity="0">${T(540,880,44,'because of your health',{f:INK,w:400})}</g>`+
 `<g transform="translate(540,1070) scale(0.6)">${charSit}</g>`,
 up:t=>{show('hdr');show('r0');pop('r1',t,1.2);fade('why',t,2.6);charAnim(t,'happy',eo(seg(t,0.4,0.5)));}},
after:{svg:()=>BGV+HDR('AFTER 6 MONTHS',RED,'#fff')+
 G('form',540,640,`<g transform="scale(1.5)"><rect x="-150" y="-140" width="300" height="280" rx="14" fill="#fff" stroke="${NAVY}" stroke-width="5"/>${T(0,-95,28,'Health questions')}${[0,1,2].map(i=>`<rect x="-120" y="${-60+i*60}" width="30" height="30" rx="5" fill="none" stroke="${NAVY}" stroke-width="4"/><rect x="-70" y="${-50+i*60}" width="170" height="12" rx="6" fill="#ccc"/>`).join('')}</g>`)+
 G('st',540,700,stamp('DENIED',520,96))+
 `<g id="ms" opacity="0">${T(540,1000,46,'In most states',{f:INK})}${T(540,1055,30,'Some states and situations give extra protection',{w:400,f:INK})}</g>`,
 up:t=>{show('hdr');show('form');pop('st',t,A[0]+2.6);fade('ms',t,A[0]+0.8);}},
cta:{svg:()=>BGV+G('lg',540,500,`<image href="file:///home/user/channel-pensiun/logo/plain-retirement.svg" x="-140" y="-140" width="280" height="280"/>`)+
 G('nm',540,730,T(0,0,68,'Plain Retirement',{fam:SERIF}))+
 G('fl',540,900,pill(960,'1 Medicare deadline every week',GOLD,NAVY,42,112))+
 `<g id="rem" opacity="0"><rect width="1080" height="1920" fill="#FBE9E4"/>${big6}</g>`,
 up:t=>{show('lg');show('nm');pop('fl',t,A[0]+0.4);fade('rem',t,A[1]+0.2,0.35);}}
};
