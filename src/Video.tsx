import React from "react";
import {AbsoluteFill, Sequence, Audio, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {narrationDurations} from "./narrationDurations";
import {narrationWords} from "./narrationWords";

const scenes = [
 {title:"GAJI SELALU HABIS?",kicker:"KENALI MASALAHNYA",subtitle:"UANG MASUK • UANG KELUAR",color:"#27d7ff",tag:"MULAI DARI SADAR"},
 {title:"SISIHKAN DI AWAL",kicker:"LANGKAH PERTAMA",subtitle:"GAJI MASUK • TABUNGAN DIPISAH",color:"#ffc247",tag:"JANGAN TUNGGU SISA"},
 {title:"MULAI DARI KECIL",kicker:"LANGKAH KEDUA",subtitle:"RP10 RIBU • RP20 RIBU • RUTIN",color:"#36e69a",tag:"KONSISTEN ITU KUNCI"},
 {title:"BEDAKAN PRIORITAS",kicker:"LANGKAH KETIGA",subtitle:"KEBUTUHAN DULU • KEINGINAN NANTI",color:"#ff718a",tag:"BELANJA DENGAN SADAR"},
 {title:"CATAT PENGELUARAN",kicker:"LANGKAH KEEMPAT",subtitle:"PANTAU UANG MASUK DAN KELUAR",color:"#b58aff",tag:"TEMUKAN KEBOCORAN"},
 {title:"MULAI HARI INI",kicker:"PESAN OTAKDUIT",subtitle:"SEDIKIT DEMI SEDIKIT • LEBIH DISIPLIN",color:"#27d7ff",tag:"CERDAS MENGELOLA UANG"}
];
type Word={text:string;start:number;end:number};
const Caption:React.FC<{words:readonly Word[];frame:number;fps:number}> = ({words,frame,fps})=>{
 const t=frame/fps; const active=words.find(w=>t>=w.start&&t<w.end);
 return <div style={{minHeight:120,maxWidth:1500,margin:"0 auto",display:"flex",justifyContent:"center",alignItems:"center",fontSize:76,lineHeight:1.1,fontWeight:950,textAlign:"center",letterSpacing:-1}}>
  {active&&<span style={{display:"inline-block",padding:"8px 18px",borderRadius:16,color:"#ffd43b",textShadow:"0 0 24px #ffd43b"}}>{active.text}</span>}
 </div>;
};
const Art:React.FC<{index:number;color:string;frame:number;word:string}> = ({index,color,frame,word})=>{
 const bob=Math.sin(frame*.065)*9, pulse=1+Math.sin(frame*.09)*.035;
 const coin=(x:number,y:number,r=38)=><g transform={`translate(${x} ${y}) rotate(${frame*2.5})`}><circle r={r} fill="#f4c542" stroke="#fff0a6" strokeWidth="5"/><text y="12" textAnchor="middle" fontSize={r*.62} fontWeight="900" fill="#654500">Rp</text></g>;
 const card=(x:number,y:number,w:number,h:number,fill="#17233b")=><rect x={x} y={y} width={w} height={h} rx="18" fill={fill} stroke="#fff" strokeWidth="5"/>;
 return <svg viewBox="0 0 1000 520" width="100%" height="100%" style={{overflow:"visible"}}>
  <ellipse cx="500" cy="470" rx="350" ry="25" fill={color} opacity=".16"/>
  <g transform={`translate(0 ${bob}) scale(${pulse})`} style={{transformOrigin:"500px 260px"}}>
   {index===0&&<g>
    {card(245,85,510,340)}<rect x="285" y="135" width="430" height="62" rx="12" fill="#263754"/><text x="500" y="178" textAnchor="middle" fontSize="34" fontWeight="900" fill="#fff">GAJI BULANAN</text>
    <rect x="310" y="235" width="150" height="130" rx="14" fill="#36c98b"/><text x="385" y="290" textAnchor="middle" fontSize="26" fontWeight="900" fill="#062b1c">MASUK</text><path d="M350 320h70" stroke="#062b1c" strokeWidth="10" strokeLinecap="round"/>
    <rect x="540" y="235" width="150" height="130" rx="14" fill="#e85d70"/><text x="615" y="290" textAnchor="middle" fontSize="26" fontWeight="900" fill="#fff">KELUAR</text><path d="M580 320h70" stroke="#fff" strokeWidth="10" strokeLinecap="round"/>
    <path d="M465 300h60m-20-20 20 20-20 20" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
    {coin(170,130,45)}{coin(830,365,35)}
   </g>}
   {index===1&&<g>
    {card(340,65,320,390,"#15253d")}<rect x="375" y="110" width="250" height="75" rx="14" fill="#263754"/><text x="500" y="158" textAnchor="middle" fontSize="35" fontWeight="900" fill="#fff">GAJI MASUK</text>
    <path d="M500 200v55m-22-22 22 22 22-22" fill="none" stroke="#36e69a" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="385" y="280" width="230" height="115" rx="16" fill="#1d8d68"/><text x="500" y="330" textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff">TABUNGAN</text><path d="M440 355h120" stroke="#b7ffe1" strokeWidth="9" strokeLinecap="round"/>
    {coin(220,300,52)}{coin(780,160,44)}
   </g>}
   {index===2&&<g>
    {coin(320,245,95)}{coin(500,245,95)}{coin(680,245,95)}
    <text x="320" y="385" textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff">10 RIBU</text><text x="500" y="385" textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff">20 RIBU</text><text x="680" y="385" textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff">RUTIN</text>
    <path d="M230 115q270-130 540 0" fill="none" stroke={color} strokeWidth="9" strokeDasharray="18 14"/>
   </g>}
   {index===3&&<g>
    {card(160,90,300,330,"#173e35")}<text x="310" y="150" textAnchor="middle" fontSize="34" fontWeight="900" fill="#8cffc7">KEBUTUHAN</text>
    <text x="310" y="225" textAnchor="middle" fontSize="29" fill="#fff">Makan</text><text x="310" y="280" textAnchor="middle" fontSize="29" fill="#fff">Tempat tinggal</text><text x="310" y="335" textAnchor="middle" fontSize="29" fill="#fff">Tagihan</text>
    {card(540,90,300,330,"#4a2634")}<text x="690" y="150" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ff9cad">KEINGINAN</text>
    <text x="690" y="235" textAnchor="middle" fontSize="29" fill="#fff">Belanja</text><text x="690" y="290" textAnchor="middle" fontSize="29" fill="#fff">Gadget baru</text><text x="690" y="345" textAnchor="middle" fontSize="29" fill="#fff">Jajan impulsif</text>
    <path d="M480 250h40m-15-15 15 15-15 15" stroke={color} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {index===4&&<g>
    {card(205,65,590,390)}<text x="500" y="125" textAnchor="middle" fontSize="36" fontWeight="900" fill="#fff">CATAT PENGELUARAN</text>
    {[0,1,2,3].map((n)=><g key={n}><rect x="270" y={165+n*62} width="460" height="42" rx="10" fill="#263754"/><circle cx="300" cy={186+n*62} r="10" fill={n===3?"#ff718a":"#36e69a"}/><rect x="330" y={178+n*62} width={130+n*34} height="16" rx="8" fill="#fff" opacity=".8"/><rect x="620" y={178+n*62} width="70" height="16" rx="8" fill={color}/></g>)}
    <path d="M760 75l50 45-50 45" fill="none" stroke="#ff718a" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
   </g>}
   {index===5&&<g>
    <path d="M170 400h660" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
    {[0,1,2,3,4].map((n)=><rect key={n} x={220+n*115} y={330-n*48} width="78" height={70+n*48} rx="12" fill={n===4?"#36e69a":"#276b84"} stroke="#fff" strokeWidth="4"/>)}
    <path d="M210 315l130-45 110 8 115-100 115-25 105-90" fill="none" stroke="#f4c542" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M765 63l40 0-8 40" fill="none" stroke="#f4c542" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
    {coin(500,115,48)}
   </g>}
  </g>
 </svg>;
};
const Scene:React.FC<{data:(typeof scenes)[number];index:number}> = ({data,index})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:80}});
 const opacity=Math.min(interpolate(frame,[0,12],[0,1],{extrapolateRight:"clamp"}),interpolate(frame,[durationInFrames-12,durationInFrames],[1,0],{extrapolateLeft:"clamp"}));
 const time=frame/fps, words=narrationWords[index];
 const zoomPulse=words.reduce((peak,w)=>Math.max(peak,Math.max(0,1-Math.abs(time-w.start)/.42)),0);
 const zoom=1.025+zoomPulse*.09;
 const bars=Array.from({length:48},(_,i)=>10+Math.abs(Math.sin(frame*.13+i*.72))*42);
 const activeWord=words.find(w=>time>=w.start&&time<w.end)?.text||"";
 return <AbsoluteFill style={{background:"#080b16",opacity,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{transform:`scale(${zoom})`,background:"radial-gradient(ellipse at 50% 38%,#26304b 0%,#101526 58%,#070912 100%)"}}/>
  <div style={{position:"absolute",inset:0,opacity:.12,backgroundImage:"linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)",backgroundSize:"78px 78px"}}/>
  <div style={{position:"absolute",top:48,left:72,right:72,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:5}}>
   <div style={{fontSize:27,fontWeight:950,letterSpacing:4,color:"#fff"}}>OTAK<span style={{color:"#ffd43b"}}>DUIT</span></div>
   <div style={{fontSize:20,fontWeight:800,color:"#ffffffaa"}}>{String(index+1).padStart(2,"0")} / 06</div>
  </div>
  <div style={{position:"absolute",top:175,left:90,right:90,textAlign:"center",transform:`translateY(${interpolate(enter,[0,1],[36,0])}px) scale(${interpolate(enter,[0,1],[.94,1])})`,zIndex:3}}>
   <div style={{fontSize:24,fontWeight:900,letterSpacing:5,color:data.color,marginBottom:18}}>{data.kicker}</div>
   <div style={{fontSize:data.title.length>18?72:90,fontWeight:950,lineHeight:1.02,letterSpacing:-2,color:"#fff",textShadow:`0 8px 35px ${data.color}66`}}>{data.title}</div>
   <div style={{width:140,height:8,borderRadius:9,background:data.color,margin:"25px auto 0",boxShadow:`0 0 24px ${data.color}`}}/>
  </div>
  <div style={{position:"absolute",top:500,left:220,width:1520,height:720,transform:`translate(${Math.sin(frame*.025)*12}px,${Math.cos(frame*.03)*8}px) scale(${zoom})`,transformOrigin:"50% 50%",zIndex:1,filter:`drop-shadow(0 24px 35px ${data.color}35)`}}>
   <Art index={index} color={data.color} frame={frame} word={activeWord}/>
  </div>
  <div style={{position:"absolute",left:100,right:100,top:1250,zIndex:4,textAlign:"center"}}>
   <div style={{fontSize:30,fontWeight:900,letterSpacing:2,color:data.color,marginBottom:18}}>{data.subtitle}</div>
   <div style={{padding:"26px 34px",minHeight:190,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:26,background:"linear-gradient(135deg,#17233bef,#0b1225ef)",border:`1px solid ${data.color}80`,boxShadow:`0 18px 55px #0009,0 0 28px ${data.color}25`}}>
    <Caption words={words} frame={frame} fps={fps}/>
   </div>
   <div style={{display:"inline-block",marginTop:24,padding:"13px 26px",borderRadius:30,background:data.color,color:"#080b16",fontSize:20,fontWeight:950,letterSpacing:2}}>{data.tag}</div>
  </div>
  <div style={{position:"absolute",bottom:105,left:90,right:90,height:52,display:"flex",alignItems:"center",gap:6,zIndex:3}}>
   {bars.map((h,i)=><div key={i} style={{flex:1,height:h,borderRadius:8,background:data.color,opacity:.3+Math.abs(Math.sin(frame/8+i))*.65}}/>)}
  </div>
 </AbsoluteFill>;
};
export const Video:React.FC=()=> <AbsoluteFill style={{background:"#080b16"}}>
 {scenes.map((scene,index)=>{const from=narrationDurations.slice(0,index).reduce((a,b)=>a+b,0);const duration=narrationDurations[index];return <Sequence key={index} from={from} durationInFrames={duration}><Audio src={staticFile(`narration-${index+1}.mp3`)} volume={1}/><Audio src={staticFile(`sfx-${index+1}.wav`)} volume={0.16}/><Scene data={scene} index={index}/></Sequence>;})}
</AbsoluteFill>;
};
