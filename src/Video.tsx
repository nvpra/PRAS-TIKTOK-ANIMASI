import React from "react";
import {AbsoluteFill,Sequence,Audio,staticFile,interpolate,spring,useCurrentFrame,useVideoConfig} from "remotion";
import {narrationDurations} from "./narrationDurations";
import {narrationWords} from "./narrationWords";
import {videos} from "./videoData";
import {MoneyLeakVisual} from "./MoneyLeakVisual";
type Word={text:string;start:number;end:number};
const Caption:React.FC<{words:readonly Word[];frame:number;fps:number}>=({words,frame,fps})=>{
 const t=frame/fps; const active=words.find(w=>t>=w.start&&t<w.end);
 const pop=active?spring({frame:frame-Math.round(active.start*fps),fps,config:{damping:10,stiffness:220,mass:.55}}):0;
 return <div style={{height:104,display:"flex",justifyContent:"center",alignItems:"center",fontSize:76,lineHeight:1,fontWeight:950,textAlign:"center",letterSpacing:-1,color:"#ffd43b",textShadow:"0 0 26px #ffd43b88"}}>
 {active&&<span key={active.start} style={{display:"inline-block",padding:"8px 20px",transform:`scale(${.82+pop*.18}) translateY(${(1-pop)*12}px)`,opacity:pop}}>{active.text}</span>}
 </div>;
};
const Scene:React.FC<{data:any;index:number;total:number;words:readonly Word[]}>=({data,index,total,words})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:80}});
 const opacity=Math.min(interpolate(frame,[0,18],[0,1],{extrapolateRight:"clamp"}),interpolate(frame,[durationInFrames-18,durationInFrames],[1,0],{extrapolateLeft:"clamp"}));
 const time=frame/fps;
 const beat=words.reduce((peak,w)=>Math.max(peak,Math.max(0,1-Math.abs(time-w.start)/.34)),0);
 const zoom=1.015+beat*.055+Math.sin(time*.55)*.008;
 const panX=Math.sin(time*.42)*18+beat*7;
 const panY=Math.cos(time*.31)*10-beat*5;
 return <AbsoluteFill style={{background:"#070a13",opacity,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 60% 42%,#25304b 0%,#11182a 52%,#070912 100%)",transform:`translate(${panX}px,${panY}px) scale(${zoom})`}}/>
  <div style={{position:"absolute",inset:0,opacity:.08,backgroundImage:"linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)",backgroundSize:"64px 64px"}}/>
  <div style={{position:"absolute",top:42,left:76,right:76,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:5}}>
   <div style={{fontSize:24,fontWeight:900,color:"#ffffff88",letterSpacing:3}}>OTAK DUIT  /  KEUANGAN CERDAS</div>
   <div style={{fontSize:31,fontWeight:950,letterSpacing:3,color:"#ffd43b",textShadow:"0 0 20px #ffd43b66"}}>OTAK DUIT</div>
  </div>
  <div style={{position:"absolute",left:92,top:210,width:760,zIndex:3,transform:`translateY(${interpolate(enter,[0,1],[28,0])}px)`}}>
   <div style={{fontSize:27,fontWeight:900,letterSpacing:4,color:data.color,marginBottom:26}}>{data.kicker}</div>
   <div style={{fontSize:data.title.length>22?64:78,fontWeight:950,lineHeight:1.04,letterSpacing:-2,color:"#fff",textShadow:`0 8px 35px ${data.color}66`}}>{data.title}</div>
   <div style={{width:170,height:9,borderRadius:9,background:data.color,marginTop:30,boxShadow:`0 0 24px ${data.color}`}}/>
   <div style={{fontSize:28,color:"#d6def0",fontWeight:700,marginTop:30,maxWidth:700,lineHeight:1.35}}>{data.subtitle}</div>
   <div style={{display:"inline-block",marginTop:34,padding:"13px 26px",borderRadius:28,background:data.color,color:"#080b16",fontSize:21,fontWeight:950,letterSpacing:2}}>{data.tag}</div>
  </div>
  <div style={{position:"absolute",right:65,top:145,width:940,height:590,zIndex:2,transform:`translate(${Math.sin(frame*.025)*8+panX*.35}px,${panY*.35}px) scale(${zoom})`,filter:`drop-shadow(0 24px 35px ${data.color}35)`}}>
   <MoneyLeakVisual index={index} color={data.color} frame={frame}/>
  </div>
  <div style={{position:"absolute",left:100,right:100,bottom:105,zIndex:5,display:"flex",justifyContent:"center",alignItems:"center",minHeight:130,borderRadius:28,background:"linear-gradient(135deg,#17233bef,#0b1225ef)",border:`2px solid ${data.color}80`,boxShadow:`0 18px 55px #0009,0 0 28px ${data.color}25`}}>
   <Caption words={words} frame={frame} fps={fps}/>
  </div>
  <div style={{position:"absolute",bottom:38,left:90,right:90,height:25,display:"flex",alignItems:"center",gap:5,zIndex:4}}>
   {Array.from({length:total},(_,i)=><div key={i} style={{height:9,flex:1,borderRadius:8,background:i<=index?data.color:"#ffffff24",boxShadow:i===index?`0 0 14px ${data.color}`:"none"}}/>)}
  </div>
  <div style={{position:"absolute",right:86,bottom:76,color:"#ffffff80",fontSize:18,fontWeight:800,letterSpacing:2,zIndex:4}}>{String(index+1).padStart(2,"0")} / {String(total).padStart(2,"0")}</div>
 </AbsoluteFill>;
};
export const Video:React.FC<{videoIndex:number}>=({videoIndex})=>{
 const data=videos[videoIndex]; const durations=narrationDurations[videoIndex]; const words=narrationWords[videoIndex];
 return <AbsoluteFill style={{background:"#070a13"}}>
 {data.scenes.map((scene,index)=>{
  const from=durations.slice(0,index).reduce((a,b)=>a+b,0); const duration=durations[index];
  return <Sequence key={index} from={from} durationInFrames={duration}>
   <Audio src={staticFile(`video-${videoIndex+1}-narration-${index+1}.mp3`)} volume={1}/>
   <Audio src={staticFile(`sfx-${index+1}.wav`)} volume={0.12}/>
   <Scene data={scene} index={index} total={data.scenes.length} words={words[index] as readonly Word[]}/>
  </Sequence>;
 })}
 </AbsoluteFill>;
};