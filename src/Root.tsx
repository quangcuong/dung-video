import React from "react";
import { Composition } from "remotion";
import { LessonClip } from "./LessonClip";
import { defaultProps, type LessonClipProps } from "./types";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="LessonClip"
    component={LessonClip}
    width={1280}
    height={720}
    fps={30}
    durationInFrames={300}
    defaultProps={defaultProps}
    calculateMetadata={({ props }: { props: LessonClipProps }) => ({
      durationInFrames: Math.max(30, Math.round(props.durationInSeconds * 30)),
    })}
  />
);
