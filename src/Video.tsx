import React from "react";
import {
  AbsoluteFill, Sequence, spring, interpolate, useCurrentFrame,
  useVideoConfig, Audio, staticFile
} from "remotion";
import { narrationDurations } from "./narrationDurations";\nimport { narrationWords } from "./narrationWords";

const scenes = [
  { title:"YOUTUBE", kicker:"DUNIA DIGITAL", subtitle:"PELUANG BESAR DI ERA DIGITAL", color:"#ff1744", icon:"▶", description:"Pernahkah kamu berpikir, bagaimana video bisa membuka peluang besar?", tag:"MULAI DARI SATU VIDEO" },
  { title:"UANG DARI VIDEO?", kicker:"PELUANG KREATOR", subtitle:"BUKAN SEKADAR HIBURAN", color:"#00d9ff", icon:"↗", description:"Banyak kreator membangun penghasilan dari karya yang mereka bagikan.", tag:"KARYA BISA BERNILAI" },
  { title:"PELUANG BESAR", kicker:"RUANG BERKREASI", subtitle:"BELAJAR • BERBAGI • BERKARYA", color:"#a855f7", icon:"✦", description:"YouTube memberi ruang untuk berbagi pengetahuan, hiburan, dan kreativitas.", tag:"TEMUKAN IDEMU" },
  { title:"TIDAK SEMUDAH ITU", kicker:"FAKTA DI BALIK LAYAR", subtitle:"KREATIVITAS + KONSISTENSI", color:"#ffb300", icon:"⚡", description:"Namun, kesuksesan tidak datang begitu saja. Dibutuhkan ide yang kuat, konsistensi, dan kesabaran.", tag:"PROSES BUTUH WAKTU" },
  { title:"JANGAN MENYERAH", kicker:"BANGUN KEPERCAYAAN", subtitle:"BUAT KONTEN BERMANFAAT", color:"#00e676", icon:"🔥", description:"Jangan hanya mengejar penonton. Buatlah konten yang benar-benar berguna.", tag:"UTAMAKAN MANFAAT" },
  { title:"MULAI SEKARANG!", kicker:"PESAN UNTUK KAMU", subtitle:"TERUS BERKARYA", color:"#ff1744", icon:"▶", description:"Video pertamamu mungkin sederhana. Yang penting, berani memulai. Terus berkarya bersama PRAS STUDIO.", tag:"PRAS STUDIO • CREATE MORE" }
];
type Word = {text:string; start:number; end:number};
const NarrationCaption:React.FC<{words:readonly Word[];frame:number;fps:number;color:string}> = ({words,frame,fps,color}) => {
  const seconds=frame/fps;
  let active=words.findIndex((word)=>seconds>=word.start && seconds<=word.end);
  if(active<0) {
    for(let i=0;i<words.length;i++){if(words[i].start<=seconds) active=i;}
  }
  const visible=active<0?[]:words.slice(Math.max(0,active-7),active+1);
  return <div style={{minHeight:150,display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:"9px 13px",fontSize:39,lineHeight:1.3,fontWeight:850,textAlign:"center"}}>
    {visible.map((word,i)=>{
      const isActive=Math.max(0,active-7)+i===active;
      return <span key={i} style={{color:isActive?"#080910":"#f5f6ff",background:isActive?color:"transparent",padding:isActive?"5px 12px":"5px 0",borderRadius:10,textShadow:isActive?"none":"0 2px 12px #0008",transform:isActive?"scale(1.06)":"scale(1)",transition:"none"}}>{word.text}</span>;
    })}
  </div>;
};

type SceneData=(typeof scenes)[number];

