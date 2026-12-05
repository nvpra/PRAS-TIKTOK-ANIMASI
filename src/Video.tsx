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
 const word=activeWord.toLowerCase().replace(/[^a-z0-9]/g,"");
 const bob=Math.sin(frame*.07)*9;
 const phone=(x:number,y:number,s=1)=><g transform={"translate("+x+" "+y+") scale("+s+")"}><rect x="-48" y="-88" width="96" height="176" rx="17" fill="#111a2c" stroke="#f7f9ff" strokeWidth="7"/><rect x="-37" y="-67" width="74" height="130" rx="8" fill={color}/><circle cy="74" r="5" fill="#fff"/><path d="M-20 -42h40M-20 -22h28" stroke="#fff" strokeWidth="6" strokeLinecap="round"/></g>;
 const coin=(x:number,y:number,r=28)=><g transform={"translate("+x+" "+y+") rotate("+frame*3+")"}><circle r={r} fill="#f4c542" stroke="#fff0a6" strokeWidth="5"/><text y="9" textAnchor="middle" fontSize={r*.7} fontWeight="900" fill="#654500">Rp</text></g>;
 return <svg viewBox="0 0 700 360" width="100%" height="100%" style={{overflow:"visible"}}>
 <ellipse cx="350" cy="320" rx="250" ry="20" fill={color} opacity=".12"/>
 {index===0&&<g>
  <g transform={"translate(0 "+bob+")"}>{phone(350,170,1.35)}<path d="M270 95q-48-45-78 5M430 95q48-45 78 5" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"/><rect x="440" y="70" width="118" height="54" rx="18" fill="#17233b" stroke={color} strokeWidth="4"/><circle cx="462" cy="97" r="8" fill="#46e69a"/><path d="M480 90h55M480 104h40" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></g>
  {/uang|penghasilan|menghasilkan|sumber/.test(word)&&<g>{coin(175,225,35)}{coin(530,210,30)}<path d="M220 250q55 50 105 8M485 250q-50 48-85 10" fill="none" stroke="#f4c542" strokeWidth="7" strokeDasharray="10 10"/></g>}
  {/rumah/.test(word)&&<g transform="translate(80 95)"><path d="M0 70l65-55 65 55v105H0z" fill="#17233b" stroke="#fff" strokeWidth="7"/><path d="M48 175v-60h35v60" fill="none" stroke={color} strokeWidth="7"/></g>}
  {/scroll|media|sosial/.test(word)&&<g><rect x="80" y="80" width="115" height="145" rx="14" fill="#17233b" stroke="#fff" strokeWidth="5"/><circle cx="137" cy="120" r="22" fill={color}/><path d="M100 165h75M100 185h55" stroke="#fff" strokeWidth="6" strokeLinecap="round"/></g>}
 </g>}
 {index===1&&<g>
  <g transform={"translate(0 "+bob+")"}><circle cx="230" cy="92" r="37" fill="#d99a70"/><path d="M190 88q7-58 80-37l14 35" fill="#202b42"/><path d="M170 270q0-125 60-125t70 125" fill="#27a5d8"/><path d="M285 190l72-58 50 40" fill="none" stroke="#d99a70" strokeWidth="19" strokeLinecap="round"/><rect x="355" y="145" width="105" height="105" rx="9" fill="#d99a45" stroke="#fff" strokeWidth="6"/><path d="M355 180h105M405 145v105" stroke="#fff" strokeWidth="5"/><rect x="475" y="95" width="130" height="90" rx="14" fill="#17233b" stroke={color} strokeWidth="6"/><circle cx="520" cy="125" r="13" fill={color}/><path d="M495 155h90" stroke="#fff" strokeWidth="6" strokeLinecap="round"/></g>
  {/foto|produk|reseller/.test(word)&&<g transform="translate(490 235)"><circle r="43" fill="#17233b" stroke="#fff" strokeWidth="7"/><circle r="23" fill={color}/><circle cx="30" cy="-30" r="10" fill="#f4c542"/></g>}
  {/upload|marketplace|online/.test(word)&&<g><path d="M570 65V20m-20 20 20-20 20 20" fill="none" stroke="#46e69a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/><rect x="525" y="80" width="90" height="48" rx="12" fill="#46e69a"/><text x="570" y="111" textAnchor="middle" fontSize="22" fontWeight="900" fill="#09251b">UPLOAD</text></g>}
 </g>}
 {index===2&&<g>
  <g transform={"translate(0 "+bob+")"}><rect x="95" y="145" width="205" height="130" rx="12" fill="#bd8747" stroke="#fff" strokeWidth="7"/><path d="M95 180h205M195 145v130" stroke="#f7e2bd" strokeWidth="7"/><path d="M165 145l30-35 30 35" fill="none" stroke="#f7e2bd" strokeWidth="7"/><path d="M335 235h210v-80H335z" fill="#17233b" stroke={color} strokeWidth="7"/><path d="M545 185h55l30 50h-85z" fill="#17233b" stroke={color} strokeWidth="7"/><circle cx="390" cy="245" r="23" fill="#101827" stroke="#fff" strokeWidth="7"/><circle cx="560" cy="245" r="23" fill="#101827" stroke="#fff" strokeWidth="7"/><path d="M365 180h110" stroke="#fff" strokeWidth="7" strokeLinecap="round"/></g>
  {/supplier|kirim|mengirim|paket/.test(word)&&<g><path d="M300 120h70m-20-20 20 20-20 20" fill="none" stroke="#46e69a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/><path d="M75 95q70-45 140 0" fill="none" stroke={color} strokeWidth="6" strokeDasharray="10 10"/></g>}
  {/untung|selisih|harga|uang|dapat/.test(word)&&<g>{coin(500,95,35)}<text x="500" y="45" textAnchor="middle" fontSize="25" fontWeight="900" fill="#f4c542">UNTUNG</text></g>}
 </g>}
 {index===3&&<g>
  <g transform={"translate(0 "+bob+")"}><circle cx="235" cy="90" r="38" fill="#d99a70"/><path d="M195 88q10-60 80-40l10 36" fill="#202b42"/><path d="M165 275q0-130 70-130t75 130" fill="#9b4cce"/><rect x="390" y="85" width="155" height="180" rx="18" fill="#121b2d" stroke="#fff" strokeWidth="7"/><rect x="405" y="105" width="125" height="115" rx="8" fill={color}/><path d="M452 140l45 25-45 25z" fill="#fff"/><circle cx="468" cy="244" r="8" fill="#fff"/><circle cx="350" cy="115" r="62" fill="none" stroke="#f7f9ff" strokeWidth="11"/><circle cx="350" cy="115" r="43" fill="none" stroke={color} strokeWidth="8"/><path d="M350 177v75" stroke="#f7f9ff" strokeWidth="10" strokeLinecap="round"/></g>
  {/tiktok|youtube|video|pendek/.test(word)&&<g><rect x="80" y="70" width="100" height="60" rx="14" fill="#ff3158"/><path d="M120 82l28 18-28 18z" fill="#fff"/><rect x="545" y="70" width="100" height="60" rx="14" fill="#e62117"/><path d="M585 82l28 18-28 18z" fill="#fff"/></g>}
  {/iklan|endorsement|uang|ramai|penonton/.test(word)&&<g>{coin(170,235,32)}{coin(565,245,28)}<path d="M125 190l30-30 30 30" fill="none" stroke="#f4c542" strokeWidth="8"/></g>}
 </g>}
 {index===4&&<g>
  <g transform={"translate(0 "+bob+")"}><path d="M110 275h480" stroke="#fff" strokeWidth="8" strokeLinecap="round"/><path d="M155 275v-48h90v48M285 227v-48h90v48M415 179v-48h90v48" fill="#17233b" stroke={color} strokeWidth="7"/><circle cx="205" cy="180" r="24" fill="#d99a70"/><path d="M185 207h40l20 40h-80z" fill="#27a5d8"/><circle cx="335" cy="132" r="24" fill="#d99a70"/><path d="M315 159h40l20 42h-80z" fill="#27a5d8"/><circle cx="465" cy="84" r="24" fill="#d99a70"/><path d="M445 111h40l20 42h-80z" fill="#27a5d8"/><path d="M525 90l35-35 35 35" fill="none" stroke="#46e69a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/></g>
  {/instan|cepat|kaya/.test(word)&&<g><circle cx="350" cy="85" r="48" fill="#f4c542"/><path d="M350 55v35l24 15" stroke="#5a3b00" strokeWidth="8" strokeLinecap="round" fill="none"/><path d="M290 145l120-120" stroke="#ff5364" strokeWidth="12" strokeLinecap="round"/></g>}
  {/konsistensi|sabar|setiap|butuh|proses/.test(word)&&<g><rect x="555" y="190" width="80" height="90" rx="10" fill="#17233b" stroke="#fff" strokeWidth="5"/><path d="M575 220l12 12 28-30M575 255h38" fill="none" stroke="#46e69a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></g>}
 </g>}
 {index===5&&<g>
  <g transform={"translate(0 "+bob+")"}><circle cx="245" cy="85" r="36" fill="#d99a70"/><path d="M205 85q8-55 75-37l10 36" fill="#202b42"/><path d="M180 275q0-130 65-130t70 130" fill="#218eac"/><rect x="365" y="150" width="180" height="125" rx="12" fill="#17233b" stroke="#fff" strokeWidth="7"/><path d="M390 190h130M390 220h90" stroke={color} strokeWidth="8" strokeLinecap="round"/><path d="M340 275h245" stroke="#fff" strokeWidth="9" strokeLinecap="round"/>{phone(470,95,.65)}</g>
  {/mulai|sekarang|pilih|kerjakan|hari/.test(word)&&<g><path d="M95 180h115m-35-35 35 35-35 35" fill="none" stroke="#46e69a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/><circle cx="120" cy="180" r="50" fill="none" stroke={color} strokeWidth="6" strokeDasharray="12 9"/></g>}
  {/penghasilan|uang|awal|hasil/.test(word)&&<g>{coin(560,85,36)}{coin(615,155,25)}<path d="M535 225l40-45 38 10 45-65" fill="none" stroke="#46e69a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></g>}
 </g>}
 </svg>;
};
type SceneData=(typeof scenes)[number];
const Scene:React.FC<{data:SceneData;index:number}> = ({data,index})=>{
 const frame=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:80}});
 const fadeIn=interpolate(frame,[0,12],[0,1],{extrapolateRight:"clamp"});
 const fadeOut=interpolate(frame,[durationInFrames-12,durationInFrames],[1,0],{extrapolateLeft:"clamp"});
 const opacity=Math.min(fadeIn,fadeOut);
 const audioTime=frame/fps;
 const zoomPulse=narrationWords[index].reduce((peak,w)=>Math.max(peak,Math.max(0,1-Math.abs(audioTime-w.start)/0.42)),0);
 const cameraZoom=1.025+zoomPulse*.085;
 const zoom=1.02+zoomPulse*.035;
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
  <div style={{position:"absolute",top:500,left:190,width:700,height:390,transform:`translate(${Math.sin(frame*.025)*12}px,${Math.cos(frame*.03)*9}px) scale(${cameraZoom})`,transformOrigin:"50% 50%",opacity:1,zIndex:1,filter:`drop-shadow(0 24px 35px ${data.color}30)`}}>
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
