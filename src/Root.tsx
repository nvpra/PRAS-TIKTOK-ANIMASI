import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { narrationDurations } from "./narrationDurations";
export const RemotionRoot: React.FC = () => <Composition id="PrasTikTok" component={Video} durationInFrames={narrationDurations.reduce((a,b)=>a+b,0)} fps={30} width={1080} height={1920} />;
