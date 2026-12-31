import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Badge, Character, Check, ease, Icon, Reveal, Star, title, word} from '../graphics';
import {theme as T} from '../theme';
import {outroSettings, outroTimeline} from './timeline';

const shirts = [T.blue, T.green, '#B77955', '#C97891', '#5474A8'];

const SubscribeButton: React.FC<{x:number;y:number;t?:number;animate?:boolean;scale?:number}> = ({x,y,t=0,animate=false,scale=1}) => {
  const subscribed = animate && t >= 1.1;
  const clicked = animate && t >= .94 && t < 1.1;
  const cursor = ease(t,.9);
  const bell = ease(t-1.55,.45);
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <g transform={`scale(${clicked?.97:1})`}>
      <rect x="-280" y="-74" width="560" height="148" rx="74" fill={subscribed?'#E3F3E9':'#DC2626'}/>
      {subscribed?<Check x={-185} y={0} size={31}/>:<g><rect x="-221" y="-30" width="84" height="60" rx="15" fill="white"/><path d="M-192 -15l30 15 -30 15Z" fill="#DC2626"/></g>}
      {word(32,19,subscribed?'Subscribed':'Subscribe',57,subscribed?'#166534':'white')}
    </g>
    {animate&&<g opacity={t<1.5?1:1-ease(t-1.5,.35)} transform={`translate(${335-140*cursor} ${156-118*cursor})`}>
      <path d="M0 0V77l20 -20 17 36 17 -8 -17 -35 27 -2Z" stroke={T.ink} strokeWidth="4" strokeLinejoin="round" fill="white"/>
    </g>}
    {subscribed&&<g transform={`translate(382 0) rotate(${Math.sin((t-1.55)*23)*7*(1-bell)})`} opacity={bell}>
      <circle r="70" fill="#FFF1D8"/>
      <path d="M-29 22H29L23 9V-9Q23 -31 0 -31T-23 -9V9Z M-7 33Q0 43 7 33" stroke="#B77916" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M-39 -27l-10 -12 M39 -27l10 -12" stroke={T.gold} strokeWidth="5" strokeLinecap="round"/>
    </g>}
  </g>;
};

const Community:React.FC<{t:number;gather?:boolean;learning?:boolean}> = ({t,gather=false,learning=false}) => {
  const people = [0,1,2,3,4];
  return <g>
    <ellipse cx="960" cy="825" rx="730" ry="80" fill="#DCE8F2" opacity=".65"/>
    {learning&&<g><rect x="670" y="260" width="580" height="305" rx="28" fill="white" stroke={T.line} strokeWidth="3"/><Icon kind="book" x={815} y={388} size={115}/><Icon kind="bulb" x={1100} y={388} size={115} color={T.gold}/><path d="M770 500h380" stroke="#DCE4F0" strokeWidth="8" strokeLinecap="round"/></g>}
    {people.map(i=>{
      const p=gather?ease(t-i*.15,1.25):ease(t-i*.12,.6);
      const x=960+(i-2)*(gather?420-125*p:300);
      return <g key={i} opacity={p}><Character x={x} y={845-i%2*35} scale={i===2?1.65:1.36} shirt={shirts[i]} pose={learning?(i===2?'wave':'work'):gather&&p<1?'walk':'wave'} t={t} elder={i===4} child={i===0} flip={i>2}/></g>;
    })}
    {learning&&<g transform="translate(0 25)"><Badge x={510} y={320} label="Ideas" kind="bulb" color={T.gold} w={210}/><Badge x={1410} y={320} label="Knowledge" kind="book" w={255}/></g>}
  </g>;
};

const Milestones:React.FC<{t:number;group?:boolean;finish?:boolean}> = ({t,group=false,finish=false})=>{
  const progress=ease(t,finish?2:3.5);
  const count=5;
  return <g>
    <path d="M170 920 540 465 865 760 1390 225 1800 920Z" fill="#E4ECF7"/>
    <path d="M1000 920 1390 225 1800 920Z" fill="#D0DFEE"/>
    {Array.from({length:count},(_,i)=><g key={i}>
      <rect x={280+i*270} y={860-i*115} width="250" height="115" rx="14" fill={i<progress*4?'#D3EFDE':'#E2E8F0'} stroke={T.line} strokeWidth="2"/>
      {i+1<=progress*4&&<Check x={405+i*270} y={918-i*115} size={23}/>}
    </g>)}
    {(group?[0,1,2]:[0]).map((i)=>{
      const p=Math.max(0,progress*4-i*.6);
      return <Character key={i} x={405+270*p} y={860-p*115} scale={.85} shirt={shirts[i]} child={i===2} pose={progress>.97?'wave':'walk'} t={t}/>;
    })}
    <Star x={1625} y={245} size={92}/>
    {finish&&<Reveal t={t} delay={1.7}><Check x={1700} y={335} size={33}/></Reveal>}
  </g>;
};

