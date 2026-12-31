import React from 'react';
import {interpolate, Easing} from 'remotion';
import {theme as T} from './theme';

export const ease = (t: number, duration = .6) => interpolate(t, [0, duration], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.out(Easing.cubic)});
export const word = (x:number,y:number,value:string,size=44,color=T.ink,anchor:'start'|'middle'|'end'='middle') =>
  <text x={x} y={y} textAnchor={anchor} fill={color} fontSize={size} fontWeight={700} fontFamily={T.font}>{value}</text>;
export const title = (value:string, color=T.ink) => word(100,132,value,64,color,'start');
export const Reveal: React.FC<{t:number;delay?:number;children:React.ReactNode}> = ({t,delay=0,children}) => {
  const p=ease(t-delay);
  return <g opacity={p} transform={`translate(0 ${24*(1-p)})`}>{children}</g>;
};
export const Star: React.FC<{x:number;y:number;size?:number;color?:string}> = ({x,y,size=60,color=T.gold}) => {
  const points=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5;const r=i%2?size*.45:size;return `${Math.cos(a)*r},${Math.sin(a)*r}`;}).join(' ');
  return <g transform={`translate(${x} ${y})`}><circle r={size*1.35} fill={color} opacity=".13"/><polygon points={points} fill={color}/></g>;
};
export const Check: React.FC<{x:number;y:number;size?:number;color?:string}> = ({x,y,size=25,color=T.green}) => <g transform={`translate(${x} ${y}) scale(${size/25})`}><circle r="25" fill={color}/><path d="M-11 0 -3 9 13 -10" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></g>;
export type Pose='stand'|'walk'|'work'|'think'|'wave'|'sit';
export const Character:React.FC<{x:number;y:number;scale?:number;child?:boolean;elder?:boolean;shirt?:string;pose?:Pose;worried?:boolean;t?:number;flip?:boolean}> = ({x,y,scale=1,child=false,elder=false,shirt,pose='stand',worried=false,t=0,flip=false})=>{
  const s=scale*(child?.77:1),skin='#C88E6B',hair=elder?'#D4D9E3':'#243044',top=shirt??(child?T.gold:T.blue);
  const walking=pose==='walk', seated=pose==='work'||pose==='sit'||pose==='think', swing=walking?Math.sin(t*7)*18:0;
  const leftArm=pose==='wave'?'M-49 -181 Q-90 -210 -107 -257':pose==='think'?'M-45 -185 Q-92 -145 -61 -107 L-22 -218':seated?'M-48 -185 Q-82 -141 -49 -120 L8 -120':'M-48 -185 Q-68 -145 -59 -103';
  const rightArm=pose==='work'?'M48 -185 Q79 -139 47 -120 L4 -115':pose==='wave'?'M48 -185 Q68 -151 61 -109':'M48 -185 Q70 -145 60 -103';
  return <g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
    <ellipse cx="0" cy="5" rx="87" ry="13" fill="#14213D" opacity=".10"/>
    <path d={seated?'M-24 -112 Q-46 -68 -4 -59 L48 -59 L48 -10 M19 -112 Q5 -75 72 -75 L72 -12':`M-25 -110 L${-25+swing} -50 L${-33+swing} -6 M25 -110 L${25-swing} -50 L${33-swing} -6`} stroke="#34455F" strokeWidth="32" strokeLinecap="round" fill="none"/>
    <path d={seated?'M36 -6 h35 M62 -7 h35':`M${-44+swing} -5 h35 M${21-swing} -5 h35`} stroke="#18263C" strokeWidth="17" strokeLinecap="round"/>
    <path d="M-56 -194 Q-46 -216 0 -215 Q46 -216 56 -194 L48 -108 Q0 -96 -48 -108Z" fill={top}/>
    <path d="M-30 -210 L0 -188 30 -210" fill="none" stroke="#fff" opacity=".45" strokeWidth="5"/>
    <path d={leftArm} stroke={skin} strokeWidth="22" strokeLinecap="round" fill="none"/><path d={rightArm} stroke={skin} strokeWidth="22" strokeLinecap="round" fill="none"/>
    <rect x="-15" y="-232" width="30" height="28" rx="10" fill={skin}/>
    <ellipse cx="-47" cy="-265" rx="9" ry="13" fill={skin}/><ellipse cx="47" cy="-265" rx="9" ry="13" fill={skin}/>
    <rect x="-47" y="-315" width="94" height="100" rx="43" fill={skin}/>
    <path d="M-48 -263 Q-59 -319 -12 -327 Q22 -341 46 -310 Q57 -300 48 -267 L38 -292 Q9 -278 -19 -300 Q-33 -278 -48 -263" fill={hair}/>
    <circle cx="-17" cy="-265" r="4.5" fill={T.ink}/><circle cx="17" cy="-265" r="4.5" fill={T.ink}/>
    {worried?<><path d="M-27 -278 l17 5 M10 -273 l17 -5 M-13 -241 Q0 -253 13 -241" stroke={T.ink} strokeWidth="3.5" fill="none" strokeLinecap="round"/></>:<path d="M-14 -246 Q0 -231 14 -246" fill="none" stroke={T.ink} strokeWidth="4" strokeLinecap="round"/>}
    {elder&&<g stroke={T.ink} strokeWidth="2.5" fill="none"><rect x="-31" y="-275" width="26" height="20" rx="7"/><rect x="5" y="-275" width="26" height="20" rx="7"/><path d="M-5 -265H5"/></g>}
  </g>;
};
export const Icon:React.FC<{kind:string;x:number;y:number;size?:number;color?:string}> = ({kind,x,y,size=68,color=T.blue})=>{
  const common={stroke:color,strokeWidth:5,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,fill:'none'};
  const shapes:Record<string,React.ReactNode>={
    book:<><path d="M-42 -27 Q-20 -41 0 -23 Q20 -41 42 -27 V28 Q20 16 0 34 Q-20 16 -42 28Z"/><path d="M0 -23V34 M-31 -12l19 5 M12 -7l19 -5"/></>,
    bag:<><rect x="-39" y="-20" width="78" height="59" rx="9"/><path d="M-15 -20v-16h30v16 M-39 2H39 M-7 2v12h14V2"/></>,
    ball:<><circle r="39"/><path d="M0 -15l16 12 -6 20h-20l-6 -20z M0 -15V-38 M16 -3l22 -9 M10 17l12 15 M-10 17l-12 15 M-16 -3l-22 -9"/></>,
    home:<><path d="M-45 -2 0 -41 45 -2 M-33 -10v49h66v-49 M-11 39V12h22v27"/></>,
    school:<><path d="M-45 -9 0 -39 45 -9 M-37 -6v45h74v-45 M-11 39V12h22v27 M-25 3h8 M17 3h8"/><circle cy="-15" r="7"/></>,
    bulb:<><path d="M-16 20v-9Q-38 -5 -25 -27Q0 -52 25 -27Q38 -5 16 11v9z M-12 30h24 M-7 39h14 M0 -52v-8 M-44 -32l-9 -8 M44 -32l9 -8"/></>,
    chat:<><path d="M-40 -30h80v53H5l-24 17V23h-21z"/><path d="M-24 -7h48 M-24 7h30"/></>,
    calendar:<><rect x="-40" y="-31" width="80" height="72" rx="7"/><path d="M-40 -10H40 M-20 -40v18 M20 -40v18 M-19 16l12 12 23 -24"/></>,
    clock:<><circle r="39"/><path d="M0 -25V0l20 10"/></>,
    target:<><circle r="42"/><circle r="27"/><circle r="10"/><path d="M0 0 38 -38 M22 -38h16v16"/></>,
    puzzle:<path d="M-40 -35h28q-8 20 12 20t12 -20h28v29q-20 -8 -20 12t20 12v22H12q8 -20 -12 -20t-12 20h-28z"/>,
    people:<><circle cx="-18" cy="-23" r="15"/><circle cx="23" cy="-18" r="12"/><path d="M-47 37v-10q0 -26 29 -26t29 26v10 M15 8q34 -8 34 22v7"/></>,
    laptop:<><rect x="-40" y="-32" width="80" height="58" rx="6"/><path d="M-40 26l-12 12H52L40 26 M-13 1l10 10 21 -23"/></>,
    document:<><path d="M-27 -42h40l15 15v69h-55z M13 -42v15h15 M-15 -8h30 M-15 6h30 M-15 20h20"/></>,
    question:<><path d="M-19 -24q0 -25 23 -22t21 25q0 9 -17 19Q0 4 0 16"/><circle cy="34" r="3" fill={color}/></>,
    cross:<path d="M-23 -23l46 46 M23 -23l-46 46"/>,
    path:<><path d="M-40 35h25V10h25v-25h30v-25 M25 -40h15v15"/></>,
  };
  return <g transform={`translate(${x} ${y}) scale(${size/95})`} {...common}>{shapes[kind]??shapes.target}</g>;
};
export const Badge:React.FC<{x:number;y:number;label:string;kind:string;color?:string;w?:number}> = ({x,y,label,kind,color=T.blue,w=240})=><g><rect x={x-w/2} y={y-78} width={w} height="156" rx="22" fill="white" stroke={T.line} strokeWidth="2"/><Icon kind={kind} x={x} y={y-19} size={64} color={color}/>{word(x,y+49,label,27,T.ink)}</g>;
export const Thought:React.FC<{x:number;y:number;label:string;kind:string;opacity?:number}> = ({x,y,label,kind,opacity=1})=><g opacity={opacity}><rect x={x-137} y={y-69} width="274" height="138" rx="36" fill="#FFF1F1" stroke="#F7C6C6" strokeWidth="2"/><circle cx={x-22} cy={y+85} r="10" fill="#F7C6C6"/><circle cx={x-34} cy={y+109} r="6" fill="#F7C6C6"/><Icon x={x} y={y-22} kind={kind} color={T.red} size={51}/>{word(x,y+43,label,26,'#B91C1C')}</g>;
export const Checklist:React.FC<{x:number;y:number;labels:string[];done:number;active?:number;width?:number}> = ({x,y,labels,done,active=-1,width=440})=><g>
    <rect x={x} y={y} width={width} height={labels.length*74+40} rx="24" fill="white" stroke={T.line} strokeWidth="2"/>
    {labels.map((label,i)=><g key={label} transform={`translate(${x+34} ${y+53+i*74})`}><rect x="-12" y="-30" width={width-44} height="59" rx="12" fill={i===active?'#E7F1FF':'#F8FAFC'}/>{i<done?<Check x={15} y={0} size={19}/>:<rect x="-4" y="-19" width="38" height="38" rx="9" fill="none" stroke={i===active?T.blue:'#CBD5E1'} strokeWidth="3"/>}{word(55,9,label,29,i<done?T.green:T.ink,'start')}</g>)}
  </g>;
