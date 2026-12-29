export type LessonClipProps = {
  scene: string;
  durationInSeconds: number;
  boardParts: string[];
  subtitle: string;
  narrationStart: number;
  hasNarration?: boolean;
  hasMusic?: boolean;
  params?: Record<string, unknown>;
};

export const defaultProps: LessonClipProps = {
  scene: "board",
  durationInSeconds: 10,
  boardParts: ["Tiêu đề bài học"],
  subtitle: "",
  narrationStart: 0.5,
  hasNarration: false,
  hasMusic: false,
  params: {},
};
