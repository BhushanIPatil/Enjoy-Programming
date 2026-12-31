import React from 'react';
import {theme as T} from './theme';
import {Arrow,Badge,Character,Check,Checklist,Clock,Desk,ease,Icon,Journey,Meter,Reveal,Star,Thought,title,word} from './graphics';

export type BeatProps={beat:number;t:number;time:number};
const dream=<Star x={1570} y={310} size={100}/>;
const keywords=['Curiosity','Enthusiasm','Positivity'];
const routine=['School','Play','Homework','Family'];
const routines=['school','ball','book','home'];
const tasks=['Study','Interview prep','Apply for jobs'];
const worries=['Study confusion','Interview?','Will I get a job?','What if I fail?','Others’ opinions'];
const worryIcons=['book','chat','bag','cross','people'];
const positions=[[320,310],[650,270],[960,245],[1270,270],[1600,310]];
const worryBubbles=(count:number,opacity=1)=><g>{worries.slice(0,count).map((w,i)=><Thought key={w} x={positions[i][0]} y={positions[i][1]} label={w} kind={worryIcons[i]} opacity={opacity}/>)}</g>;
const pathLine=<path d="M190 900 Q530 870 850 720 T1570 365" stroke="#D3E0EC" strokeWidth="24" strokeLinecap="round" fill="none" strokeDasharray="15 31"/>;
const Panel:React.FC<{x:number;y:number;w:number;h:number;color?:string;children?:React.ReactNode}>=({x,y,w,h,color='white',children})=><g><rect x={x} y={y} width={w} height={h} rx="30" fill={color} stroke={T.line} strokeWidth="2"/>{children}</g>;
const Words:React.FC<{labels:string[];t:number;x?:number;y?:number;spacing?:number;color?:string}>=({labels,t,x=960,y=880,spacing=300,color=T.ink})=><g>{labels.map((label,i)=><Reveal key={label} t={t} delay={i*.65}>{word(x+(i-(labels.length-1)/2)*spacing,y,label,44,color)}</Reveal>)}</g>;
const Professionals:React.FC<{t:number;keywordsOn?:boolean}>=({t,keywordsOn=false})=><g>
  {[{x:480,k:'laptop',label:'Curiosity',shirt:T.blue},{x:960,k:'puzzle',label:'Enthusiasm',shirt:T.green},{x:1440,k:'bulb',label:'Positivity',shirt:'#B77955'}].map((p,i)=><Reveal key={p.label} t={t} delay={i*.45}><ellipse cx={p.x} cy="670" rx="210" ry="250" fill={['#E4EFFF','#E6F6EA','#FFF0D5'][i]}/><Character x={p.x} y={855} scale={1.36} elder={i===2} shirt={p.shirt} pose={i===1?'wave':'work'} t={t}/><Icon kind={p.k} x={p.x+125} y={590} size={85} color={p.shirt}/>{keywordsOn&&t>i*2&&word(p.x,955,p.label,43)}</Reveal>)}
 </g>;
