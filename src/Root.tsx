import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import {narrationDurations} from "./narrationDurations";
import {videos} from "./videoData";
export const RemotionRoot:React.FC=()=> <>{videos.map((video,index)=><Composition key={video.id} id={video.compositionId} component={Video} defaultProps={{videoIndex:index}} durationInFrames={narrationDurations[index].reduce((a,b)=>a+b,0)} fps={30} width={1080} height={1920}/>)}</>;
