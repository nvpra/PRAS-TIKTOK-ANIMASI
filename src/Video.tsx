import React from "react";
import { AbsoluteFill, Sequence, spring, interpolate, useCurrentFrame, useVideoConfig, Audio, staticFile } from "remotion";
import { narrationDurations } from "./narrationDurations";
const scenes = [
{title:"YOUTUBE",subtitle:"PELUANG BESAR DI ERA DIGITAL",color:"#ff1744",icon:"▶",description:"Pernahkah kamu berpikir, bagaimana video bisa membuka peluang besar?"},
{title:"UANG DARI VIDEO?",subtitle:"BUKAN SEKADAR HIBURAN",color:"#00d9ff",icon:"◆",description:"Banyak kreator membangun penghasilan dari karya yang mereka bagikan."},
{title:"PELUANG BESAR",subtitle:"BELAJAR • BERBAGI • BERKARYA",color:"#a855f7",icon:"✦",description:"YouTube memberi ruang untuk berbagi pengetahuan, hiburan, dan kreativitas."},
{title:"TIDAK SEMUDAH ITU",subtitle:"KREATIVITAS + KONSISTENSI",color:"#ffb300",icon:"⚡",description:"Namun, kesuksesan tidak datang begitu saja. Dibutuhkan ide yang kuat, konsistensi, dan kesabaran."},
{title:"JANGAN MENYERAH",subtitle:"BUAT KONTEN BERMANFAAT",color:"#00e676",icon:"🔥",description:"Jangan hanya mengejar penonton. Buatlah konten yang benar-benar berguna."},
{title:"MULAI SEKARANG!",subtitle:"TERUS BERKARYA",color:"#ff1744",icon:"▶",description:"Video pertamamu mungkin sederhana. Yang penting, berani memulai. Terus berkarya bersama PRAS STUDIO."}
];
type SceneData=(typeof scenes)[number];
const Scene:React.FC<{data:SceneData}>=({data})=>{
const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
const enter=spring({frame,fps,config:{damping:14,stiffness:90}});
const zoom=interpolate(frame,[0,durationInFrames],[1,1.18],{extrapolateRight:"clamp"});
const glow=0.42+Math.sin(frame/12)*0.12;
return <AbsoluteFill style={{background:"radial-gradient(circle at 50% 42%, #202344, #080910 75%)",justifyContent:"center",alignItems:"center",padding:70,overflow:"hidden"}}>
<div style={{position:"absolute",width:650,height:650,borderRadius:"50%",background:data.color,filter:"blur(150px)",opacity:glow,transform:`scale(${zoom})`}}/>
<div style={{position:"absolute",inset:35,border:`2px solid ${data.color}55`,borderRadius:34}}/>
<div style={{zIndex:2,textAlign:"center",transform:`translateY(${(1-enter)*100}px) scale(${enter})`}}>
<div style={{fontSize:150,marginBottom:45,color:"#fff",textShadow:`0 0 35px ${data.color}`}}>{data.icon}</div>
<div style={{color:"#fff",fontSize:82,fontWeight:900,lineHeight:1.04,textShadow:`0 0 30px ${data.color}`,letterSpacing:-2}}>{data.title}</div>
<div style={{color:data.color,fontSize:34,fontWeight:800,marginTop:28}}>{data.subtitle}</div>
<div style={{color:"#eee",fontSize:30,marginTop:58,lineHeight:1.5,maxWidth:900}}>{data.description}</div></div>
<div style={{position:"absolute",bottom:105,width:"78%",height:7,background:"#ffffff33",borderRadius:20}}><div style={{width:`${(frame/durationInFrames)*100}%`,height:"100%",background:data.color,borderRadius:20}}/></div>
<div style={{position:"absolute",bottom:48,color:"#ffffff88",fontSize:22,letterSpacing:6,fontWeight:700}}>PRAS STUDIO</div>
</AbsoluteFill>;
};
export const Video:React.FC=()=><AbsoluteFill style={{background:"#080910"}}>
{scenes.map((scene,index)=>{
const from=narrationDurations.slice(0,index).reduce((a,b)=>a+b,0);
const duration=narrationDurations[index];
return <Sequence key={index} from={from} durationInFrames={duration}>
<Audio src={staticFile(`narration-${index+1}.mp3`)} volume={1}/>
<Scene data={scene}/>
</Sequence>;
})}
</AbsoluteFill>;