export const Introduction:React.FC<BeatProps>=({beat,t})=>{
 if(beat===0)return <>{title('Think Like a Kid')}{pathLine}<Character x={610} y={880} scale={1.65} worried pose="think"/><Reveal t={t} delay={2}><Character x={900} y={880} scale={1.7} child pose="wave"/></Reveal>{dream}<Reveal t={t} delay={.6}>{word(1570,455,'Your Dream',47)}</Reveal></>;
 if(beat===1||beat===2)return <>{title('What successful people have in common')}<Professionals t={t} keywordsOn={beat===2}/></>;
 if(beat===3)return <>{title('Success with humility')}<ellipse cx="960" cy="722" rx="580" ry="200" fill="#E9F2FB"/><Character x={690} y={890} scale={1.7} elder pose="wave" shirt={T.green}/><Character x={1220} y={890} scale={1.6} flip pose="wave"/><Reveal t={t}><Icon kind="chat" x={960} y={430} size={150}/></Reveal></>;
 if(beat===4||beat===5)return <>{title(beat===4?'Responsibilities are real':'Turn problems into solutions')}<Character x={960} y={905} scale={1.5} worried={beat===4} pose={beat===4?'think':'work'} t={t}/>{beat===4?<><Thought x={400} y={375} label="Work" kind="bag"/><Thought x={780} y={300} label="Family" kind="home"/><Thought x={1140} y={300} label="Challenges" kind="question"/><Thought x={1520} y={375} label="Goals" kind="target"/></>:<><g opacity={1-ease(t,1.1)}>{worryBubbles(5)}</g><Reveal t={t} delay={.7}><Checklist x={1150} y={440} labels={['Identify problem','Find a solution','Take action']} done={Math.min(3,Math.floor(t/2.4))} active={Math.floor(t/2.4)}/></Reveal></>}</>;
 if(beat===6)return <>{title('Today — Take Action')}<Arrow x1={250} y1={655} x2={1680} y2={655} color={T.muted}/><Badge x={520} y={440} label="Today" kind="calendar" color={T.green}/><Check x={520} y={655} size={40}/><g opacity=".4"><Badge x={1050} y={440} label="Tomorrow" kind="question"/><Badge x={1510} y={440} label="Future" kind="target"/></g><Character x={520} y={950} scale={.8} pose="wave"/></>;
 if(beat===7)return <>{title('The same mindset')}<Desk x={670} y={850} t={t} mode="book"/><Reveal t={t}><Desk x={1290} y={850} t={t} child mode="book"/></Reveal><Arrow x1={915} y1={440} x2={1005} y2={440} color={T.green}/></>;
 return <>{title('What can we learn from children?')}{pathLine}<Character x={670} y={870} child scale={1.9} pose="walk" t={t}/>{dream}{word(1570,457,'Dream big',45)}</>;
};
const RoutineTimeline:React.FC<{active:number;done:number}>=({active,done})=><g>{routine.map((r,i)=><g key={r} opacity={active<0||active===i||i<done?1:.42}><Badge x={330+i*420} y={530} label={r} kind={routines[i]} color={i<done?T.green:T.blue} w={280}/>{i<3&&<Arrow x1={490+i*420} y1={530} x2={590+i*420} y2={530} color={T.muted}/>} {i<done&&<Check x={330+i*420} y={660} size={33}/>}</g>)}</g>;
export const ChildRoutine:React.FC<BeatProps>=({beat,t})=>{
 if(beat===0)return <>{title('A child’s day')}<RoutineTimeline active={-1} done={0}/><Character x={960} y={940} child scale={1.25} pose="wave"/></>;
 if(beat===1)return <>{title('School → Play')}<Panel x={170} y={280} w={690} h={580} color="#E7F0F9"><path d="M240 530 515 330 790 530Z" fill="#8AA7C6"/><rect x="300" y="530" width="430" height="320" fill="#C2D4E6"/>{[0,1,2].map(i=><rect key={i} x={355+i*105} y="590" width="65" height="65" rx="5" fill="white"/>)}<rect x="475" y="730" width="85" height="120" rx="5" fill="#6689AE"/><Character x={730} y={870} child pose="walk" scale={1.1} t={t}/></Panel><Panel x={960} y={280} w={790} h={580} color="#E3F3E5"><path d="M1010 775 H1700 M1355 380V810" stroke="white" strokeWidth="7"/><ellipse cx="1355" cy="605" rx="155" ry="100" fill="none" stroke="white" strokeWidth="6"/><path d="M1620 530h90v140h-90z" fill="none" stroke="white" strokeWidth="8"/><Character x={1185+Math.sin(t*1.6)*35} y={790} child pose="walk" scale={1.2} t={t}/><Character x={1510} y={780} child shirt={T.green} flip pose="walk" scale={1.1} t={t}/><Icon kind="ball" x={1350+Math.sin(t*2)*125} y={775} size={68} color={T.ink}/></Panel></>;
 if(beat===2)return <>{title('Time for homework')}<Desk x={950} y={850} mode="book" child t={t}/><Reveal t={t}><Checklist x={1300} y={470} labels={['Homework']} done={t>2.5?1:0} active={0}/></Reveal></>;
 if(beat===3)return <>{title('Time with family')}<Check x={350} y={390} size={50}/><Icon x={350} y={530} kind="book" size={120}/><rect x="600" y="650" width="780" height="200" rx="70" fill="#BBD0E8"/><Character x={780} y={855} scale={1.4} shirt={T.green} pose="sit"/><Character x={990} y={855} scale={1.5} child pose="wave"/><Character x={1200} y={855} scale={1.4} shirt="#C97891" flip pose="sit"/></>;
 return <>{title(beat===6?'One Task at a Time':'Daily goals')}<RoutineTimeline active={beat===5?Math.min(3,Math.floor(t/1.2)):-1} done={beat===6?Math.min(4,Math.floor(t/.75)+1):0}/><Character x={330+(beat===6?Math.min(3,t/.75):beat===5?Math.min(3,Math.floor(t/1.2)):0)*420} y={940} child scale={1.0} pose="walk" t={t}/></>;
};
export const AdultOverthinking:React.FC<BeatProps>=({beat,t,time})=><>
 {title(beat===8?'Overthinking ≠ Progress':'A dream, a desk, a day')}
 {beat===1&&<g>{['Career','Family','Achievement'].map((l,i)=><Reveal key={l} t={t} delay={i*.8}><Badge x={480+i*480} y={300} label={l} kind={['bag','home','target'][i]} color={T.gold}/></Reveal>)}</g>}
 {beat>=3&&worryBubbles(Math.min(5,beat-2))}
 <g transform={`translate(${960*(1-(beat===2?1+.035*ease(t):1))} 0) scale(${beat===2?1+.035*ease(t):1})`}><Desk x={960} y={900} t={t} worried={beat>=2} night={beat===8?ease(t,4):0}/></g>
 <Checklist x={1340} y={570} labels={tasks} done={0} width={420}/>
 <Clock x={240} y={670} t={time} fast={beat===8}/>
 </>;