export const Meter:React.FC<{x:number;y:number;value:number;label:string;color?:string;width?:number}> = ({x,y,value,label,color=T.green,width=420})=><g>{word(x,y-24,label,30,T.ink,'start')}<rect x={x} y={y} width={width} height="28" rx="14" fill={T.line}/><rect x={x} y={y} width={Math.max(0,Math.min(1,value))*width} height="28" rx="14" fill={color}/></g>;
export const Arrow:React.FC<{x1:number;y1:number;x2:number;y2:number;color?:string;opacity?:number}> = ({x1,y1,x2,y2,color=T.blue,opacity=1})=>{const a=Math.atan2(y2-y1,x2-x1);return <g opacity={opacity}><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={color} strokeWidth="5" fill="none" strokeLinecap="round"/><path d={`M${x2-17*Math.cos(a-.55)} ${y2-17*Math.sin(a-.55)} L${x2} ${y2} L${x2-17*Math.cos(a+.55)} ${y2-17*Math.sin(a+.55)}`} stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>};
export const Clock:React.FC<{x:number;y:number;t:number;fast?:boolean}> = ({x,y,t,fast=false})=><g transform={`translate(${x} ${y})`}><circle r="65" fill="white" stroke={T.line} strokeWidth="8"/>{Array.from({length:12},(_,i)=><line key={i} x1="0" y1="-54" x2="0" y2="-46" stroke={T.muted} strokeWidth="3" transform={`rotate(${i*30})`}/>)}<path d="M0 0V-35" stroke={T.ink} strokeWidth="6" strokeLinecap="round" transform={`rotate(${t*(fast?40:2)})`}/><path d="M0 0V-48" stroke={T.blue} strokeWidth="4" strokeLinecap="round" transform={`rotate(${t*(fast?230:12)})`}/><circle r="6" fill={T.ink}/></g>;
export const Desk:React.FC<{x:number;y:number;t:number;worried?:boolean;child?:boolean;mode?:'book'|'laptop'|'idle'|'interview'|'apply';night?:number}> = ({x,y,t,worried=false,child=false,mode='idle',night=0})=><g transform={`translate(${x} ${y})`}>
  <rect x="-322" y="-430" width="644" height="455" rx="26" fill="#E9EEF6"/>
  <rect x="-280" y="-392" width="175" height="134" rx="12" fill={night>.5?'#64748B':'#C9E6FC'}/><path d="M-193 -392v134 M-280 -325h175" stroke="white" strokeWidth="7"/><circle cx="-245" cy="-360" r="17" fill={night>.5?'#E2E8F0':T.gold}/>
  <rect x="130" y="-385" width="148" height="9" rx="4" fill="#B2C1D5"/>{[0,1,2,3].map((i)=><rect key={i} x={140+i*29} y={-429+(i%2)*12} width="21" height={44-(i%2)*12} rx="3" fill={[T.blue,T.gold,T.green,T.muted][i]}/>)}
  <rect x="-95" y="-208" width="160" height="180" rx="22" fill="#B7C6D9"/>
  <Character x={-38} y={-1} scale={.87} child={child} pose={worried?'think':mode==='idle'?'sit':'work'} worried={worried} t={t}/>
  <rect x="-246" y="-111" width="492" height="25" rx="7" fill="#A36F49"/><rect x="-212" y="-86" width="18" height="113" rx="6" fill="#8F6145"/><rect x="196" y="-86" width="18" height="113" rx="6" fill="#8F6145"/>
  {mode==='book'?<g><path d="M-72 -113 Q-23 -137 26 -117 Q77 -137 122 -113 L122 -91H-72Z" fill="white" stroke={T.blue} strokeWidth="3"/><path d="M26 -117V-91 M-60 -108l60 -6 M49 -113l60 5" stroke={T.muted} strokeWidth="3"/><path d={`M${-30+Math.sin(t*5)*17} -112l20 -22`} stroke={T.gold} strokeWidth="5"/></g>:<g><rect x="35" y="-203" width="150" height="91" rx="9" fill="#31445F"/><rect x="44" y="-194" width="132" height="73" rx="4" fill="#F6FAFE"/>{mode==='laptop'||mode==='apply'||mode==='interview'?<><rect x="52" y="-185" width="115" height="13" rx="4" fill={T.blue}/><rect x="52" y="-165" width="45" height="36" rx="3" fill="#D0E4FF"/><path d="M105 -161h55 M105 -149h43 M105 -137h48" stroke={mode==='apply'?T.green:T.muted} strokeWidth="4"/></>:<path d="M67 -150h85" stroke="#CCD6E2" strokeWidth="4"/>}<path d="M22 -112h177l-16 12H38Z" fill="#64748B"/></g>}
  <rect x="-222" y="-131" width="78" height="15" rx="4" fill={T.blue}/><rect x="-215" y="-148" width="72" height="14" rx="4" fill={T.gold}/>
 </g>;
