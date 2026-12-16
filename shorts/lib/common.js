// ---- shared Shorts helpers (S8+) ----
const fit=(txt,w,s)=>Math.min(s,Math.floor(w/(String(txt).replace(/<[^>]*>/g,'').length*0.64)));
const fpill=(w,txt,bg,fg,s,h)=>pill(w,txt,bg,fg,fit(txt,w-70,s),h);
const at=(x,y,inner,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;
const ICON={check:`<path d="M-20,2 L-6,16 L22,-14" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 x:`<path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,
 usd:`<text x="0" y="17" font-size="48" font-weight="900" text-anchor="middle" fill="#fff">$</text>`};
const rowI=(txt,icon='check',col=GREEN,s=46)=>`<rect x="-440" y="-62" width="880" height="124" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="5"/><circle cx="-360" cy="0" r="40" fill="${col}"/><g transform="translate(-360,0)">${ICON[icon]}</g>${T(-300,fit(txt,720,s)*0.36,fit(txt,720,s),txt,{a:'start'})}`;
const xrow=(txt,s)=>rowI(txt,'x',RED,s);
const arrowR=(x,y,len=120,col=NAVY)=>`<path d="M${x},${y} h${len-30}" stroke="${col}" stroke-width="14" stroke-linecap="round"/><path d="M${x+len},${y} l-40,-30 v60z" fill="${col}"/>`;
const bubble=(w,h,lines,s=46)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="40" fill="#fff" stroke="${NAVY}" stroke-width="6"/><path d="M-40,${h/2-3} l30,50 l20,-50z" fill="#fff" stroke="${NAVY}" stroke-width="6" stroke-linejoin="round"/><rect x="-44" y="${h/2-8}" width="58" height="12" fill="#fff"/>`+ML(lines,0,-((lines.length-1)*s*1.25)/2+s*0.36,s,s*1.25);
const note=(id,y,txt,s=32)=>`<g id="${id}" opacity="0">${T(540,y,s,txt,{w:400,f:INK})}</g>`;
// Hook: o={bg,big,extra,cx,cy,cs,s0,s1}. Everything visible at t=0.
const hookArt=o=>o.bg+`<g id="h0">${o.big}</g>`+o.extra+at(o.cx,o.cy,charW,o.cs||0.75);
const HOOK=o=>({svg:()=>hookArt(o),up:t=>{charAnim(t,(A.length>1&&t>=A[1])?(o.s1||o.s0):o.s0,1);const s=1+0.025*Math.sin(t*5);$('h0').setAttribute('transform',`translate(540,640) scale(${s}) translate(-540,-640)`);}});
// CTA: ends by fading back to the hook visual (loop)
const CTA=(o,lab)=>({svg:()=>BGV+G('lg',540,500,`<image href="file:///home/user/channel-pensiun/logo/plain-retirement.svg" x="-140" y="-140" width="280" height="280"/>`)+
 G('nm',540,730,T(0,0,68,'Plain Retirement',{fam:SERIF}))+G('fl',540,900,pill(980,lab,GOLD,NAVY,40,112))+`<g id="rem" opacity="0">${hookArt(o)}</g>`,
 up:t=>{show('lg');show('nm');pop('fl',t,A[0]+0.4);const v=fade('rem',t,A[1]+0.2,0.35);if(v>0)charAnim(t,o.s0,1);}});
const bigTxt=(a,b,ca=GREEN,cb=NAVY,sa=400,sb=130)=>`<text x="540" y="700" font-size="${sa}" font-weight="900" text-anchor="middle" fill="${ca}">${a}</text>`+(b?`<text x="540" y="850" font-size="${sb}" font-weight="900" text-anchor="middle" fill="${cb}">${b}</text>`:'');
const hpill=(txt,bg=NAVY,fg='#fff',w=940)=>at(540,970,fpill(w,txt,bg,fg,48,106));
const hstamp=(txt,red=true,w=440,s=90)=>at(330,1190,red?stamp(txt,w,fit(txt,w-60,s)):gstamp(txt,w,fit(txt,w-60,s)));
const MINTBG=`<rect width="1080" height="1920" fill="${MINT}"/>`+FLOOR(1150);
const ROSE='#F7E3E0';const ROSEBG=`<rect width="1080" height="1920" fill="${ROSE}"/>`+FLOOR(1150);
const SKY='#E1ECF5';const SKYBG=`<rect width="1080" height="1920" fill="${SKY}"/>`+FLOOR(1150);
const CTA_MED='Medicare & Social Security rules';