export const TakingAction:React.FC<BeatProps>=({beat,t,time})=>{
 if(beat>=6){const p=beat===7?ease(t-2,4):0;const left=760*(1-p);return <>{title(beat===7?'Thinking vs Taking Action':'Same person. Same dream.')}<rect x="100" y="220" width={left} height="690" rx="30" fill="#FCE8E8" opacity={1-p}/><g opacity={1-p}><Desk x={500} y={835} t={time} worried/><Thought x={500} y={350} label="Overthinking" kind="question"/></g><rect x={100+left+30} y="220" width={1690-left} height="690" rx="30" fill="#E1F3E8"/><g transform={`translate(${-390*p} 0)`}><Desk x={1350} y={835} t={t} mode="book"/><Check x={1350} y={330} size={48}/>{word(1350,955,'Taking action',44,T.green)}</g></>;}
 const completed=beat>=5?3:beat>=4?2:beat>=3?1:0;
 return <>{title(beat===0?'A different way to think':beat===5?'Look at the progress':'Focus on the next task')}<g opacity={beat===0?1-ease(t,2.8):0}>{worryBubbles(5)}</g><Desk x={760} y={890} t={t} worried={beat===0&&t<1.5} mode={beat===1?'book':beat===2?'laptop':beat===3?'interview':beat===4?'apply':'book'}/><Checklist x={1250} y={480} labels={tasks} done={Math.min(3,completed+(beat===4&&t>2?1:0))} active={beat===1?0:beat===2?0:beat===3?1:beat===4?2:-1}/>
 {beat===2&&<g>{['Video learning','Search','AI assistant'].map((l,i)=><Reveal key={l} t={t} delay={i*.65}><Badge x={520+i*360} y={280} label={l} kind={['laptop','question','chat'][i]} w={285}/></Reveal>)}<Reveal t={t} delay={3}><Icon kind="bulb" x={1080} y={505} color={T.gold} size={110}/></Reveal></g>}
 {beat===3&&<Reveal t={t}><Character x={360} y={820} scale={1.05} flip shirt={T.green} pose="wave"/><Icon kind="chat" x={350} y={440} color={T.blue} size={100}/></Reveal>}{beat===4&&<Reveal t={t} delay={1}><Badge x={350} y={460} label="Application sent" kind="document" w={300} color={T.green}/><Check x={350} y={560}/></Reveal>}</>;
};
const Skill:React.FC<{label:string;kind:string;t:number;color?:string;child?:boolean}>=({label,kind,t,color=T.blue,child=false})=><g><ellipse cx="950" cy="595" rx="430" ry="310" fill="#E5EEF9"/><Character x={600} y={870} scale={1.45} child={child} pose="wave"/><Reveal t={t}><circle cx="1160" cy="520" r="170" fill="white"/><Icon kind={kind} x={1160} y={520} size={190} color={color}/>{word(1160,770,label,57,T.ink)}</Reveal></g>;
export const SuccessfulMindset:React.FC<BeatProps>=({beat,t})=>{
 if(beat===0)return <>{title('How successful people work')}<Professionals t={t}/></>;
 if(beat===1||beat===2||beat===3)return <>{title(beat===1?'Break big dreams into small tasks':beat===2?'Begin before you know every answer':'Start')}<Journey t={t} step={beat===1?0:beat===2?ease(t,4):1} uncertain={beat===2}/></>;
 if(beat===4)return <>{title('Learn')}<Skill label="Understand something new" kind="book" t={t}/><Meter x={1320} y={850} value={ease(t,1.8)} label="Learning" width={350}/></>;
 if(beat===5)return <>{title('Solve')}<Skill label="Find a solution" kind="puzzle" color={T.green} t={t}/></>;
 if(beat===6)return <>{title('Improve')}<Badge x={610} y={530} label="First attempt" kind="cross" color={T.red} w={350}/><Arrow x1={835} y1={530} x2={1080} y2={530}/><Reveal t={t} delay={.8}><Badge x={1310} y={530} label="Better attempt" kind="target" color={T.green} w={350}/><Check x={1310} y={660} size={40}/></Reveal><Character x={950} y={950} scale={1} pose="wave"/></>;
 if(beat===7)return <>{title('Just like a child')}<Journey t={t} step={2+ease(t,1.5)} both/></>;
 return <>{title('Use your energy to solve problems')}<Thought x={340} y={420} label="Repeating worries" kind="question" opacity={1-ease(t,3)*.65}/><Arrow x1={550} y1={420} x2={980} y2={420} color={T.green}/><Checklist x={1080} y={315} labels={['Start','Learn','Solve','Improve']} done={Math.min(4,Math.floor(t/.9)+1)}/><Character x={890} y={900} pose="walk" scale={1.25} t={t}/><Star x={1620} y={730} size={67}/></>;
};