export const Journey:React.FC<{t:number;step:number;child?:boolean;both?:boolean;mountain?:boolean;uncertain?:boolean}> = ({t,step,child=false,both=false,mountain=false,uncertain=false})=>{
 const n=6;const position=Math.max(0,Math.min(5,step));const px=400+position*205,py=850-position*106;
 return <g>{mountain&&<><path d="M140 950 650 390 955 760 1410 220 1810 950Z" fill="#E0E8F4"/><path d="M830 950 1410 220 1810 950Z" fill="#C9D9EA"/><path d="M1265 402 1410 220 1524 425 1443 386 1390 428 1346 381Z" fill="white"/></>}
  {Array.from({length:n},(_,i)=><g key={i} opacity={uncertain&&i>position+1?.25:1}><rect x={300+i*205} y={850-i*106} width="195" height="106" rx="10" fill={i<=position?'#D8F1E1':'#E2E8F0'} stroke={i<=position?'#9DD7B0':T.line} strokeWidth="2"/>{i<position&&<Check x={397+i*205} y={902-i*106} size={24}/>}</g>)}
  <Character x={px} y={py} scale={.8} child={child} pose="walk" t={t}/>{both&&<Character x={px-110} y={py+15} scale={.75} child pose="walk" t={t}/>}
  <Star x={1510} y={235} size={78}/>{word(1510,350,'Dream',38,T.ink)}
  {uncertain&&[0,1,2].map(i=><Icon key={i} kind="question" x={1100+i*190} y={570-i*91} color={T.muted} size={60}/>)}
 </g>;
};
