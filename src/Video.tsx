import React from "react";
import {AbsoluteFill, Sequence, Audio, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {narrationDurations} from "./narrationDurations";
import {narrationWords} from "./narrationWords";

const scenes = [
 {title:"GAJI KECIL?", kicker:"BUKAN AKHIR SEGALANYA", subtitle:"MASA DEPAN BISA BERUBAH", color:"#ffd43b", tag:"MULAI DARI SEKARANG"},
 {title:"CATAT PENGELUARAN", kicker:"LANGKAH PERTAMA", subtitle:"JAJAN • ONGKIR • LANGGANAN", color:"#36d6a0", tag:"TEMUKAN KEBOCORAN UANG"},
 {title:"SISIHKAN DI AWAL", kicker:"LANGKAH KEDUA", subtitle:"MULAI DARI 5 PERSEN", color:"#ffc247", tag:"JANGAN TUNGGU SISA"},
 {title:"TAMBAH KEMAMPUAN", kicker:"LANGKAH KETIGA", subtitle:"BELAJAR • BERKARYA • HASILKAN", color:"#58c8ff", tag:"BUKA PELUANG BARU"},
 {title:"HINDARI UTANG KONSUMTIF", kicker:"JAGA PENGHASILANMU", subtitle:"BEDAKAN BUTUH DAN INGIN", color:"#ff718a", tag:"JANGAN TERJEBAK CICILAN"},
 {title:"ATUR UANGMU HARI INI", kicker:"PESAN OTAK DUIT", subtitle:"KEBIASAAN KECIL • DAMPAK BESAR", color:"#ffd43b", tag:"CERDAS MENGELOLA UANG"}
];
type Word={text:string;start:number;end:number};
const Caption:React.FC<{words:readonly Word[];frame:number;fps:number}> = ({words,frame,fps})=>{
 const t=frame/fps; const active=words.find(w=>t>=w.start&&t<w.end);
 return <div style={{minHeight:150,display:"flex",justifyContent:"center",alignItems:"center",fontSize:72,lineHeight:1.08,fontWeight:950,textAlign:"center",letterSpacing:-1,color:"#ffd43b",textShadow:"0 0 26px #ffd43b88"}}>
  {active&&<span key={active.start} style={{display:"inline-block",padding:"8px 16px"}}>{active.text}</span>}
 </div>;
};
const Illustration:React.FC<{index:number;color:string;frame:number}> = ({index,color,frame})=>{
 const bob=Math.sin(frame*.07)*12, pulse=1+Math.sin(frame*.09)*.025;
 const coin=(x:number,y:number,r=66)=><g transform={`translate(${x} ${y}) rotate(${frame*2.5})`}><circle r={r} fill="#f4c542" stroke="#fff0a6" strokeWidth="7"/><text y="17" textAnchor="middle" fontSize={r*.55} fontWeight="900" fill="#654500">Rp</text></g>;
 return <svg viewBox="0 0 900 560" width="100%" height="100%" style={{overflow:"visible"}}>
  <ellipse cx="450" cy="505" rx="320" ry="26" fill={color} opacity=".18"/>
  <g transform={`translate(0 ${bob}) scale(${pulse})`} style={{transformOrigin:"450px 280px"}}>
   {index===0&&<g>
    <rect x="185" y="100" width="530" height="330" rx="42" fill="#182641" stroke={color} strokeWidth="8"/>
    <text x="450" y="175" textAnchor="middle" fontSize="40" fontWeight="900" fill="#fff">PENGHASILAN</text>
    <rect x="245" y="220" width="180" height="145" rx="24" fill="#147c5a"/><text x="335" y="278" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">GAJI</text><text x="335" y="325" textAnchor="middle" fontSize="48" fill="#fff">↓</text>
    <rect x="475" y="220" width="180" height="145" rx="24" fill="#a83d56"/><text x="565" y="278" textAnchor="middle" fontSize="28" fontWeight="900" fill="#fff">HABIS</text><text x="565" y="325" textAnchor="middle" fontSize="48" fill="#fff">?</text>
    {coin(130,145,42)}{coin(770,380,45)}
   </g>}
   {index===1&&<g>
    <rect x="190" y="75" width="520" height="400" rx="34" fill="#17243d" stroke={color} strokeWidth="7"/>
    <text x="450" y="145" textAnchor="middle" fontSize="37" fontWeight="900" fill="#fff">CATAT SEMUA</text>
    {[0,1,2,3].map((n)=><g key={n}><rect x="265" y={185+n*62} width="370" height="43" rx="12" fill="#2a3d5b"/><circle cx="300" cy={206+n*62} r="12" fill={n===3?"#ff718a":"#36d6a0"}/><rect x="335" y={197+n*62} width={120+n*35} height="17" rx="8" fill="#fff" opacity=".8"/><rect x="570" y={197+n*62} width="40" height="17" rx="8" fill={color}/></g>)}
   </g>}
   {index===2&&<g>
    <rect x="270" y="70" width="360" height="400" rx="42" fill="#182641" stroke={color} strokeWidth="8"/>
    <rect x="310" y="115" width="280" height="85" rx="18" fill="#2c405f"/><text x="450" y="170" textAnchor="middle" fontSize="38" fontWeight="900" fill="#fff">GAJI MASUK</text>
    <path d="M450 215v65m-28-25 28 28 28-28" fill="none" stroke="#36d6a0" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="315" y="300" width="270" height="115" rx="22" fill="#147c5a"/><text x="450" y="370" textAnchor="middle" fontSize="38" fontWeight="900" fill="#fff">TABUNGAN</text>
    {coin(165,335,52)}{coin(735,165,48)}
   </g>}
   {index===3&&<g>
    <rect x="210" y="115" width="480" height="300" rx="36" fill="#182641" stroke={color} strokeWidth="8"/>
    <path d="M450 365V190m-75 75 75-75 75 75" stroke={color} strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="450" cy="145" r="35" fill="#ffd43b"/><rect x="285" y="385" width="330" height="45" rx="20" fill="#2c405f"/>
    <text x="450" y="455" textAnchor="middle" fontSize="28" fontWeight="900" fill="#fff">SKILL → PENGHASILAN</text>
   </g>}
   {index===4&&<g>
    <rect x="145" y="90" width="280" height="350" rx="30" fill="#173e35" stroke="#36d6a0" strokeWidth="7"/>
    <text x="285" y="155" textAnchor="middle" fontSize="32" fontWeight="900" fill="#8cffc7">KEBUTUHAN</text>
    <text x="285" y="230" textAnchor="middle" fontSize="28" fill="#fff">Makan</text><text x="285" y="290" textAnchor="middle" fontSize="28" fill="#fff">Tempat tinggal</text><text x="285" y="350" textAnchor="middle" fontSize="28" fill="#fff">Tagihan</text>
    <rect x="475" y="90" width="280" height="350" rx="30" fill="#4a2634" stroke="#ff718a" strokeWidth="7"/>
    <text x="615" y="155" textAnchor="middle" fontSize="32" fontWeight="900" fill="#ff9cad">KEINGINAN</text>
    <text x="615" y="230" textAnchor="middle" fontSize="28" fill="#fff">Gadget</text><text x="615" y="290" textAnchor="middle" fontSize="28" fill="#fff">Belanja</text><text x="615" y="350" textAnchor="middle" fontSize="28" fill="#fff">Cicilan</text>
   </g>}
   {index===5&&<g>
    {[0,1,2,3,4].map((n)=><rect key={n} x={150+n*125} y={395-n*55} width="86" height={85+n*55} rx="14" fill={n===4?"#36d6a0":"#276b84"} stroke="#fff" strokeWidth="4"/>)}
    <path d="M155 315l145-45 120 10 115-105 115-20 100-95" fill="none" stroke="#ffd43b" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M720 60h45v45" fill="none" stroke="#ffd43b" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/>
    {coin(450,125,48)}
   </g>}
  </g>
 </svg>;
};
const Scene:React.FC<{data:(typeof scenes)[number];index:number}> = ({data,index})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:85}});
 const opacity=Math.min(interpolate(frame,[0,14],[0,1],{extrapolateRight:"clamp"}),interpolate(frame,[durationInFrames-14,durationInFrames],[1,0],{extrapolateLeft:"clamp"}));
 const time=frame/fps, words=narrationWords[index] as readonly Word[];
 const pulse=words.reduce((peak,w)=>Math.max(peak,Math.max(0,1-Math.abs(time-w.start)/.38)),0);
 const zoom=1.02+pulse*.075;
 return <AbsoluteFill style={{background:"#080b16",opacity,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{transform:`scale(${zoom})`,background:"radial-gradient(ellipse at 50% 36%,#26304b 0%,#101526 58%,#070912 100%)"}}/>
  <div style={{position:"absolute",inset:0,opacity:.1,backgroundImage:"linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>
  <div style={{position:"absolute",top:70,left:58,right:58,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:5}}>
   <div style={{fontSize:24,fontWeight:900,color:"#ffffff99"}}>{String(index+1).padStart(2,"0")} / 06</div>
   <div style={{fontSize:29,fontWeight:950,letterSpacing:3,color:"#ffd43b"}}>OTAK DUIT</div>
  </div>
  <div style={{position:"absolute",top:205,left:60,right:60,textAlign:"center",transform:`translateY(${interpolate(enter,[0,1],[35,0])}px) scale(${interpolate(enter,[0,1],[.94,1])})`,zIndex:3}}>
   <div style={{fontSize:27,fontWeight:900,letterSpacing:4,color:data.color,marginBottom:22}}>{data.kicker}</div>
   <div style={{fontSize:data.title.length>19? sixtyFour:82,fontWeight:950,lineHeight:1.04,letterSpacing:-2,color:"#fff",textShadow:`0 8px 35px ${data.color}66`}}>{data.title}</div>
   <div style={{width:150,height:9,borderRadius:9,background:data.color,margin:"28px auto 0",boxShadow:`0 0 24px ${data.color}`}}/>
  </div>
  <div style={{position:"absolute",top:630,left:80,right:80,height:570,transform:`translate(${Math.sin(frame*.025)*10}px,${Math.cos(frame*.03)*8}px) scale(${zoom})`,zIndex:1,filter:`drop-shadow(0 24px 35px ${data.color}35)`}}>
   <Illustration index={index} color={data.color} frame={frame}/>
  </div>
  <div style={{position:"absolute",top:1270,left:75,right:75,zIndex:4,textAlign:"center"}}>
   <div style={{fontSize:27,fontWeight:900,letterSpacing:2,color:data.color,marginBottom:22}}>{data.subtitle}</div>
   <div style={{padding:"25px 25px",minHeight:165,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:28,background:"linear-gradient(135deg,#17233bef,#0b1225ef)",border:`2px solid ${data.color}80`,boxShadow:`0 18px 55px #0009,0 0 28px ${data.color}25`}}>
    <Caption words={words} frame={frame} fps={fps}/>
   </div>
   <div style={{display:"inline-block",marginTop:20,padding:"12px 24px",borderRadius:30,background:data.color,color:"#080b16",fontSize:20,fontWeight:950,letterSpacing:2}}>{data.tag}</div>
  </div>
  <div style={{position:"absolute",bottom:48,left:70,right:70,height:38,display:"flex",alignItems:"center",gap:6,zIndex:3}}>
   {Array.from({length:44},(_,i)=>10+Math.abs(Math.sin(frame*.13+i*.72))*42).map((h,i)=><div key={i} style={{flex:1,height:h,borderRadius:8,background:data.color,opacity:.3+Math.abs(Math.sin(frame/8+i))*.65}}/>)}
  </div>
 </AbsoluteFill>;
};
const sixtyFour=64;
export const Video:React.FC=()=> <AbsoluteFill style={{background:"#080b16"}}>
 {scenes.map((scene,index)=>{const from=narrationDurations.slice(0,index).reduce((a,b)=>a+b,0);const duration=narrationDurations[index];return <Sequence key={index} from={from} durationInFrames={duration}><Audio src={staticFile(`narration-${index+1}.mp3`)} volume={1}/><Audio src={staticFile(`sfx-${index+1}.wav`)} volume={0.12}/><Scene data={scene} index={index}/></Sequence>;})}
</AbsoluteFill>;
