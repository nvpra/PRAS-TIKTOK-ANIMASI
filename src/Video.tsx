import React from "react";
import {AbsoluteFill, Sequence, spring, interpolate, useCurrentFrame, useVideoConfig, Audio, staticFile} from "remotion";
import {narrationDurations} from "./narrationDurations";
import {narrationWords} from "./narrationWords";

const scenes = [
 {title:"HP JADI UANG",kicker:"PELUANG DARI RUMAH",subtitle:"SATU HP • BANYAK PELUANG",color:"#27d7ff",icon:"▣",tag:"MULAI DARI GENGGAMANMU"},
 {title:"JUALAN ONLINE",kicker:"CARA PERTAMA",subtitle:"RESELLER • PRODUK • MARKETPLACE",color:"#ffc247",icon:"▤",tag:"JUALAN TANPA STOK SENDIRI"},
 {title:"UNTUNG DARI SELISIH",kicker:"CARA KERJA RESELLER",subtitle:"SUPPLIER KIRIM • KAMU DAPAT UNTUNG",color:"#36e69a",icon:"Rp",tag:"ATUR HARGA DENGAN TEPAT"},
 {title:"JADI KREATOR",kicker:"CARA KEDUA",subtitle:"TIKTOK • YOUTUBE • KARYA",color:"#ff3158",icon:"▶",tag:"BUAT VIDEO YANG KAMU KUASAI"},
 {title:"BUKAN KAYA INSTAN",kicker:"INGAT INI",subtitle:"KONSISTENSI DAN KESABARAN",color:"#b58aff",icon:"↗",tag:"HASIL BUTUH PROSES"},
 {title:"MULAI HARI INI",kicker:"LANGKAH NYATA",subtitle:"PILIH SATU • KERJAKAN SETIAP HARI",color:"#27d7ff",icon:"➤",tag:"HP-MU BISA JADI AWAL PENGHASILAN"}
];
type Word={text:string;start:number;end:number};
const Caption:React.FC<{words:readonly Word[];frame:number;fps:number;color:string}> = ({words,frame,fps,color})=>{
 const t=frame/fps;
 const active=words.find(w=>t>=w.start&&t<w.end);
 return <div style={{minHeight:154,maxWidth:880,margin:"0 auto",display:"flex",justifyContent:"center",alignItems:"center",fontSize:64,lineHeight:1.15,fontWeight:950,textAlign:"center",letterSpacing:-1}}>
  {active&&<span style={{display:"inline-block",padding:"8px 14px",borderRadius:14,color:"#ffd43b",textShadow:"0 0 22px #ffd43b"}}>{active.text}</span>}
 </div>;
};

