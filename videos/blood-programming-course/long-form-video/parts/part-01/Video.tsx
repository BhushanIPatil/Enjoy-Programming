import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, Easing} from 'remotion';
import {theme} from '../../theme';
import {courseIcons} from '../../components/icons';
import {scenes} from './timeline';

const c = theme.colors;
type Icon = keyof typeof courseIcons;
type Tone = 'red'|'blue'|'green'|'amber'|'purple'|'neutral';
type Item = {label:string; icon:Icon; tone?:Tone; detail?:string; art?:Art};
type Art = 'editor'|'speed'|'memory'|'tree'|'inputs'|'states'|'generate'|'browser'|'terminal'|'heap'|'flow';
const palette:Record<Tone,[string,string]> = {
  red:[c.accent,c.accentBackground], blue:[c.technicalText,c.technicalBackground],
  green:[c.successText,c.successBackground], amber:[c.warningText,c.warningBackground],
  purple:[c.advancedText,c.advancedBackground], neutral:[c.strongSecondaryText,'#F1F5F9'],
};
const clamp = (n:number) => Math.max(0,Math.min(1,n));
const ease = (n:number) => Easing.out(Easing.cubic)(clamp(n));
const appear = (t:number,start:number,d=.5) => ease((t-start)/d);
const pos = (x:number,y:number,w:number,h:number):React.CSSProperties => ({
  position:'absolute',left:x-w/2,top:y-h/2,width:w,height:h,boxSizing:'border-box'
});
const surface:React.CSSProperties = {background:c.surface,border:'2px solid '+c.border,borderRadius:theme.layout.cardRadius};
const Label:React.FC<{children:React.ReactNode; color?:string; size?:number}> = ({children,color=c.text,size=36}) =>
  <div style={{fontSize:size,fontWeight:600,lineHeight:1.18,textAlign:'center',color}}>{children}</div>;

function Reveal({t,start,children}:{t:number;start:number;children:React.ReactNode}) {
  const p=appear(t,start);
  return <div style={{opacity:p,transform:'translateY('+((1-p)*14)+'px)',width:'100%',height:'100%'}}>{children}</div>;
}
function Glyph({kind,t,tone='blue',size=74}:{kind:Icon;t?:number;tone?:Tone;size?:number}) {
  const Component=courseIcons[kind];
  return <Component size={size} strokeWidth={theme.icon.strokeWidth} color={palette[tone][0]}/>;
}

