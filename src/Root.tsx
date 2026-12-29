import React from "react";
import { Composition } from "remotion";
import { LessonClip } from "./LessonClip";
import { defaultProps, type LessonClipProps } from "./types";
import {
  HandwashingEp1,
  defaultHandwashingEp1Props,
  type HandwashingEp1Props,
} from "./episodes/HandwashingEp1";

export const RemotionRoot: React.FC = () => (
  <>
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
    <Composition
      id="HandwashingEp1"
      component={HandwashingEp1}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.round(defaultHandwashingEp1Props.durationInSeconds * 30)}
      defaultProps={defaultHandwashingEp1Props}
      calculateMetadata={({ props }: { props: HandwashingEp1Props }) => ({
        durationInFrames: Math.max(30, Math.round(props.durationInSeconds * 30)),
      })}
    />
  </>
);
