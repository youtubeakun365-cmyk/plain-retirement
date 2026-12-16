const BGV=`<rect width="1080" height="1920" fill="${CREAM}"/>`;
const MINT='#E3F3EA';
const FLOOR=(y)=>`<rect y="${y}" width="1080" height="${1920-y}" fill="#E8E1D3"/>`;
const HDR=(txt,col=NAVY,fg=GOLD)=>G('hdr',540,290,pill(Math.min(1000,txt.length*38+140),txt,col,fg,52,124));
const show=id=>{const e=$(id);if(e){e.setAttribute('opacity',1);e.setAttribute('transform','')}};
const gstamp=(txt,w=460,s=84)=>`<g transform="rotate(-8)"><rect x="${-w/2}" y="-68" width="${w}" height="136" rx="16" fill="${CREAM}" fill-opacity=".9" stroke="${GREEN}" stroke-width="10"/>${T(0,s*0.36,s,txt,{f:GREEN,w:800})}</g>`;
const big0=`<text x="540" y="700" font-size="400" font-weight="900" text-anchor="middle" fill="${GREEN}">$0</text><text x="540" y="850" font-size="130" font-weight="900" text-anchor="middle" fill="${NAVY}">PART A</text>`;
const row=(txt)=>`<rect x="-440" y="-62" width="880" height="124" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="5"/><circle cx="-360" cy="0" r="40" fill="${GREEN}"/><path d="M-380,2 L-366,16 L-338,-14" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(-300,16,46,txt,{a:'start'})}`;
const SCN={
hook:{svg:()=>`<rect width="1080" height="1920" fill="${MINT}"/>`+FLOOR(1150)+`<g id="h0">${big0}</g>`+
 G('nw',540,970,pill(900,'even if you never worked',NAVY,'#fff',48,106))+
 G('st',320,1190,gstamp('FREE',400,96))+`<g transform="translate(830,1185) scale(0.75)">${charW}</g>`,
 up:t=>{['nw','st'].forEach(show);charAnim(t,t<A[1]?'shock':'happy',1);const s=1+0.025*Math.sin(t*5);$('h0').setAttribute('transform',`translate(540,640) scale(${s}) translate(-540,-640)`);}},
rule:{svg:()=>BGV+HDR('THE RULE')+
 G('who',540,470,pill(820,'You OR your spouse',NAVY,'#fff',48,108))+
 Array.from({length:10},(_,i)=>`<g id="y${i}" opacity="0"><rect x="${95+i*90}" y="600" width="80" height="120" rx="12" fill="${GOLD}" stroke="${NAVY}" stroke-width="4"/>${T(135+i*90,675,34,i+1)}</g>`).join('')+
 `<g id="yl" opacity="0">${T(540,800,42,'≈10 years of work (40 quarters)',{f:INK})}${T(540,860,38,'+ paid Medicare taxes',{f:INK,w:400})}</g>`+
 G('res',540,1060,pill(640,'= $0 Part A',GREEN,'#fff',60,124)),
 up:t=>{show('hdr');show('who');for(let i=0;i<10;i++)fade('y'+i,t,0.4+i*0.22,0.2);fade('yl',t,2.4);pop('res',t,A[0]+4.3);}},
spouse:{svg:()=>BGV+HDR('SPOUSE’S RECORD',GREEN,'#fff')+
 G('r0',540,520,row('You’re 65+'))+G('r1',540,680,row('Married 1+ year'))+G('r2',540,840,row('Spouse is 62+'))+
 `<g transform="translate(540,1100) scale(0.6)">${charW}</g>`,
 up:t=>{show('hdr');show('r0');pop('r1',t,A[0]+2.6);pop('r2',t,A[0]+4.6);charAnim(t,'happy',eo(seg(t,A[0]+4.8,0.5)));}},
other:{svg:()=>BGV+HDR('DIVORCED OR WIDOWED?')+
 G('d',290,620,card(440,330)+T(0,-80,48,'Divorced')+T(0,10,40,'10+ years',{f:INK})+T(0,60,40,'married',{f:INK,w:400}))+
 G('w',790,620,card(440,330)+T(0,-80,48,'Widowed')+T(0,10,40,'9+ months',{f:INK})+T(0,60,40,'married',{f:INK,w:400}))+
 G('nr',540,920,pill(820,'Not remarried → may qualify',GOLD,NAVY,44,108))+
 `<g id="ex" opacity="0">${T(540,1040,32,'Some exceptions apply. Check with Social Security.',{w:400,f:INK})}</g>`,
 up:t=>{show('hdr');show('d');pop('w',t,A[0]+1.6);pop('nr',t,A[1]);fade('ex',t,A[1]+0.8);}},
cta:{svg:()=>BGV+G('lg',540,500,`<image href="file:///home/user/channel-pensiun/logo/plain-retirement.svg" x="-140" y="-140" width="280" height="280"/>`)+
 G('nm',540,730,T(0,0,68,'Plain Retirement',{fam:SERIF}))+
 G('fl',540,900,pill(960,'1 Medicare rule every week',GOLD,NAVY,44,112))+
 `<g id="rem" opacity="0"><rect width="1080" height="1920" fill="${MINT}"/>${big0}</g>`,
 up:t=>{show('lg');show('nm');pop('fl',t,A[0]+0.4);fade('rem',t,A[1]+0.2,0.35);}}
};