// Purpose-built technical illustrations. Each animation represents a changing diagram state.
function Illustration({kind,t,tone='blue'}:{kind:Art;t:number;tone?:Tone}) {
  const [ink,tint]=palette[tone], progress=clamp(t/1.7);
  const line=(x1:number,y1:number,x2:number,y2:number,key:string|number)=> <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth="4" strokeLinecap="round"/>;
  const box=(x:number,y:number,w:number,h:number,key:string|number,fill=tint)=> <rect key={key} x={x} y={y} width={w} height={h} rx="9" fill={fill} stroke={ink} strokeWidth="2.5"/>;
  const dot=(x:number,y:number,key:string|number)=> <circle key={key} cx={x} cy={y} r="8" fill={ink}/>;
  let body:React.ReactNode;
  switch(kind){
    case 'speed': {
      const a=Math.PI*(1-progress*.82);
      body=<><path d="M43 126 A97 97 0 0 1 237 126" stroke={tint} strokeWidth="18" fill="none" strokeLinecap="round"/><path d="M43 126 A97 97 0 0 1 237 126" stroke={ink} strokeWidth="11" fill="none" pathLength="1" strokeDasharray={progress+' 1'} strokeLinecap="round"/>{line(140,126,140+73*Math.cos(a),126-73*Math.sin(a),'needle')}{dot(140,126,'hub')}</>;
      break;
    }
    case 'editor': case 'terminal': case 'browser':
      body=<>{box(16,18,248,136,'window','#FFFFFF')}{line(16,47,264,47,'bar')}{[34,52,70].map((x,i)=><circle key={x} cx={x} cy="32" r="4" fill={i===0?ink:c.strongConnector}/>)}{kind==='browser' ? <>{box(34,61,72,75,'side')}{box(119,61,126,26,'top')}{box(119,97,126,39,'body')}</> : [0,1,2,3].map(i=><rect key={i} x={35+(i%2)*20} y={65+i*20} width={([126,170,104,146][i])*appear(progress*2,i*.16,.35)} height="7" rx="3.5" fill={i%2?c.strongConnector:ink}/>)} </>;
      break;
    case 'memory': case 'heap':
      body=<>{Array.from({length:8},(_,i)=>box(46+(i%4)*49,28+Math.floor(i/4)*54,42,44,i,i<5?tint:'#FFFFFF'))}{kind==='memory'?<g transform="translate(186 75)"><path d="M0 0 L34 12 V39 Q34 60 0 74 Q-34 60 -34 39 V12 Z" fill="#FFFFFF" stroke={ink} strokeWidth="4"/><path d="M-15 36 L-4 47 L16 25" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round"/></g>:null}</>;
      break;
    case 'tree':
      body=<>{[57,140,223].map((x,i)=>line(140,48,x,105,i))}{box(105,10,70,40,'p')}{[22,105,188].map((x,i)=><g key={x} opacity={appear(progress*2,.15+i*.25,.5)}>{box(x,105,70,40,i)}{dot(x+35,125,'d')}</g>)}</>;
      break;
    case 'inputs':
      body=<>{[38,80,122].map((y,i)=><g key={y}>{box(12,y-12,44,24,i)}{line(56,y,119,80,'l'+i)}{dot(56+63*progress,y+(80-y)*progress,'d'+i)}</g>)}{box(119,49,77,62,'validation')}{line(196,80,250,80,'out')}{dot(250,80,'result')}<path d="M138 78 L151 91 L180 66" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round"/></>;
      break;
    case 'states':
      body=<>{line(67,50,210,50,'a')}{line(67,50,140,128,'b')}{line(210,50,140,128,'c')}{[[67,50],[210,50],[140,128]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="26" fill={i===Math.min(2,Math.floor(progress*3))?ink:tint} stroke={ink} strokeWidth="3"/></g>)}</>;
      break;
    case 'generate': case 'flow':
      body=<>{box(10,55,63,60,'source')}{line(73,85,111,85,'a')}{box(111,46,63,78,'compiler')}{line(174,85,225,85,'b')}{box(225,35,44,37,'one')}{box(225,98,44,37,'two')}{dot(73+38*progress,85,'packet')}{[65,78,91].map(y=>line(126,y,159,y,y))}</>;
      break;
  }
  return <svg width="280" height="170" viewBox="0 0 280 170" aria-hidden>{body}</svg>;
}

function Node({item,x,y,w=320,h=215,t=10,start=0,active=false}:{item:Item;x:number;y:number;w?:number;h?:number;t?:number;start?:number;active?:boolean}) {
  const tone=item.tone??'blue', [ink,tint]=palette[tone];
  return <div style={pos(x,y,w,h)}><Reveal t={t} start={start}>
    <div style={{...surface,height:'100%',boxSizing:'border-box',borderColor:active?ink:c.border,background:active?tint:c.surface,
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:18,padding:20}}>
      {item.art?<Illustration kind={item.art} tone={tone} t={Math.max(0,t-start)}/>:<div style={{background:tint,borderRadius:18,width:92,height:92,display:'grid',placeItems:'center'}}><Glyph kind={item.icon} tone={tone} size={58}/></div>}
      <Label size={w<270?28:34}>{item.label}</Label>
      {item.detail&&<Label color={c.strongSecondaryText} size={26}>{item.detail}</Label>}
    </div>
  </Reveal></div>;
}

function Wire({a,b,t=10,start=0,tone='neutral',dotted=false,packet=false}:{a:[number,number];b:[number,number];t?:number;start?:number;tone?:Tone;dotted?:boolean;packet?:boolean}) {
  const p=appear(t,start,.65), [ink]=palette[tone];
  const x=a[0]+(b[0]-a[0])*p,y=a[1]+(b[1]-a[1])*p;
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  const f=clamp((t-start-.5)/1.5);
  return <svg style={{position:'absolute',inset:0,pointerEvents:'none'}} width={1920} height={1080}>
    <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={ink} strokeWidth="4" strokeDasharray={dotted?'10 10':undefined} opacity={p}/>
    <path d="M-14 -8 L0 0 L-14 8" transform={'translate('+x+' '+y+') rotate('+angle+')'} stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={p}/>
    {packet&&t>=start+.5&&f<1&&<circle cx={a[0]+(b[0]-a[0])*f} cy={a[1]+(b[1]-a[1])*f} r="10" fill={ink} stroke="white" strokeWidth="3"/>}
  </svg>;
}
const item=(label:string,icon:Icon,tone:Tone='blue',art?:Art,detail?:string):Item=>({label,icon,tone,art,detail});
const goals=[item('Performance','performance','blue','speed'),item('Memory Safety','memorySafety','green','memory'),item('Easy Testing','testing','purple','inputs'),item('Developer Experience','programming','red','editor')];
const languages=['C','C++','Java','Python','JavaScript','Go','Rust'];
const learning=[item('How Programming Languages Work','programming','blue','editor'),item('Memory Management','memory','green','memory'),item('Compilers','compiler','blue','generate'),item('Ownership','ownership','red'),item('Typed Effects','typedEffects','purple'),item('Concurrency','concurrency','purple','tree')];
const useCases=[item('CLI Tools','cli','blue','terminal'),item('Backend Services','backend','blue','tree'),item('HTTP Servers','networking','blue','flow'),item('Data Processing','dataStructures','purple','inputs'),item('Native UI','desktopApplications','green','browser'),item('WebAssembly Applications','webAssembly','red','browser')];
const advanced=[item('Structured Concurrency','concurrency','purple','tree'),item('Property-based Testing','testing','green','inputs'),item('Model Checking','verification','blue','states'),item('Compile-time Code Generation','compilation','red','generate')];
function Grid({items,t,start=0,step=.65,cols=3,y=610,h=320,w=500,gap=36}:{items:Item[];t:number;start?:number;step?:number;cols?:number;y?:number;h?:number;w?:number;gap?:number}) {
  const rows=Math.ceil(items.length/cols);
  return <>{items.map((it,i)=>{
    const row=Math.floor(i/cols), n=Math.min(cols,items.length-row*cols), j=i%cols;
    return <Node key={it.label} item={it} x={960+(j-(n-1)/2)*(w+gap)} y={y+(row-(rows-1)/2)*(h+gap)} w={w} h={h} t={t} start={start+i*step}/>;
  })}</>;
}
function Heading({children}:{children:React.ReactNode}) {
  return <div style={{position:'absolute',left:theme.layout.safeArea.horizontal,top:theme.layout.safeArea.vertical,...theme.typography.heading,maxWidth:1728}}>{children}</div>;
}
function CenterText({title,sub,t=10,start=0,y=555,tone='red'}:{title:string;sub?:string;t?:number;start?:number;y?:number;tone?:Tone}) {
  return <div style={pos(960,y,1580,360)}><Reveal t={t} start={start}><div style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:24}}>
    <div style={{fontSize:156,fontWeight:700,letterSpacing:-6,color:palette[tone][0],lineHeight:1.05}}>{title}</div>
    {sub&&<Label size={50} color={c.strongSecondaryText}>{sub}</Label>}
  </div></Reveal></div>;
}
function LanguageRow({t,start=0,y=570,compact=false}:{t:number;start?:number;y?:number;compact?:boolean}) {
  const w=compact?206:390,h=compact?128:220;
  return <>{languages.map((name,i)=>{
    const col=compact?i:i%4,row=compact?0:Math.floor(i/4),count=compact?7:row===0?4:3;
    return <div key={name} style={pos(960+(col-(count-1)/2)*(w+24),y+(compact?0:(row-.5)*(h+24)),w,h)}><Reveal t={t} start={start+i*(compact?.12:1.04)}>
      <div style={{...surface,height:'100%',display:'grid',placeItems:'center',boxSizing:'border-box',fontFamily:theme.typography.mono,fontSize:compact?30:49,fontWeight:700,color:i===6?c.accent:c.technicalText}}>{name}</div>
    </Reveal></div>;
  })}</>;
}
function Hub({items,center,t,start=0,step=1}:{items:Item[];center:Item;t:number;start?:number;step?:number}) {
  const coords:[[number,number],[number,number],[number,number],[number,number]]=[[450,390],[1470,390],[450,795],[1470,795]];
  return <>{items.map((it,i)=>{
    const [x,y]=coords[i], from:[number,number]=[x+(x<960?210:-210),y],to:[number,number]=[960+(x<960?-170:170),y<590?540:650];
    return <Wire key={it.label} a={from} b={to} t={t} start={start+i*step+.2} tone={it.tone} packet/>;
  })}<Node item={center} x={960} y={595} w={340} h={245} t={t} start={start}/>
  {items.map((it,i)=><Node key={it.label} item={it} x={coords[i][0]} y={coords[i][1]} w={420} h={285} t={t} start={start+i*step}/>)}</>;
}
function Roadmap({items,t,start=0,step=1,y=600}:{items:Item[];t:number;start?:number;step?:number;y?:number}) {
  const w=items.length>4?235:items.length===4?365:440,gap=items.length>4?42:items.length===4?65:100;
  const xs=items.map((_,i)=>960+(i-(items.length-1)/2)*(w+gap));
  return <>{items.slice(1).map((it,i)=><Wire key={it.label} a={[xs[i]+w/2,y]} b={[xs[i+1]-w/2,y]} t={t} start={start+(i+1)*step} packet tone="red"/>)}{items.map((it,i)=><Node key={it.label} item={it} x={xs[i]} y={y} w={w} h={245} t={t} start={start+i*step} active={it.label==='Pre-Alpha'||(items[0].label!=='Pre-Alpha'&&t>=start+i*step&&t<start+(i+1)*step)}/>)}</>;
}