const OutroBeat:React.FC<{index:number}>=({index})=>{
  const frame=useCurrentFrame(),t=frame/outroSettings.fps;
  if(index===0)return <>{title('Keep learning')}<ellipse cx="960" cy="615" rx="475" ry="330" fill="#E7F0FC"/><Character x={960} y={865} scale={1.65} pose="wave" t={t}/><Reveal t={t}><Badge x={460} y={480} kind="book" label="Knowledge" w={280}/></Reveal><Reveal t={t} delay={.35}><Badge x={1460} y={480} kind="bulb" label="New ideas" color={T.gold} w={280}/></Reveal><Reveal t={t} delay={.7}><Icon kind="puzzle" x={590} y={730} size={100} color={T.green}/><Icon kind="laptop" x={1330} y={730} size={100}/></Reveal></>;
  if(index===1)return <>{title('Become your best self')}<Milestones t={t}/></>;
  if(index===2)return <><ellipse cx="960" cy="565" rx="650" ry="365" fill="#E5EDF8"/><Reveal t={t}>{word(960,335,'Join the journey',72)}</Reveal><SubscribeButton x={915} y={570} t={t} animate/><Reveal t={t} delay={1.8}>{word(960,800,'Learn something new every day',37,T.muted)}</Reveal></>;
  if(index===3)return <>{title('Learn Together')}<Community t={t} learning/></>;
  if(index===4)return <>{title('Grow towards success')}<Milestones t={t} group/></>;
  if(index===5)return <g>
    <ellipse cx="960" cy="540" rx="720" ry="395" fill="#E8F1FA"/>
    <Reveal t={t}><Icon kind="people" x={960} y={290} size={145} color={T.blue}/>{word(960,425,'Our Goal',55,T.muted)}</Reveal>
    <Reveal t={t} delay={.3}><text x="960" y="655" textAnchor="middle" fill={T.ink} fontSize="225" fontWeight="800" fontFamily={T.font}>10,000</text>{word(960,770,'Subscribers',70,T.ink)}</Reveal>
    <path d="M590 830H1330" stroke={T.gold} strokeWidth="8" strokeLinecap="round"/>
  </g>;
  if(index===6)return <>{title('Together, we can reach our goal')}<Community t={t} gather/></>;
  if(index===7)return <>{title('Learn')}<Community t={t} learning/></>;
  if(index===8)return <>{title(t<2?'Grow':'Succeed',t<2?T.ink:'#166534')}<Milestones t={t} group finish/><Reveal t={t} delay={2.1}><Star x={1720} y={440} size={35}/><Star x={1515} y={405} size={26}/></Reveal></>;
  return <g>
    <rect width="1920" height="1080" fill={T.ink}/>
    <g opacity={1-ease(t-2.45,.53)}>
      <circle cx="960" cy="860" r="455" fill={T.gold} opacity=".05"/>
      <circle cx="960" cy="860" r="335" fill={T.gold} opacity=".08"/>
      <path d="M0 1000 390 735 690 1010 1100 730 1550 970 1920 790V1080H0Z" fill="#203657"/>
      <Reveal t={t}><text x="960" y="395" textAnchor="middle" fill="white" fontSize="91" fontWeight="800" fontFamily={T.font}>Let's Learn, Grow</text></Reveal>
      <Reveal t={t} delay={.35}>{word(960,525,'and Succeed Together!',91,'#FFC55D')}</Reveal>
      <Reveal t={t} delay={.65}><SubscribeButton x={960} y={755} scale={.83}/></Reveal>
    </g>
  </g>;
};

export const SubscribeOutro:React.FC=()=> <AbsoluteFill style={{backgroundColor:T.paper,fontFamily:T.font}}>
  {outroTimeline.map((beat,index)=><Sequence key={beat.start} name={beat.visual} from={beat.start*outroSettings.fps} durationInFrames={(beat.end-beat.start)*outroSettings.fps}>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080"><OutroBeat index={index}/></svg>
  </Sequence>)}
</AbsoluteFill>;