const Scene:React.FC<{data:SceneData; index:number}> = ({data,index}) => {
  const frame=useCurrentFrame();
  const {fps,durationInFrames}=useVideoConfig();
  const intro=spring({frame,fps,config:{damping:16,stiffness:85}});
  const titleY=interpolate(intro,[0,1],[100,0]);
  const zoom=interpolate(frame,[0,durationInFrames],[1.12,1],{extrapolateRight:"clamp"});
  const pulse=0.5+Math.sin(frame/9)*0.12;
  const exitOpacity=interpolate(frame,[durationInFrames-12,durationInFrames],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const bars=Array.from({length:28},(_,i)=>8+Math.abs(Math.sin(frame*0.12+i*0.8))*38);
  return <AbsoluteFill style={{background:"#070912",overflow:"hidden",opacity:exitOpacity,fontFamily:"Arial, Helvetica, sans-serif"}}>
    <AbsoluteFill style={{transform:`scale(${zoom})`,background:"radial-gradient(ellipse at 50% 38%, #252746 0%, #101322 45%, #070912 100%)"}}/>
    <div style={{position:"absolute",width:850,height:850,borderRadius:"50%",left:"50%",top:"38%",transform:"translate(-50%,-50%)",background:data.color,filter:"blur(180px)",opacity:pulse*0.42}}/>
    <div style={{position:"absolute",inset:0,opacity:0.12,backgroundImage:"linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.16) 1px, transparent 1px)",backgroundSize:"76px 76px"}}/>
    <div style={{position:"absolute",left:"50%",top:"43%",transform:`translate(-50%,-50%) rotate(${Math.sin(frame/24)*8}deg) scale(${0.92+Math.sin(frame/15)*0.06})`,fontSize:330,fontWeight:900,color:data.color,opacity:0.13,textShadow:`0 0 65px ${data.color}`,zIndex:1}}>{data.icon}</div>\n    {Array.from({length:9},(_,i)=><div key={i} style={{position:"absolute",width:18+(i%3)*13,height:18+(i%3)*13,borderRadius:i%2?"50%":"5px",border:`2px solid ${data.color}`,opacity:0.22+(i%3)*0.08,left:`${8+(i*13)%84}%`,top:`${12+(i*19)%75}%`,transform:`translateY(${Math.sin(frame/16+i)*28}px) rotate(${frame*0.7+i*27}deg)`}}/> )}
    <div style={{position:"absolute",top:82,left:72,right:72,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:3}}>
      <div style={{fontSize:23,fontWeight:900,letterSpacing:5,color:"#fff"}}>PRAS <span style={{color:data.color}}>STUDIO</span></div>
      <div style={{fontSize:20,fontWeight:800,color:"#ffffffaa",letterSpacing:3}}>{String(index+1).padStart(2,"0")} / 06</div>
    </div>
    <div style={{position:"absolute",top:220,left:76,right:76,zIndex:2,transform:`translateY(${titleY}px)`,opacity:intro}}>
      <div style={{display:"inline-flex",alignItems:"center",gap:14,padding:"13px 22px",borderRadius:40,border:`1px solid ${data.color}99`,background:"#ffffff0d",color:data.color,fontSize:22,fontWeight:900,letterSpacing:4}}><span style={{width:10,height:10,borderRadius:"50%",background:data.color,boxShadow:`0 0 18px ${data.color}`}}/>{data.kicker}</div>
      <div style={{fontSize:data.title.length>16?72:94,fontWeight:950,lineHeight:0.98,letterSpacing:-3,color:"#fff",marginTop:38,textShadow:`0 8px 40px ${data.color}55`}}>{data.title}</div>
      <div style={{height:8,width:150,background:data.color,borderRadius:8,marginTop:30,boxShadow:`0 0 25px ${data.color}`}}/>
    </div>
    <div style={{position:"absolute",left:76,right:76,top:"52%",zIndex:3,transform:`translateY(${(1-intro)*65}px)`,opacity:intro}}>
      <div style={{fontSize:31,fontWeight:900,color:data.color,letterSpacing:2,lineHeight:1.25}}>{data.subtitle}</div>
      <div style={{marginTop:28,padding:"32px 34px",borderRadius:28,background:"linear-gradient(135deg,#ffffff18,#ffffff08)",border:"1px solid #ffffff26",boxShadow:"0 24px 70px #0007",backdropFilter:"blur(10px)"}}>
        <NarrationCaption words={narrationWords[index]} frame={frame} fps={fps} color={data.color}/>
      </div>
      <div style={{marginTop:28,display:"inline-block",padding:"12px 20px",borderRadius:12,background:data.color,color:"#080910",fontSize:19,fontWeight:950,letterSpacing:2}}>{data.tag}</div>
    </div>
    <div style={{position:"absolute",bottom:160,left:76,right:76,height:62,display:"flex",alignItems:"center",gap:7,zIndex:3}}>
      {bars.map((h,i)=><div key={i} style={{flex:1,height:h,borderRadius:8,background:data.color,opacity:0.3+Math.abs(Math.sin(frame/8+i))*0.7}}/>)}
    </div>
    <div style={{position:"absolute",bottom:92,left:76,right:76,height:7,background:"#ffffff26",borderRadius:9,zIndex:4,overflow:"hidden"}}>
      <div style={{width:`${Math.min(100,frame/durationInFrames*100)}%`,height:"100%",background:data.color,borderRadius:9,boxShadow:`0 0 18px ${data.color}`}}/>
    </div>
    <div style={{position:"absolute",bottom:42,left:76,right:76,display:"flex",justifyContent:"space-between",color:"#ffffff88",fontSize:18,fontWeight:800,letterSpacing:4,zIndex:3}}>
      <span>IDEA • CERITA • AKSI</span><span>VERTICAL VIDEO</span>
    </div>
  </AbsoluteFill>;
};

export const Video:React.FC=()=> <AbsoluteFill style={{background:"#070912"}}>
  {scenes.map((scene,index)=>{
    const from=narrationDurations.slice(0,index).reduce((a,b)=>a+b,0);
    const duration=narrationDurations[index];
    return <Sequence key={index} from={from} durationInFrames={duration}>
      <Audio src={staticFile(`narration-${index+1}.mp3`)} volume={1}/>
      <Scene data={scene} index={index}/>
    </Sequence>;
  })}
</AbsoluteFill>;