function CourseTopics({t,y=320}:{t:number;y?:number}) {
  const labels=['Languages','Memory','Compilers','Ownership','Typed Effects','Concurrency'];
  return <div style={pos(960,y,1728,126)}><div style={{display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:20,height:'100%'}}>
    {learning.map((it,i)=><Reveal key={it.label} t={t} start={i*.1}><div style={{...surface,height:'100%',boxSizing:'border-box',display:'flex',flexDirection:'column',gap:9,alignItems:'center',justifyContent:'center'}}><Glyph kind={it.icon} tone={it.tone} size={42}/><Label size={26}>{labels[i]}</Label></div></Reveal>)}
  </div></div>;
}

function PartScene({index}:{index:number}) {
  const frame=useCurrentFrame();
  const source=scenes[index], t=(frame+source.from)/30-source.start;
  const b=source.beats.reduce((n,beat,i)=>t>=beat[0]?i:n,0);
  const s=source.beats[b][0], dt=Math.max(0,t-s);
  let title:string=source.title, visual:React.ReactNode;
  switch(index){
    case 0:
      if(b===0){
        visual=<><div style={pos(960,290,280,170)}><Illustration kind="editor" tone="blue" t={t}/></div><LanguageRow t={t} start={1.2} y={650}/></>;
      }else if(b===1){
        visual=<><LanguageRow t={dt+1.5} y={360} compact/>{[[-1,'Strengths','green'],[1,'Limitations','amber']].map(([side,label,tone])=><React.Fragment key={label}><Wire a={[960,425]} b={[960+Number(side)*370,620]} t={dt} tone={tone as Tone}/><Node item={item(String(label),side===-1?'performance':'limitations',tone as Tone)} x={960+Number(side)*370} y={747} w={520} h={250} t={dt} start={.35}/></React.Fragment>)}</>;
      }else {
        visual=<Grid items={[goals[0],goals[3],goals[1]]} t={dt} start={0} step={2.05} w={500} h={380}/>;
      }break;
    case 1:
      if(b===0) {
        title='One Programming Language?';
        visual=<Hub items={[{...goals[0],label:'High Performance'},goals[1],goals[2],goals[3]]} center={item('One Language?','programming','red')} t={dt} step={1.25}/>;
      }else if(b===1){title='Introducing Blood';visual=<CenterText title="Blood" sub="Programming Language" t={dt}/>;}
      else if(b===2){title='Learning Roadmap';visual=<Roadmap items={[item('Basics','programming','blue'),item('Core Concepts','memory','green'),item('Advanced Topics','typedEffects','purple')]} t={dt} step={1.7}/>;}
      else {title='What is Blood?';visual=<CenterText title="Blood" sub="Programming Language" t={dt}/>;}break;
    case 2:
      if(b===0){visual=<><Node item={item('Blood','programming','red')} x={960} y={340} w={400} h={185} t={dt}/>{[item('Open Source','openSource'),item('General Purpose','desktopApplications','green'),item('Systems Programming','compiler','purple')].map((it,i)=><React.Fragment key={it.label}><Wire a={[960,433]} b={[440+i*520,655]} t={dt} start={.4+i*.6}/><Node item={it} x={440+i*520} y={785} w={440} h={260} t={dt} start={.5+i*.6}/></React.Fragment>)}</>;}
      else if(b===1){title='The Team Behind Blood';visual=<><Node item={item('Anomaly','dependencies','neutral')} x={960} y={340} w={450} h={215} t={dt}/>{['Blood','OpenCode'].map((label,i)=><React.Fragment key={label}><Wire a={[960,448]} b={[560+i*800,665]} t={dt} start={.7+i*.5} tone={i?'blue':'red'} packet/><Node item={item(label,'programming',i?'blue':'red')} x={560+i*800} y={775} w={480} h={220} t={dt} start={.8+i*.5}/></React.Fragment>)}</>;}
      else if(b===2){title='Public Pre-Alpha Release';visual=<><div style={pos(960,635,1460,4)}><div style={{background:c.strongConnector,height:4}}/></div><div style={pos(960,635,30,30)}><div style={{width:30,height:30,borderRadius:30,background:c.accent,border:'5px solid white',boxSizing:'border-box'}}/></div><div style={pos(960,435,1100,170)}><Reveal t={dt} start={0}><Label size={84} color={c.accent}>December 2026</Label></Reveal></div><div style={pos(960,760,1000,130)}><Reveal t={dt} start={.7}><Label size={48}>First Public Pre-Alpha Release</Label></Reveal></div></>;}
      else{title='Blood’s Design Goals';visual=<Hub items={[goals[0],goals[1],{...goals[3],label:'Easy Development'},goals[2]]} center={item('Software Application','desktopApplications','red')} t={dt} step={1.7}/>;}break;
    case 3:{
      title=b>=2?'Native Code and WebAssembly':'Compiled Programming Language';
      const hasNative=b>=1,hasWasm=b>=2,hasBrowser=b>=3, branchY=hasWasm?415:610;
      const nativeT=t-source.beats[1]![0],wasmT=t-source.beats[2]![0];
      visual=<><Node item={item('Blood Source Code','compilation','red','editor')} x={280} y={610} w={330} h={300} t={t}/>{hasNative&&<><Wire a={[445,610]} b={[535,610]} t={nativeT} packet tone="red"/><Node item={item('Compiler','compiler','purple')} x={680} y={610} w={290} h={235} t={nativeT} start={.4}/><Wire a={[825,610]} b={[960,branchY]} t={nativeT} start={2} packet tone="blue"/><Node item={item('Native Machine Code','compilation','blue')} x={1135} y={branchY} w={350} h={235} t={nativeT} start={2.4}/><Wire a={[1310,branchY]} b={[1420,branchY]} t={nativeT} start={4.5} packet tone="green"/><Node item={item('CPU Execution','compiler','green')} x={1600} y={branchY} w={360} h={235} t={nativeT} start={4.9}/></>}{hasWasm&&<><Wire a={[825,610]} b={[960,805]} t={wasmT} tone="purple" packet/><Node item={item('WebAssembly (Wasm)','webAssembly','purple')} x={1135} y={805} w={350} h={235} t={wasmT} start={.3}/></>}{hasBrowser&&<><Wire a={[1310,805]} b={[1420,805]} t={dt} tone="purple" packet/><Node item={item('Browser Application','webAssembly','purple','browser')} x={1600} y={805} w={360} h={310} t={dt} start={.35}/></>}</>;
      break;
    }
    case 4:
      if(b===0){visual=<><Heap x={960} y={605} t={dt}/></>;}
      else if(b===1){title='Garbage Collection';visual=<><div style={pos(960,260,1100,100)}><Label size={48}>Java and Go</Label></div><Heap x={850} y={605} t={dt} collect/><Wire a={[1260,610]} b={[1435,610]} t={dt} start={1.5} tone="green" packet/><Node item={item('Garbage Collector','garbageCollection','green')} x={1600} y={610} w={330} h={235} t={dt} start={1.3}/></>;}
      else{title='Memory Management in Blood';visual=<><div style={pos(490,300,680,80)}><Label color={c.strongSecondaryText} size={44}>Traditional GC</Label></div><div style={pos(1430,300,680,80)}><Label size={44} color={c.accent}>Blood</Label></div><Heap x={490} y={560} t={dt+5} collect small/><Heap x={1430} y={560} t={dt} small/><div style={pos(1430,870,760,100)}><Reveal t={dt} start={.3}><Label size={40} color={c.accent}>No Traditional Garbage Collector</Label></Reveal></div></>;}break;
    case 5:
      if(b===2){title='Ownership, Borrowing and Lifetimes';visual=<Roadmap items={[item('Ownership','ownership','red'),item('Borrowing','borrowing','blue'),item('Lifetimes','executionTime','green')]} t={dt} step={1.1}/>;}
      else{visual=<><Node item={item('Owner','ownership','red')} x={400} y={530} w={330} h={215} t={t}/><Node item={item('Memory Value','memory','green','memory')} x={960} y={530} w={400} h={290} t={t}/><Node item={item('Borrower','borrowing','blue')} x={1520} y={530} w={330} h={215} t={t} start={1.2}/><Wire a={[565,530]} b={[760,530]} t={t} tone="red"/><Wire a={[1355,530]} b={[1160,530]} t={t} start={1.4} tone="blue" dotted/>{b===1&&<><Node item={item('Compiler','compiler','purple')} x={960} y={270} w={310} h={175} t={dt}/><div style={pos(960,745,1500,70)}><Label size={42}>{dt<3?'Who owns the value?':dt<6?'Who can access it?':'How long is access valid?'}</Label></div><Lifetime t={dt-5.5}/></>}</>;}break;
    case 6:
      if(b<=1){visual=<><Node item={item('Function','functions','red')} x={960} y={610} w={410} h={270} t={t}/>{b===1&&<><Node item={item('Input','dataStructures')} x={420} y={610} w={310} h={210} t={dt}/><Node item={item('Output','packages','green')} x={1500} y={610} w={310} h={210} t={dt} start={.8}/><Wire a={[575,610]} b={[755,610]} t={dt} packet/><Wire a={[1165,610]} b={[1345,610]} t={dt} start={.8} packet/></>}{b===0&&<div style={pos(1570,610,340,270)}><div style={{...surface,borderStyle:'dashed',height:'100%',display:'grid',placeItems:'center'}}><Label color={c.strongSecondaryText}>Dependencies</Label></div></div>}</>;}
      else if(b===2){visual=<Hub center={item('Function','functions','red')} items={[item('Database','database'),item('File System','fileSystem','green'),item('Network','networking','purple'),item('External Services','backend')]} t={dt} step={1.8}/>;}
      else {title='Typed Effects';visual=<><Signature t={t-source.beats[3]![0]}/>{b===4&&<><Wire a={[1060,590]} b={[1270,590]} t={dt} packet tone="purple"/><div style={pos(1510,383,450,75)}><Label size={42}>Testing</Label></div><Node item={item('Normal Case','verification','green')} x={1510} y={535} w={450} h={200} t={dt}/><Node item={item('Error Case','errorHandling','amber')} x={1510} y={790} w={450} h={200} t={dt} start={1.4}/></>}</>;}break;
    case 7: visual=<Grid items={advanced} t={dt} step={2.3} cols={2} w={740} h={340} gap={36} y={605}/>;break;
    case 8:
      title=b===0?'Blood Compiler': 'Self-Hosting Compiler';
      visual=<><div style={pos(960,260,1200,60)}><Label size={32} color={c.strongSecondaryText}>Building the compiler</Label></div><Node item={item('Blood Compiler Source Code','compilation','red','editor')} x={430} y={470} w={430} h={290} t={t}/><Wire a={[645,470]} b={[795,470]} t={t} start={.6} packet tone="red"/><Node item={item('Compiler Build','configuration','purple')} x={960} y={470} w={330} h={235} t={t} start={1.2}/><Wire a={[1125,470]} b={[1275,470]} t={t} start={2.2} packet tone="purple"/><Node item={item('Blood Compiler','compiler','red')} x={1490} y={470} w={430} h={235} t={t} start={2.5} active={b>=1}/>{b===2&&<><div style={pos(960,674,1200,60)}><Label size={32} color={c.strongSecondaryText}>Compiling an application</Label></div><Node item={item('Blood Application Source','compilation','red')} x={430} y={840} w={430} h={210} t={dt}/><Wire a={[645,840]} b={[795,840]} t={dt} start={.5} packet tone="red"/><Node item={item('Blood Compiler','compiler','red')} x={960} y={840} w={330} h={210} t={dt} start={.8}/><Wire a={[1125,840]} b={[1275,840]} t={dt} start={2.6} packet tone="green"/><Node item={item('Compiled Output','packages','green')} x={1490} y={840} w={430} h={210} t={dt} start={3}/></>}</>;
      break;
    case 9:
      if(b===0){visual=<div style={pos(960,550,800,480)}><Reveal t={dt} start={0}><div style={{...surface,height:'100%',display:'grid',placeItems:'center'}}><Glyph kind="desktopApplications" size={230} tone="red"/></div></Reveal></div>;}
      else {title='Areas to Explore';visual=<Grid items={useCases} t={dt} step={1.8} cols={3} w={500} h={330} gap={36} y={610}/>;}break;
    case 10:
      if(b===0){title='Important to Understand';visual=<Node item={item('Blood','limitations','amber',undefined,'Development stage')} x={960} y={600} w={780} h={380} t={dt} active/>;}
      else if(b<=2){title=b===1?'Software Maturity Lifecycle':'Early Development';visual=<Roadmap items={[item('Pre-Alpha','configuration','amber'),item('Alpha','configuration','neutral'),item('Beta','testing','neutral'),item('Stable','verification','neutral')]} t={dt} step={.24} />;}
      else if(b===3){title='Pre-Alpha: Evolving Components';visual=<Grid items={[item('Syntax','programming','amber','editor'),item('Compiler','compiler','amber','generate'),item('Standard Library','packages','amber')]} t={dt} step={1.05} w={500} h={350}/>;}
      else if(b===4){title='Known Limitations in Memory Safety Checks';visual=<Node item={item('Memory Safety Checks','limitations','amber','memory')} x={960} y={590} w={750} h={440} t={dt} active/>;}
      else {title='Pre-Alpha: Areas to Explore';visual=<Grid items={[item('Learning','programming','blue','editor'),item('Experimentation','testing','purple','inputs'),item('Prototyping','desktopApplications','green','browser')]} t={dt} step={1.2} w={500} h={350}/>;}break;
    case 11:
      if(b===0){visual=<Node item={item('Syntax','programming','red','editor')} x={960} y={600} w={720} h={450} t={dt}/>;}
      else if(b===1){visual=<Grid items={learning} t={dt} step={2.25} cols={3} w={500} h={330} gap={36} y={610}/>;}
      else {title='Course Roadmap and Language Comparison';visual=<><CourseTopics t={dt} y={280}/><LanguageRow t={dt+1.5} y={460} compact/><div style={pos(960,592,380,92)}><Reveal t={dt} start={.3}><div style={{...surface,height:'100%',display:'grid',placeItems:'center',borderColor:c.accent,background:c.accentBackground}}><Label size={42} color={c.accent}>Blood</Label></div></Reveal></div><Grid items={[item('Strengths','performance','green'),item('Limitations','limitations','amber'),item('Trade-offs','dataStructures','purple')]} t={dt} start={1} step={.8} w={500} h={220} y={850}/></>;}break;
    case 12:
      if(dt<5.3){title='Blood';visual=<><LanguageRow t={dt+1.6} y={350} compact/><CenterText title="Blood" sub="Programming Language" t={dt} y={695}/></>;}
      else if(dt<10.3){title='Why Do We Need Another Programming Language?';visual=<Hub items={goals} center={item('Blood','programming','red')} t={dt-5.3} step={.6}/>;}
      else if(dt<14.1){title='What Problems Does Blood Try to Solve?';visual=<Grid items={[goals[0],goals[1],goals[2]]} t={dt-10.3} step={.45} w={500} h={380}/>;}
      else{title='Why Blood?';visual=<div style={pos(960,590,1200,440)}><Reveal t={dt-14.1} start={0}><div style={{...surface,height:'100%',display:'flex',alignItems:'center',justifyContent:'center',gap:50}}><Glyph kind="programming" size={125} tone="red"/><Label color={c.accent} size={100}>Blood</Label></div></Reveal></div>;}break;
    default: visual=null;
  }
  return <AbsoluteFill style={{background:c.background,color:c.text,fontFamily:theme.typography.sans,overflow:'hidden'}}>
    <Heading>{title}</Heading>{visual}
  </AbsoluteFill>;
}

