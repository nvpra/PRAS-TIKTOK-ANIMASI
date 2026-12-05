import React from "react";
import {AbsoluteFill, Sequence, spring, interpolate, useCurrentFrame, useVideoConfig, Audio, staticFile} from "remotion";
import {narrationDurations} from "./narrationDurations";
import {narrationWords} from "./narrationWords";

const scenes = [
 {title:"YOUTUBE",kicker:"DUNIA DIGITAL",subtitle:"PELUANG BESAR DI ERA DIGITAL",color:"#ff3158",icon:"▶",tag:"MULAI DARI SATU VIDEO"},
 {title:"UANG DARI VIDEO?",kicker:"PELUANG KREATOR",subtitle:"KARYA BISA MENGHASILKAN",color:"#27d7ff",icon:"$",tag:"KARYA BISA BERNILAI"},
 {title:"PELUANG BESAR",kicker:"RUANG BERKREASI",subtitle:"BELAJAR • BERBAGI • BERKARYA",color:"#b58aff",icon:"✦",tag:"TEMUKAN IDEMU"},
 {title:"TIDAK SEMUDAH ITU",kicker:"FAKTA DI BALIK LAYAR",subtitle:"KREATIVITAS + KONSISTENSI",color:"#ffc247",icon:"↗",tag:"PROSES BUTUH WAKTU"},
 {title:"JANGAN MENYERAH",kicker:"BANGUN KEPERCAYAAN",subtitle:"BUAT KONTEN BERMANFAAT",color:"#36e69a",icon:"♥",tag:"UTAMAKAN MANFAAT"},
 {title:"MULAI SEKARANG!",kicker:"PESAN UNTUK KAMU",subtitle:"TERUS BERKARYA",color:"#ff3158",icon:"➤",tag:"PRAS STUDIO • CREATE MORE"}
];
type Word={text:string;start:number;end:number};
const Caption:React.FC<{words:readonly Word[];frame:number;fps:number;color:string}> = ({words,frame,fps,color})=>{
 const t=frame/fps;
 let active=words.findIndex(w=>t>=w.start&&t<w.end);
 if(active<0){for(let i=0;i<words.length;i++)if(words[i].start<=t)active=i;}
 const start=Math.max(0,active-2);
 const visible=active<0?[]:words.slice(start,Math.min(words.length,active+3));
 return <div style={{minHeight:154,maxWidth:880,margin:"0 auto",display:"flex",justifyContent:"center",alignContent:"center",alignItems:"center",flexWrap:"wrap",columnGap:12,rowGap:5,fontSize:39,lineHeight:1.22,fontWeight:900,textAlign:"center",letterSpacing:-.7}}>
 {visible.map((w,i)=>{const on=start+i===active;return <span key={start+i} style={{display:"inline-block",padding:on?"7px 13px":"5px 1px",borderRadius:11,color:on?"#080a12":"#fff",background:on?color:"transparent",textShadow:on?"none":"0 3px 14px #000",boxShadow:on?"0 7px 24px #0005":"none"}}>{w.text}</span>;})}
 </div>;
};

// Ilustrasi vektor dibuat langsung di video agar tajam di layar ponsel.
const SceneArt:React.FC<{index:number;color:string}> = ({index,color})=>{
 const common={stroke:color,strokeWidth:10,strokeLinecap:"round" as const,strokeLinejoin:"round" as const,fill:"none"};
 return <svg viewBox="0 0 520 300" width="100%" height="100%" style={{overflow:"visible",filter:`drop-shadow(0 12px 28px ${color}55)`}}>
 {index===0&&<g {...common}><rect x="125" y="45" width="270" height="190" rx="28"/><path d="M220 45l22-28h45l22 28"/><circle cx="260" cy="140" r="62"/><circle cx="260" cy="140" r="32"/><path d="M395 90l60-35v150l-60-35"/></g>}
 {index===1&&<g {...common}><circle cx="260" cy="145" r="100"/><path d="M290 80c-65-25-105 55-48 75 60 20 30 90-35 65"/><path d="M260 25v35M260 230v35M140 145h-35M415 145h-35"/></g>}
 {index===2&&<g {...common}><path d="M260 35c-75 0-115 55-100 120 8 34 35 45 43 78h114c8-33 35-44 43-78 15-65-25-120-100-120z"/><path d="M220 250h80M230 275h60M260 5v20M115 65l25 18M405 65l-25 18"/></g>}
 {index===3&&<g {...common}><path d="M100 240h320M135 240v-48h70v48M225 192v-55h70v55M315 137V75h70v62"/><path d="M145 90l80-45 70 15 95-42"/><path d="M355 18h35v35"/></g>}
 {index===4&&<g {...common}><circle cx="165" cy="105" r="42"/><circle cx="355" cy="105" r="42"/><circle cx="260" cy="75" r="48"/><path d="M75 245c0-55 38-85 90-85s90 30 90 85M265 245c0-55 38-85 90-85s90 30 90 85M165 245c0-70 40-110 95-110s95 40 95 110"/></g>}
 {index===5&&<g {...common}><path d="M260 25c-55 75-110 130-110 185a110 110 0 00220 0c0-55-55-110-110-185z"/><path d="M225 205l25 25 55-65"/></g>}
 </svg>;
};

