import React from "react";
import { Composition } from "remotion";
import { Video } from "./engine/Video";
import { videoFrames } from "./engine/timing";
import { VIDEOS } from "./data";

export const RemotionRoot: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id} component={Video} defaultProps={{ spec: v }} durationInFrames={videoFrames(v)} fps={30} width={1080} height={1920} />
    ))}
  </>
);