const compare=[
 {negative:'Overthinking',positive:'Taking Action',bad:'question',good:'book'},
 {negative:'Others’ Opinions',positive:'Focus on Yourself',bad:'people',good:'target'},
 {negative:'How will it happen?',positive:'Start and Learn',bad:'path',good:'bulb'},
 {negative:'Future Anxiety',positive:'Present Action',bad:'calendar',good:'calendar'},
 {negative:'Waiting for Motivation',positive:'Create Motivation',bad:'clock',good:'target'},
];
export const MindsetComparison:React.FC<BeatProps>=({beat,t})=>{
 const pair=compare[Math.max(0,Math.floor((beat-1)/2))],positive=beat>0&&beat%2===0;
 const active=beat===0?.7:positive?1:.45,negative=beat===0?.7:positive?.45:1;
 return <>{title('Adult thinking • Childlike thinking')}
 <g opacity={negative}><Panel x={110} y={220} w={825} h={735} color="#FCEBEC"/>{word(520,305,beat===0?'Adult mindset':pair.negative,43,'#B91C1C')}<Character x={520} y={850} scale={1.55} worried pose="think"/>{beat>0&&<Thought x={520} y={438} label={['What if?','What will they say?','Too many steps','What about tomorrow?','Waiting…'][Math.floor((beat-1)/2)]} kind={pair.bad}/>}
 {beat>=9?<Meter x={300} y={887} value={.06} label="Motivation" color={T.red} width={450}/>:<g><rect x="270" y="885" width="500" height="20" rx="10" fill="#F3CBCB"/></g>}</g>
 <g opacity={active}><Panel x={985} y={220} w={825} h={735} color="#E4F5E9"/>{word(1397,305,beat===0?'Childlike mindset':pair.positive,43,'#166534')}<Character x={1397} y={850} scale={1.8} child pose={positive?'work':'stand'} t={t}/>{beat>0&&<g opacity={positive?ease(t):.6}><Icon kind={pair.good} x={1397} y={440} size={115} color={T.green}/><Check x={1530} y={470} size={32}/></g>}
 {beat>=9?<Meter x={1160} y={887} value={positive?ease(t,3):.1} label="Motivation" width={460}/>:<g><rect x="1155" y="885" width="490" height="20" rx="10" fill="#C8E6D2"/><rect x="1155" y="885" width={positive?490*ease(t,2):60} height="20" rx="10" fill={T.green}/></g>}</g>
 </>;
};
const negLabels=['Future worries','Work incomplete','Regret','Low confidence','More overthinking'];
const posLabels=['Small task','Happiness','Motivation','Confidence','Next step'];
const cycleIcons=['question','document','clock','target','chat'];
const Cycle:React.FC<{positive?:boolean;count:number;t:number}>=({positive=false,count,t})=>{
 const labels=positive?posLabels:negLabels,color=positive?T.green:T.red;
 const points=labels.map((_,i)=>{const angle=-Math.PI/2+i*Math.PI*2/5;return [960+510*Math.cos(angle),575+315*Math.sin(angle)];});
 return <g>
 {points.map(([x,y],i)=>{const [nx,ny]=points[(i+1)%5];const dx=nx-x,dy=ny-y,len=Math.hypot(dx,dy);return i<count-1||count===5?<Arrow key={i} x1={x+dx/len*160} y1={y+dy/len*100} x2={nx-dx/len*160} y2={ny-dy/len*100} color={color} opacity={.6+.25*Math.sin(t*2-i)}/>:null;})}
 {points.map(([x,y],i)=><g key={i} opacity={i<count?1:.16}><Badge x={x} y={y} label={labels[i]} kind={positive?['document','bulb','path','target','path'][i]:cycleIcons[i]} color={color} w={300}/></g>)}
 <Character x={960} y={725} scale={.92} worried={!positive} pose={positive?'wave':'think'} t={t}/>
 </g>;
};
export const NegativeCycle:React.FC<BeatProps>=({beat,t})=>{
 if(beat===0)return <>{title('The cost of overthinking')}<Desk x={730} y={875} t={t} worried/><Checklist x={1160} y={365} labels={tasks} done={0}/><Meter x={1160} y={720} label="Motivation" value={.75-.54*ease(t,4)} color={T.red}/></>;
 const count=beat===1?2:beat===2?3:beat===3?4:5;
 return <>{title('The negative cycle')}<Cycle count={count} t={t}/>{beat===4&&<Meter x={115} y={936} label="Confidence" value={.8-.68*ease(t,5)} color={T.red} width={360}/>}</>;
};
const Calendar:React.FC<{t:number;total?:number}>=({t,total=14})=><g><rect x="300" y="290" width="800" height="550" rx="35" fill="white" stroke={T.line} strokeWidth="3"/><rect x="300" y="290" width="800" height="95" rx="35" fill={T.blue}/>{word(700,351,'Daily action',45,'white')}{Array.from({length:total},(_,i)=>{const x=380+(i%7)*107,y=470+Math.floor(i/7)*152;return <g key={i}><rect x={x-44} y={y-44} width="88" height="88" rx="13" fill="#F0F4F9"/>{i<Math.floor(t*3)+1?<Check x={x} y={y} size={30}/>:word(x,y+9,String(i+1),27,T.muted)}</g>;})}</g>;
export const PositiveCycle:React.FC<BeatProps>=({beat,t})=>{
 if(beat===0)return <>{title('Change the cycle')}<g opacity={1-ease(t,2)}><Cycle count={5} t={t}/></g><g opacity={ease(t,2)}><Cycle positive count={5} t={t}/></g></>;
 if(beat>=1&&beat<=5)return <>{title('The positive success cycle')}<Cycle positive count={Math.min(5,beat)} t={t}/>{beat===3&&<Meter x={115} y={955} label="Motivation" value={ease(t,3)} width={350}/>} {beat===4&&<Meter x={115} y={955} label="Confidence" value={ease(t,2)} width={350}/>}</>;
 if(beat===6)return <>{title('A dream needs action')}{pathLine}<Character x={360} y={880} scale={1.6} pose="stand"/>{dream}</>;
 if(beat===7)return <>{title('Work towards it every day')}<Calendar t={t}/><Character x={1250+ease(t,4)*220} y={865} scale={1.2} pose="walk" t={t}/><Star x={1670} y={400} size={95}/></>;
 return <>{title(beat===8?'Break the journey into milestones':'One Step Every Day')}<Journey t={t} step={beat===8?1.2:2+ease(t,5)} mountain/></>;
};
export const PracticalLessons:React.FC<BeatProps>=({beat,t})=>{
 if(beat<=1)return <>{title('See the next step')}<Journey t={t} step={1+ease(t,4)} child={beat===0} both={beat===1} uncertain/></>;
 if(beat===2)return <>{title('Plan the future. Act today.')}<Panel x={150} y={275} w={740} h={550} color="#EDF2F8"/>{word(520,350,'Future roadmap',46)}{['Career','Skills','Dream'].map((l,i)=><g key={l}><Badge x={335+i*185} y={525} label={l} kind={['bag','book','target'][i]} w={170}/>{i<2&&<Arrow x1={428+i*185} y1={650} x2={495+i*185} y2={650} color={T.muted}/>}</g>)}<Panel x={1010} y={275} w={760} h={550} color="#E5F5EB"/>{word(1390,350,'Today',46,T.green)}<Checklist x={1170} y={420} labels={['Open the book','Practice one skill','Take the next step']} done={Math.min(2,Math.floor(t/2))} active={Math.min(2,Math.floor(t/2))}/></>;
 if(beat===3||beat===4||beat===5){const data=[['Learn','book'],['Be Curious','question'],['Improve','puzzle']][beat-3];return <>{title(data[0])}<Skill label={data[0]} kind={data[1]} t={t} child color={beat===5?T.green:T.blue}/>{beat===4&&<Reveal t={t} delay={.7}><Icon kind="bulb" x={1450} y={460} size={100} color={T.gold}/></Reveal>}{beat===5&&<Reveal t={t} delay={.6}><Check x={1450} y={520} size={45}/></Reveal>}</>;}
 if(beat===6)return <>{title('Celebrate Small Wins')}<Character x={960} y={925} scale={1.65} child pose="wave"/>{[0,1,2,3,4].map(i=><Reveal key={i} t={t} delay={i*.36}><Star x={390+i*280} y={400-Math.sin(i*Math.PI/4)*100} size={55}/><Check x={390+i*280} y={515-Math.sin(i*Math.PI/4)*100} size={28}/></Reveal>)}</>;
 return <>{title('Focus on the Next Step')}<Character x={610} y={900} scale={1.5} child pose="wave"/><Checklist x={1000} y={360} labels={['Previous task','Current task','Later']} done={1} active={1} width={600}/><Reveal t={t}><Arrow x1={850} y1={500} x2={970} y2={500} color={T.green}/></Reveal></>;
};
export const Conclusion:React.FC<BeatProps>=({beat,t})=>{
 if(beat===0)return <>{title('How will it all happen?')}{worryBubbles(5)}<Desk x={850} y={880} worried t={t}/><Star x={1570} y={620} size={84}/></>;
 if(beat===1)return <g opacity={1-ease(t,4.2)}>{worryBubbles(5)}<Desk x={960} y={880} worried t={0}/></g>;
 if(beat===2)return <g transform={`translate(960 540) scale(${.96+.04*ease(t)}) translate(-960 -540)`} opacity={ease(t,.4)}><text x="960" y="560" fontSize="104" textAnchor="middle" fontWeight="700" fontFamily={T.hindi} fill={T.ink}>मुझे अभी क्या करना है?</text></g>;
 if(beat===3)return <>{title('Take action now')}<Desk x={690} y={880} t={t} mode="book"/><Checklist x={1150} y={430} labels={['Start the task','Keep going']} done={t>1.6?1:0} active={t>1.6?1:0}/></>;
 if(beat===4)return <>{title('Your actions build your dreams')}<Journey t={t} step={1+3*ease(t,5.5)}/><g opacity={1-ease(t,2)}><Thought x={260} y={400} label="Worry" kind="question"/></g></>;
 if(beat===5)return <>{title('A mindset for life')}<g>{['Dream Big','Take Responsibility','Think Like a Kid'].map((l,i)=><Reveal key={l} t={t} delay={i*1.5}><g><rect x="155" y={270+i*170} width="815" height="120" rx="26" fill={['#FFF0D5','#E6F4EB','#E5EEFF'][i]}/><Icon x={235} y={330+i*170} kind={['target','document','bulb'][i]} size={75} color={[T.gold,T.green,T.blue][i]}/>{word(320,346+i*170,l,50,T.ink,'start')}</g></Reveal>)}</g><Character x={1260} y={910} scale={1.55} pose="wave"/><Character x={1500} y={910} scale={1.55} child pose="wave"/><Star x={1420} y={350} size={120}/></>;
 return <g><rect width="1920" height="1080" fill={T.ink}/><circle cx="960" cy="1000" r="430" fill="#F59E0B" opacity=".08"/><circle cx="960" cy="1000" r="310" fill="#F59E0B" opacity=".10"/><path d="M0 1000 390 710 680 955 1120 650 1540 930 1920 745V1080H0Z" fill="#203657"/><path d="M0 1040 420 870 800 1045 1220 840 1920 1045V1080H0Z" fill="#1A2C49"/><g opacity={Math.min(ease(t,.5),1-ease(t-3.5,.5))}>{['Think Like a Kid.','Achieve Your Dreams.','Live Your Best Life.'].map((l,i)=><Reveal key={l} t={t} delay={i*.5}>{word(960,340+i*140,l,82,i===1?'#FFC55D':'#FFFFFF')}</Reveal>)}</g></g>;
};