// Ilustrasi vektor animasi: gerak dan elemen berubah mengikuti kata aktif dalam narasi.
const SceneArt:React.FC<{index:number;color:string;frame:number;activeWord:string}> = ({index,color,frame,activeWord})=>{
 const common={stroke:color,strokeWidth:10,strokeLinecap:"round" as const,strokeLinejoin:"round" as const,fill:"none"};
 const word=activeWord.toLowerCase().replace(/[^a-z0-9]/g,"");
 const pulse=1+Math.sin(frame*.12)*.045;\n const drift=Math.sin(frame*.035)*18;\n const pop=1+Math.max(0,Math.sin(frame*.22))*.12;
 const coinOn=/uang|penghasilan|pendapatan|gaji|menghasilkan|monetisasi/.test(word);
 const graphOn=/penghasilan|tumbuh|naik|sukses|kesuksesan|peluang/.test(word);
 const phoneOn=/video|karya|kreator|youtube|konten|penonton/.test(word);
 const storeOn=/berbagi|jualan|produk|bisnis|usaha/.test(word);
 return <svg viewBox="0 0 700 360" width="100%" height="100%" style={{overflow:"visible",filter:`drop-shadow(0 12px 28px ${color}55)`}}>
 <g transform={`translate(350 180) scale(${pulse}) translate(-350 -180)`}>
 {index===0&&<g {...common}><rect x="210" y="65" width="280" height="185" rx="22"/><path d="M165 270h370l-35 24H200z"/><rect x="235" y="90" width="230" height="135" rx="8"/><path d="M270 185l48-42 35 25 62-55"/><path d="M395 113h20v20"/></g>}
 {index===1&&<g {...common}><circle cx="350" cy="175" r={coinOn?112:86}/><path d="M380 95c-70-30-120 65-50 88 68 22 32 105-42 75"/><path d="M350 48v30M350 270v30M220 175h-30M510 175h-30"/><g transform={`translate(520 85) rotate(${frame*5})`}><circle r="37"/><text x="0" y="13" textAnchor="middle" fill={color} stroke="none" fontSize="40" fontWeight="bold">Rp</text></g></g>}
 {index===2&&<g {...common}><path d="M350 45c-82 0-125 60-108 132 9 38 38 51 47 84h122c9-33 38-46 47-84 17-72-26-132-108-132z"/><path d="M305 270h90M315 295h70M350 15v20M195 75l30 22M505 75l-30 22"/><path d="M285 155l42 42 88-92"/></g>}
 {index===3&&<g {...common}><path d="M130 285h440M180 285v-62h75v62M285 223v-93h75v93M390 130V65h75v65"/><path d="M165 150l115-75 90 18 135-65"/><path d="M470 28h35v35"/></g>}
 {index===4&&<g {...common}><circle cx="245" cy="100" r="43"/><circle cx="455" cy="100" r="43"/><circle cx="350" cy="65" r="48"/><path d="M145 285c0-65 42-100 100-100s100 35 100 100M355 285c0-65 42-100 100-100s100 35 100 100M245 285c0-80 45-125 105-125s105 45 105 125"/></g>}
 {index===5&&<g {...common}><rect x="230" y="60" width="240" height="180" rx="28"/><circle cx="350" cy="150" r="55"/><path d="M350 95l35 55-35 55-35-55z"/><path d="M265 260h170"/></g>}
 </g>
 {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${75+(i*79+frame*.55)%560} ${35+((i*47+frame*.9)%285)})`} opacity={.18+Math.abs(Math.sin(frame*.035+i))*.32}><circle r={3+(i%3)*2} fill={color}/><circle r={10+(i%3)*4} fill="none" stroke={color} strokeWidth="1.5"/></g>)}\n {coinOn&&<g transform={`translate(${130+Math.sin(frame*.08)*16} ${90+Math.cos(frame*.11)*20}) rotate(${frame*7}) scale(${pop})`}><circle r="35" fill="#f4c542" stroke="#fff0a6" strokeWidth="5"/><text textAnchor="middle" y="11" fontSize="24" fontWeight="900" fill="#5a3b00">Rp</text></g>}
 {graphOn&&<path d={`M70 290 L170 ${250-Math.sin(frame*.1)*8} L270 210 L370 160 L470 105 L600 35`} fill="none" stroke="#46e69a" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="700" strokeDashoffset={Math.max(0,700-frame*5)}/>}
 {phoneOn&&<g transform={`translate(570 210) rotate(${Math.sin(frame*.8)*3}) scale(${1+Math.max(0,Math.sin(frame*.16))*.06})`}><rect x="-36" y="-65" width="72" height="130" rx="13" fill="#121a2d" stroke="#fff" strokeWidth="5"/><rect x="-27" y="-48" width="54" height="90" rx="5" fill={color}/><circle cy="52" r="4" fill="#fff"/></g>}
 {storeOn&&<g transform={`translate(${85+drift*.25} 80) scale(${1+Math.sin(frame*.09)*.035})`}><path d="M0 50h110v110H0z" fill="#f4c542" stroke="#fff" strokeWidth="5"/><path d="M-10 50l20-42h90l20 42z" fill={color} stroke="#fff" strokeWidth="5"/><path d="M38 160v-58h35v58" stroke="#fff" strokeWidth="5" fill="none"/></g>}
 </svg>;
};

type SceneData=(typeof scenes)[number];
const Scene:React.FC<{data:SceneData;index:number}> = ({data,index})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:80}});
 const fadeIn=interpolate(frame,[0,12],[0,1],{extrapolateRight:"clamp"});
 const fadeOut=interpolate(frame,[durationInFrames-12,durationInFrames],[1,0],{extrapolateLeft:"clamp"});
 const opacity=Math.min(fadeIn,fadeOut);
 const zoom=interpolate(frame,[0,durationInFrames],[1.05,1.14],{extrapolateRight:"clamp"});
 const bars=Array.from({length:32},(_,i)=>8+Math.abs(Math.sin(frame*.13+i*.8))*30);
 return <AbsoluteFill style={{background:"#080b16",opacity,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{transform:`scale(${zoom})`,background:"radial-gradient(ellipse at 50% 35%,#242b48 0%,#101526 55%,#070912 100%)"}}/>
  <div style={{position:"absolute",inset:0,opacity:.12,backgroundImage:"linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)",backgroundSize:"72px 72px"}}/>
  <div style={{position:"absolute",top:65,left:64,right:64,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:4}}>
   <div style={{fontSize:24,fontWeight:950,letterSpacing:4,color:"#fff"}}>PRAS <span style={{color:data.color}}>STUDIO</span></div>
   <div style={{fontSize:20,fontWeight:800,color:"#ffffffaa"}}>{String(index+1).padStart(2,"0")} / 06</div>
  </div>
  <div style={{position:"absolute",top:160,left:65,right:65,textAlign:"center",transform:`translateY(${interpolate(enter,[0,1],[42,0])}px) scale(${interpolate(enter,[0,1],[.94,1])})`,opacity:fadeIn,zIndex:2}}>
   <div style={{fontSize:19,fontWeight:900,letterSpacing:4,color:data.color,marginBottom:16}}>{data.kicker}</div>
   <div style={{fontSize:data.title.length>16?62:82,fontWeight:950,lineHeight:1.02,letterSpacing:-2,color:"#fff",textShadow:`0 8px 35px ${data.color}55`}}>{data.title}</div>
   <div style={{width:120,height:7,borderRadius:9,background:data.color,margin:"22px auto 0",boxShadow:`0 0 22px ${data.color}`}}/>
  </div>
  <div style={{position:"absolute",top:500,left:190,width:700,height:390,transform:`translate(${Math.sin(frame*.025)*12}px,${Math.cos(frame*.03)*9}px) scale(${1+Math.sin(frame*.04)*.018})`,opacity:1,zIndex:1,filter:`drop-shadow(0 24px 35px ${data.color}30)`}}>
   <SceneArt index={index} color={data.color} frame={frame} activeWord={narrationWords[index].find((w:any)=>frame/fps>=w.start&&frame/fps<w.end)?.text||""}/>
  </div>
  <div style={{position:"absolute",left:72,right:72,top:930,zIndex:3,textAlign:"center",opacity:1,transform:`translateY(${Math.sin(frame*.045)*3}px)`}}>
   <div style={{fontSize:25,fontWeight:900,letterSpacing:2,color:data.color,marginBottom:20}}>{data.subtitle}</div>
   <div style={{padding:"24px 28px",minHeight:190,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:26,background:"linear-gradient(135deg,#17233beF,#0b1225eF)",border:`1px solid ${data.color}75`,boxShadow:`0 18px 55px #0009,0 0 28px ${data.color}20`,transform:`scale(${1+Math.sin(frame*.07)*.006})`}}>
    <Caption words={narrationWords[index]} frame={frame} fps={fps} color={data.color}/>
   </div>
   <div style={{display:"inline-block",marginTop:22,padding:"12px 22px",borderRadius:30,background:data.color,color:"#080b16",fontSize:18,fontWeight:950,letterSpacing:2,boxShadow:`0 0 28px ${data.color}55`,transform:`translateY(${Math.sin(frame*.08)*3}px)`}}>{data.tag}</div>
  </div>
  <div style={{position:"absolute",bottom:120,left:70,right:70,height:46,display:"flex",alignItems:"center",gap:5,zIndex:3,filter:`drop-shadow(0 0 8px ${data.color}55)`}}>
   {bars.map((h,i)=><div key={i} style={{flex:1,height:h,borderRadius:8,background:data.color,opacity:.3+Math.abs(Math.sin(frame/8+i))*.65}}/>)}
  </div>

 </AbsoluteFill>;
};

export const Video:React.FC=()=> <AbsoluteFill style={{background:"#080b16"}}>
 {scenes.map((scene,index)=>{const from=narrationDurations.slice(0,index).reduce((a,b)=>a+b,0);const duration=narrationDurations[index];return <Sequence key={index} from={from} durationInFrames={duration}><Audio src={staticFile(`narration-${index+1}.mp3`)} volume={1}/><Audio src={staticFile(`sfx-${index+1}.wav`)} volume={0.22}/><Scene data={scene} index={index}/></Sequence>;})}
</AbsoluteFill>;
