import React from "react";
import {Composition, Sequence} from "remotion";
import {videoConfig} from "./config";
import {Scene} from "./scenes/Scene";
import durations from "./generated/voice-durations.json";

const fps = videoConfig.fps;
const getDuration = (id: string) => (durations as Record<string, number>)[id] ?? 150;
const totalFrames = videoConfig.scenes.reduce((sum, scene) => sum + getDuration(scene.id), 0);

const FMSVideo: React.FC = () => {
  let from = 0;
  return (
    <>
      {videoConfig.scenes.map((scene, index) => {
        const duration = getDuration(scene.id);
        const start = from;
        from += duration;
        return (
          <Sequence key={scene.id} from={start} durationInFrames={duration}>
            <Scene scene={scene} index={index} duration={duration} />
          </Sequence>
        );
      })}
    </>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="FMSVideo" component={FMSVideo} durationInFrames={totalFrames} fps={fps} width={1080} height={1920} />
    <Composition id="FMSVideoWide" component={FMSVideo} durationInFrames={totalFrames} fps={fps} width={1920} height={1080} />
  </>
);
