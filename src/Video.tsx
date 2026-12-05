import React from "react";
import {AbsoluteFill,Sequence,Audio,staticFile,interpolate,spring,useCurrentFrame,useVideoConfig} from "remotion";
import {narrationDurations} from "./narrationDurations";
import {narrationWords} from "./narrationWords";
import {videos} from "./videoData";
import {MoneyLeakVisual} from "./MoneyLeakVisual";
type Word={text:string;start:number;end:number};
const Caption:React.FC<{words:readonly Word[];frame:number;fps:number}> = ({words,frame,fps})=>{
 const t=frame/fps; const active=words.find(w=>t>=w.start&&t<w.end);
 return <div style={{minHeight:88,display:"flex",justifyContent:"center",alignItems:"center",fontSize:54,lineHeight:1.08,fontWeight:950,textAlign:"center",color:"#ffd43b",textShadow:"0 0 24px #ffd43b88"}}>
 {active&&<span key={active.start} style={{padding:"8px 16px"}}>{active.text}</span>}</div>;
};
const Scene:React.FC<{data:any;index:number;words:readonly Word[]}> = ({data,index,words})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:85}});
 const opacity=Math.min(interpolate(frame,[0,14],[0,1],{extrapolateRight:"clamp"}),interpolate(frame,[durationInFrames-14,durationInFrames],[1,0],{extrapolateLeft:"clamp"}));
 const time=frame/fps;
 const pulse=words.reduce((peak,w)=>Math.max(peak,Math.max(0,1-Math.abs(time-w.start)/.4)),0);
 const zoom=1.01+pulse*.045;
 return <AbsoluteFill style={{background:"#080b16",opacity,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{transform:`scale(${zoom})`,background:"radial-gradient(ellipse at 50% 42%,#26304b 0%,#101526 58%,#070912 100%)"}}/>
  <div style={{position:"absolute",inset:0,opacity:.08,backgroundImage:"linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>
  <div style={{position:"absolute",top:34,left:70,right:70,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
   <div style={{fontSize:23,fontWeight:900,color:"#ffffff99"}}>{String(index+1).padStart(2,"0")} / 10</div>
   <div style={{fontSize:28,fontWeight:950,letterSpacing:3,color:"#ffd43b"}}>OTAK DUIT</div>
  </div>
  <div style={{position:"absolute",top:95,left:100,right:100,textAlign:"center",transform:`translateY(${interpolate(enter,[0,1],[25,0])}px) scale(${interpolate(enter,[0,1],[.96,1])})`}}>
   <div style={{fontSize:25,fontWeight:900,letterSpacing:4,color:data.color,marginBottom:14}}>{data.kicker}</div>
   <div style={{fontSize:data.title.length>19?58:68,fontWeight:950,lineHeight:1.02,letterSpacing:-1,color:"#fff",textShadow:`0 8px 35px ${data.color}66`}}>{data.title}</div>
  </div>
  <div style={{position:"absolute",top:280,left:190,right:190,height:420,transform:`scale(${zoom})`,filter:`drop-shadow(0 20px 35px ${data.color}35)`}}>
   <MoneyLeakVisual index={index} color={data.color} frame={frame}/>
  </div>
  <div style={{position:"absolute",top:735,left:100,right:100,textAlign:"center"}}>
   <div style={{fontSize:25,fontWeight:900,letterSpacing:2,color:data.color,marginBottom:12}}>{data.subtitle}</div>
   <div style={{padding:"14px 25px",minHeight:95,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:24,background:"linear-gradient(135deg,#17233bef,#0b1225ef)",border:`2px solid ${data.color}80`,boxShadow:`0 15px 45px #0009,0 0 25px ${data.color}25`}}>
    <Caption words={words} frame={frame} fps={fps}/>
   </div>
   <div style={{display:"inline-block",marginTop:12,padding:"9px 22px",borderRadius:30,background:data.color,color:"#080b16",fontSize:18,fontWeight:950,letterSpacing:2}}>{data.tag}</div>
  </div>
  <div style={{position:"absolute",bottom:25,left:170,right:170,height:22,display:"flex",alignItems:"center",gap:5}}>
   {Array.from({length:56},(_,i)=>8+Math.abs(Math.sin(frame*.13+i*.72))*24).map((h,i)=><div key={i} style={{flex:1,height:h,borderRadius:8,background:data.color,opacity:.3+Math.abs(Math.sin(frame/8+i))*.65}}/>)}
  </div>
 </AbsoluteFill>;
};
export const Video:React.FC<{videoIndex:number}>=({videoIndex})=>{
 const data=videos[videoIndex]; const durations=narrationDurations[videoIndex]; const words=narrationWords[videoIndex];
 return <AbsoluteFill style={{background:"#080b16"}}>
 {data.scenes.map((scene,index)=>{const from=durations.slice(0,index).reduce((a,b)=>a+b,0);const duration=durations[index];return <Sequence key={index} from={from} durationInFrames={duration}>
 <Audio src={staticFile(`video-${videoIndex+1}-narration-${index+1}.mp3`)} volume={1}/>
 <Audio src={staticFile(`sfx-${index+1}.wav`)} volume={0.10}/>
 <Scene data={scene} index={index} words={words[index] as readonly Word[]}/>
 </Sequence>;})}
 </AbsoluteFill>;
};