import React from 'react';
import {AbsoluteFill,Sequence,useCurrentFrame} from 'remotion';
import timeline from './timeline.json';
import {theme} from './theme';
import {Introduction,ChildRoutine,AdultOverthinking,TakingAction,SuccessfulMindset,MindsetComparison,NegativeCycle,PositiveCycle,PracticalLessons,Conclusion} from './scenes';

export const settings={width:1920,height:1080,fps:30,durationInFrames:12180};
const components=[Introduction,ChildRoutine,AdultOverthinking,TakingAction,SuccessfulMindset,MindsetComparison,NegativeCycle,PositiveCycle,PracticalLessons,Conclusion];
const seconds=(stamp:string)=>{const [m,s]=stamp.split(':').map(Number);return m*60+s;};
const Scene:React.FC<{index:number}>=({index})=>{
  const frame=useCurrentFrame(),scene=timeline[index];
  const time=seconds(scene.beats[0].start)+frame/settings.fps;
  const beat=scene.beats.reduce((current,item,i)=>time>=seconds(item.start)?i:current,0);
  const current=scene.beats[beat];
  const t=Math.min(time,seconds(current.end))-seconds(current.start);
  const Component=components[index];
  return <AbsoluteFill style={{backgroundColor:theme.paper,fontFamily:theme.font}}>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" role="img">
      <Component beat={beat} t={t} time={time}/>
    </svg>
  </AbsoluteFill>;
};
export const ThinkLikeAKid:React.FC=()=> <AbsoluteFill>
  {timeline.map((scene,index)=>{
    const start=seconds(scene.beats[0].start)*settings.fps;
    const end=index+1<timeline.length?seconds(timeline[index+1].beats[0].start)*settings.fps:settings.durationInFrames;
    return <Sequence key={scene.id} from={start} durationInFrames={end-start} name={scene.name}><Scene index={index}/></Sequence>;
  })}
</AbsoluteFill>;
