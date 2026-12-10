import React from "react";
import {Composition} from "remotion";
import {videoConfig} from "./config";
import {Scene} from "./scenes/Scene";
import durations from "./generated/voice-durations.json";

const fps = videoConfig.fps;
const totalFrames = videoConfig.scenes.reduce((sum,scene)=>sum+(durations[scene.id as keyof typeof durations] ?? 150),0);

const FMSVideo: React.FC<{width:number;height:number}> = ({width,height}) => {
  let from = 0;
  return (
    <>
      {videoConfig.scenes.map((scene,index)=>{
        const duration = durations[scene.id as keyof typeof durations] ?? 150;
        const start = from;
        from += duration;
        return <CompositionScene key={scene.id} scene={scene} index={index} from={start} duration={duration} width={width} height={height}/>;
      })}
    </>
  );
};

const CompositionScene: React.FC<{scene: typeof videoConfig.scenes[number];index:number;from:number;duration:number;width:number;height:number}> = ({scene,index,from,duration}) => {
  const {Sequence} = require("remotion") as typeof import("remotion");
  return <Sequence from={from} durationInFrames={duration}><Scene scene={scene} index={index} duration={duration}/></Sequence>;
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="FMSVideo" component={FMSVideo} durationInFrames={totalFrames} fps={fps} width={1080} height={1920} defaultProps={{width:1080,height:1920}} />
    <Composition id="FMSVideoWide" component={FMSVideo} durationInFrames={totalFrames} fps={fps} width={1920} height={1080} defaultProps={{width:1920,height:1080}} />
  </>
);