type SceneData=(typeof scenes)[number];
const Scene:React.FC<{data:SceneData;index:number}> = ({data,index})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:80}});
 const opacity=interpolate(frame,[durationInFrames-10,durationInFrames],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const zoom=interpolate(frame,[0,durationInFrames],[1.05,1.14],{extrapolateRight:"clamp"});
 const bars=Array.from({length:32},(_,i)=>8+Math.abs(Math.sin(frame*.13+i*.8))*30);
 return <AbsoluteFill style={{background:"#080b16",opacity,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{transform:`scale(${zoom})`,background:"radial-gradient(ellipse at 50% 35%,#242b48 0%,#101526 55%,#070912 100%)"}}/>
  <div style={{position:"absolute",inset:0,opacity:.12,backgroundImage:"linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>
  <div style={{position:"absolute",top:65,left:64,right:64,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:4}}>
   <div style={{fontSize:24,fontWeight:950,letterSpacing:4,color:"#fff"}}>PRAS <span style={{color:data.color}}>STUDIO</span></div>
   <div style={{fontSize:20,fontWeight:800,color:"#ffffffaa"}}>{String(index+1).padStart(2,"0")} / 06</div>
  </div>
  <div style={{position:"absolute",top:160,left:65,right:65,textAlign:"center",transform:`translateY(${(1-enter)*35}px)`,opacity:enter,zIndex:2}}>
   <div style={{fontSize:19,fontWeight:900,letterSpacing:4,color:data.color,marginBottom:16}}>{data.kicker}</div>
   <div style={{fontSize:data.title.length>16?62:82,fontWeight:950,lineHeight:1.02,letterSpacing:-2,color:"#fff",textShadow:`0 8px 35px ${data.color}55`}}>{data.title}</div>
   <div style={{width:120,height:7,borderRadius:9,background:data.color,margin:"22px auto 0",boxShadow:`0 0 22px ${data.color}`}}/>
  </div>
  <div style={{position:"absolute",top:500,left:190,width:700,height:390,transform:`translateY(${(1-enter)*55}px) scale(${.94+enter*.06})`,opacity:enter,zIndex:1}}>
   <SceneArt index={index} color={data.color}/>
  </div>
  <div style={{position:"absolute",left:72,right:72,top:930,zIndex:3,textAlign:"center",opacity:enter}}>
   <div style={{fontSize:25,fontWeight:900,letterSpacing:2,color:data.color,marginBottom:20}}>{data.subtitle}</div>
   <div style={{padding:"24px 28px",minHeight:190,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:26,background:"#10182bdc",border:"1px solid #ffffff30",boxShadow:"0 18px 55px #0008"}}>
    <Caption words={narrationWords[index]} frame={frame} fps={fps} color={data.color}/>
   </div>
   <div style={{display:"inline-block",marginTop:22,padding:"12px 22px",borderRadius:30,background:data.color,color:"#080b16",fontSize:18,fontWeight:950,letterSpacing:2}}>{data.tag}</div>
  </div>
  <div style={{position:"absolute",bottom:120,left:70,right:70,height:46,display:"flex",alignItems:"center",gap:5,zIndex:3}}>
   {bars.map((h,i)=><div key={i} style={{flex:1,height:h,borderRadius:8,background:data.color,opacity:.3+Math.abs(Math.sin(frame/8+i))*.65}}/>)}
  </div>
  <div style={{position:"absolute",bottom:76,left:70,right:70,height:6,background:"#ffffff30",borderRadius:9,zIndex:4,overflow:"hidden"}}><div style={{width:`${Math.min(100,frame/durationInFrames*100)}%`,height:"100%",background:data.color}}/></div>
  <div style={{position:"absolute",bottom:30,left:70,right:70,display:"flex",justifyContent:"space-between",color:"#ffffff88",fontSize:16,fontWeight:800,letterSpacing:3,zIndex:3}}><span>IDEA • CERITA • AKSI</span><span>VERTICAL VIDEO</span></div>
 </AbsoluteFill>;
};

export const Video:React.FC=()=> <AbsoluteFill style={{background:"#080b16"}}>
 {scenes.map((scene,index)=>{const from=narrationDurations.slice(0,index).reduce((a,b)=>a+b,0);const duration=narrationDurations[index];return <Sequence key={index} from={from} durationInFrames={duration}><Audio src={staticFile(`narration-${index+1}.mp3`)} volume={1}/><Audio src={staticFile(`sfx-${index+1}.wav`)} volume={0.22}/><Scene data={scene} index={index}/></Sequence>;})}
</AbsoluteFill>;
