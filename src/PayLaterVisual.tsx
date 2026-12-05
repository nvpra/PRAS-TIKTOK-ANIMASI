import React from "react";

export const PayLaterVisual: React.FC<{index:number;color:string;frame:number}> = ({index,color,frame}) => {
 const float=Math.sin(frame*.075)*13;
 const pulse=1+Math.sin(frame*.11)*.035;
 const card=(x:number,y:number,w:number,h:number,fill:string,stroke=color)=><rect x={x} y={y} width={w} height={h} rx="28" fill={fill} stroke={stroke} strokeWidth="8"/>;
 const txt=(x:number,y:number,t:string,size=34,fill="#fff")=><text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="900" fill={fill}>{t}</text>;
 return <svg viewBox="0 0 900 560" width="100%" height="100%" style={{overflow:"visible"}}>
  <ellipse cx="450" cy="510" rx="320" ry="24" fill={color} opacity=".2"/>
  <g transform={`translate(0 ${float}) scale(${pulse})`} style={{transformOrigin:"450px 280px"}}>
   {index===0&&<g>
    {card(285,35,330,470,"#17243d")}
    <rect x="315" y="85" width="270" height="120" rx="22" fill="#263d60"/>
    {txt(450,135,"BELANJA",35)}{txt(450,180,"SEKARANG",35)}
    <path d="M450 225v65m-25-25 25 25 25-25" stroke={color} strokeWidth="14" fill="none" strokeLinecap="round"/>
    <rect x="315" y="320" width="270" height="125" rx="22" fill="#563344"/>
    {txt(450,370,"BAYAR",35)}{txt(450,415,"NANTI",35,"#ff9cad")}
    <circle cx="690" cy="100" r="55" fill={color}/>{txt(690,112,"?",62,"#111")}
   </g>}
   {index===1&&<g>
    {card(185,45,530,455,"#17243d")}
    {txt(450,115,"RINCIAN TAGIHAN",38)}
    {["CICILAN","BIAYA LAYANAN","BUNGA","DENDA"].map((t,i)=><g key={t}>
     <rect x="245" y={155+i*72} width="410" height="54" rx="14" fill={i>1?"#552c3b":"#2b405e"}/>
     <text x="275" y={190+i*72} fontSize="27" fontWeight="800" fill="#fff">{t}</text>
     <text x="615" y={190+i*72} textAnchor="end" fontSize="28" fontWeight="900" fill={i>1?"#ff718a":color}>+</text>
    </g>)}
    <circle cx="720" cy="75" r="54" fill="#ff718a"/>{txt(720,94,"!",60)}
   </g>}
   {index===2&&<g>
    {card(210,35,480,480,"#17243d")}
    {txt(450,110,"SEBELUM BELI",40)}
    {["BENAR-BENAR BUTUH?","UANG SUDAH ADA?","CICILAN AMAN?"].map((t,i)=><g key={t}>
     <rect x="270" y={155+i*100} width="360" height="76" rx="18" fill="#263d60"/>
     <circle cx="315" cy={193+i*100} r="22" fill={i===2?"#ff718a":"#36d6a0"}/>
     <path d={`M304 ${193+i*100}l8 8 16-19`} stroke="#101a2c" strokeWidth="7" fill="none"/>
     <text x="470" y={203+i*100} textAnchor="middle" fontSize="24" fontWeight="900" fill="#fff">{t}</text>
    </g>)}
   </g>}
   {index===3&&<g>
    {card(155,105,590,340,"#17243d")}
    <rect x="190" y="150" width="520" height="90" rx="20" fill="#263d60"/>
    {txt(450,205,"LIMIT PAYLATER",40)}
    {txt(450,330,"BUKAN",55,"#ff718a")}{txt(450,390,"PENGHASILAN",48)}
    <path d="M680 90l-55 65m0-65 55 65" stroke="#ff718a" strokeWidth="15" strokeLinecap="round"/>
   </g>}
   {index===4&&<g>
    {card(210,25,480,485,"#17243d")}
    {txt(450,105,"JATUH TEMPO",40)}
    <rect x="260" y="140" width="380" height="100" rx="18" fill="#263d60"/>
    {txt(450,205,"CATAT TANGGAL",32)}
    {[0,1,2].map(i=><g key={i}><rect x="270" y={270+i*65} width="360" height="48" rx="12" fill={i===0?"#185d4a":"#2b405e"}/><circle cx="300" cy={294+i*65} r="12" fill="#36d6a0"/><rect x="330" y={284+i*65} width={180+i*20} height="20" rx="8" fill="#fff" opacity=".8"/></g>)}
   </g>}
   {index===5&&<g>
    <path d="M450 35l210 85v155c0 115-90 190-210 245-120-55-210-130-210-245V120z" fill="#173e35" stroke={color} strokeWidth="12"/>
    <path d="M350 275l70 70 140-155" fill="none" stroke="#fff" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round"/>
    {txt(450,455,"BIJAK BERUTANG",36)}
   </g>}
  </g>
 </svg>;
};
