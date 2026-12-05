import React from "react";
export const MoneyLeakVisual:React.FC<{index:number;color:string;frame:number}> = ({index,color,frame})=>{
 const float=Math.sin(frame*.055)*9, pulse=1+Math.sin(frame*.08)*.018;
 const rect=(x:number,y:number,w:number,h:number,fill:string)=><rect x={x} y={y} width={w} height={h} rx="22" fill={fill}/>;
 const label=(x:number,y:number,t:string,size=34,fill="#fff")=><text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="900" fill={fill}>{t}</text>;
 const coin=(x:number,y:number,r=48)=><g><circle cx={x} cy={y} r={r} fill="#f5c542" stroke="#fff0a6" strokeWidth="6"/>{label(x,y+12,"Rp",r*.55,"#694900")}</g>;
 return <svg viewBox="0 0 1200 500" width="100%" height="100%">
 <ellipse cx="600" cy="460" rx="410" ry="22" fill={color} opacity=".16"/>
 <g transform={`translate(0 ${float}) scale(${pulse})`} style={{transformOrigin:"600px 250px"}}>
 {index===0&&<g>{rect(170,80,860,300,"#17243d")}{label(600,155,"GAJI MASUK",42)}{rect(260,205,260,110,"#176b50")}{label(390,270,"SALDO",38)}{rect(680,205,260,110,"#8e344c")}{label(810,270,"HABIS?",42)}{coin(600,310,54)}</g>}
 {index===1&&<g>{rect(220,60,760,340,"#17243d")}{coin(370,210,80)}{label(650,150,"JAJAN HARIAN",42)}{label(650,225,"Rp15.000 × 20 HARI",34,color)}{label(650,300,"= Rp300.000",44)}</g>}
 {index===2&&<g>{rect(220,60,760,340,"#17243d")}{rect(300,115,250,190,"#29415e")}{label(425,185,"HARGA",34)}{label(425,245,"BARANG",34)}{rect(650,115,250,190,"#563344")}{label(775,185,"ONGKIR",34)}{label(775,245,"ADMIN +",38,"#ff9cad")}{label(600,365,"HITUNG TOTAL BAYAR",34)}</g>}
 {index===3&&<g>{rect(220,60,760,340,"#17243d")}{[0,1,2,3].map(n=><g key={n}>{rect(280+n*165,135,135,150,n%2?"#29415e":"#36516f")}{label(347+n*165,220,"$",58,color)}</g>)}{label(600,345,"TAGIHAN OTOMATIS",36)}</g>}
 {index===4&&<g>{rect(220,60,760,340,"#17243d")}{rect(300,120,250,210,"#263d60")}{label(425,200,"DISKON",38)}{label(425,270,"-30%",48,color)}{rect(650,120,250,210,"#563344")}{label(775,200,"CHECKOUT",34)}{label(775,270,"JEDA 24 JAM",28,"#ff9cad")}</g>}
 {index===5&&<g>{rect(220,60,760,340,"#17243d")}{[0,1,2,3,4].map(n=><g key={n}><circle cx={330+n*135} cy="220" r="48" fill={n===4?color:"#31516d"}/>{label(330+n*135,232,String(n+1),36,"#0c1524")}</g>)}{label(600,340,"RUTE TERENCANA",38)}</g>}
 {index===6&&<g>{rect(220,60,760,340,"#17243d")}{rect(300,115,250,200,"#286149")}{label(425,185,"STOK",40)}{label(425,245,"KULKAS",34)}{rect(650,115,250,200,"#6c4d2a")}{label(775,185,"MENU",40)}{label(775,245,"PORSI",34)}{label(600,365,"BELANJA SESUAI KEBUTUHAN",30)}</g>}
 {index===7&&<g>{rect(220,60,760,340,"#17243d")}{coin(420,220,85)}{label(700,160,"EMOSI",44,"#ff9cad")}{label(700,230,"BUKAN ALASAN",34)}{label(700,290,"CHECKOUT",40,color)}</g>}
 {index===8&&<g>{rect(220,60,760,340,"#17243d")}{[0,1,2,3].map(n=><g key={n}>{rect(300+n*155,150,125,125,["#246b52","#315a80","#76522d","#634b82"][n])}{label(362+n*155,225,String(n+1),50)}</g>)}{label(600,345,"30 HARI CATAT TRANSAKSI",32)}</g>}
 {index===9&&<g>{rect(220,60,760,340,"#17243d")}{["KEBUTUHAN","KEWAJIBAN","TABUNGAN"].map((t,n)=><g key={n}>{rect(260+n*230,145,205,145,["#246b52","#76522d","#315a80"][n])}{label(362+n*230,225,t,24)}</g>)}{label(600,365,"PISAHKAN SEJAK AWAL",34)}</g>}
 {index===10&&<g><path d="M600 35l250 100v145c0 110-100 180-250 225-150-45-250-115-250-225V135z" fill="#174838" stroke={color} strokeWidth="12"/><path d="M475 255l85 80 170-175" fill="none" stroke="#fff" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round"/>{label(600,435,"UANG PUNYA TUJUAN",38)}</g>}
 </g></svg>;
};