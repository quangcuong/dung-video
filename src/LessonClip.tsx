import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { LessonClipProps } from "./types";

export const LessonClip: React.FC<LessonClipProps> = ({
  boardParts,
  subtitle,
  narrationStart,
  hasNarration,
  hasMusic,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#17352b",
        color: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }}>
        <rect x="36" y="36" width="1208" height="560" rx="18" fill="none" stroke="#d9c9a3" strokeWidth="6" />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: "70px 90px 150px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 34,
          textAlign: "center",
        }}
      >
        {boardParts.map((part, i) => {
          const start = Math.round((i * durationInFrames) / Math.max(boardParts.length, 1));
          const progress = spring({ frame: frame - start, fps, config: { damping: 18 } });
          const opacity = interpolate(progress, [0, 1], [0, 1]);
          const y = interpolate(progress, [0, 1], [26, 0]);
          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateY(${y}px)`,
                fontSize: i === 0 ? 58 : 42,
                fontWeight: i === 0 ? 800 : 600,
                lineHeight: 1.25,
              }}
            >
              {part}
            </div>
          );
        })}
      </div>
      {subtitle ? (
        <div
          style={{
            position: "absolute",
            left: 70,
            right: 70,
            bottom: 34,
            textAlign: "center",
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.3,
            textShadow: "0 2px 8px rgba(0,0,0,0.8)",
          }}
        >
          {subtitle}
        </div>
      ) : null}
      {hasNarration ? (
        <Sequence from={Math.round(narrationStart * fps)}>
          <Audio src={staticFile("narration.mp3")} />
        </Sequence>
      ) : null}
      {hasMusic ? <Audio src={staticFile("music.wav")} volume={0.18} /> : null}
    </AbsoluteFill>
  );
};
