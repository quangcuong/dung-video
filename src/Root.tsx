import React from "react";
import { Composition } from "remotion";
import { LessonClip } from "./LessonClip";
import { defaultProps, type LessonClipProps } from "./types";
import {
  EnglishEp2,
  defaultEnglishEp2Props,
  type EnglishEp2Props,
} from "./episodes/EnglishEp2";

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
      id="EnglishEp2"
      component={EnglishEp2}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={Math.round(defaultEnglishEp2Props.durationInSeconds * 30)}
      defaultProps={defaultEnglishEp2Props}
      calculateMetadata={({ props }: { props: EnglishEp2Props }) => ({
        durationInFrames: Math.max(30, Math.round(props.durationInSeconds * 30)),
      })}
    />
  </>
);