function Heap({x,y,t,collect=false,small=false}:{x:number;y:number;t:number;collect?:boolean;small?:boolean}) {
  const w=small?720:820, h=small?330:400, reclaim=collect&&t>3.5;
  return <div style={pos(x,y,w,h)}><div style={{...surface,height:'100%',display:'flex',flexDirection:'column',padding:30,boxSizing:'border-box',gap:28,justifyContent:'center'}}>
    <Label size={40}>Memory Heap</Label>
    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}}>
      {Array.from({length:8},(_,i)=>{
        const occupied=i<5&&!(reclaim&&i===3),target=collect&&i===3&&!reclaim;
        return <div key={i} style={{height:72,display:'grid',placeItems:'center',borderRadius:10,border:'2px solid '+(target?c.warningText:occupied?c.technicalText:c.strongConnector),background:target?c.warningBackground:occupied?c.technicalBackground:'#fff',fontWeight:600,fontSize:23,color:target?c.warningText:occupied?c.technicalText:c.strongSecondaryText}}>{target?'Unreachable':occupied?'Object '+(i+1):'Free'}</div>;
      })}
    </div>
    <Label size={26} color={collect?c.successText:c.strongSecondaryText}>{collect?(reclaim?'Unreachable object reclaimed':'Identifying unreachable memory'):'Allocated and available blocks'}</Label>
  </div></div>;
}
function Lifetime({t}:{t:number}){
  return <div style={pos(960,900,1200,150)}><Reveal t={t} start={0}><div style={{position:'relative',height:'100%',padding:'12px 40px',boxSizing:'border-box'}}>
    <div style={{height:54,borderRadius:12,background:c.successBackground,border:'3px solid '+c.successText,display:'grid',placeItems:'center',color:c.successText,fontSize:28,fontWeight:600}}>Value lifetime</div>
    <div style={{margin:'14px auto 0',width:'64%',height:42,borderRadius:9,background:c.technicalBackground,border:'2px solid '+c.technicalText,display:'grid',placeItems:'center',fontSize:26,fontWeight:600,color:c.technicalText}}>Permitted access period</div>
  </div></Reveal></div>;
}
function Signature({t}:{t:number}){
  return <div style={pos(610,605,900,660)}><Reveal t={t} start={0}><div style={{...surface,boxSizing:'border-box',height:'100%',padding:34,display:'flex',flexDirection:'column',gap:24}}>
    <div style={{display:'flex',alignItems:'center',gap:18}}><Glyph kind="functions" tone="red" size={66}/><div style={{fontSize:44,fontWeight:700}}>Function Signature</div></div>
    <div style={{height:2,background:c.border}}/>
    <div style={{padding:24,background:c.technicalBackground,borderRadius:14}}><Label color={c.technicalText} size={36}>Required Services</Label><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginTop:20}}>{[item('Database','database'),item('File System','fileSystem'),item('Network','networking'),item('External Services','backend')].map((it,i)=><div key={it.label} style={{display:'flex',alignItems:'center',gap:12,opacity:appear(t,.5+i*.32),fontSize:28,fontWeight:600,color:c.technicalText}}><Glyph kind={it.icon} size={36}/>{it.label}</div>)}</div></div>
    <div style={{padding:25,background:c.warningBackground,borderRadius:14,opacity:appear(t,2.1)}}><Label size={36} color={c.warningText}>Typed Errors</Label><div style={{display:'flex',justifyContent:'center',gap:14,alignItems:'center',fontSize:28,color:c.warningText,marginTop:20}}><Glyph kind="errorHandling" tone="amber" size={42}/>Declared error possibilities</div></div>
  </div></Reveal></div>;
}
export const BloodPart01:React.FC=()=> <AbsoluteFill>{scenes.map((scene,index)=><Sequence key={scene.id} from={scene.from} durationInFrames={scene.to-scene.from} name={scene.title}><PartScene index={index}/></Sequence>)}</AbsoluteFill>;



