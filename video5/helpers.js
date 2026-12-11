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
