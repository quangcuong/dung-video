import React from "react";

export type KidRole = "boy" | "girl" | "teacher";

export type KidFriendProps = {
  role: KidRole;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  bobY?: number;
  torsoTilt?: number;
  headTilt?: number;
  leftShoulder?: number;
  leftElbow?: number;
  rightShoulder?: number;
  rightElbow?: number;
  leftHip?: number;
  leftKnee?: number;
  rightHip?: number;
  rightKnee?: number;
  mouthOpen?: number;
  blink?: number;
};

/**
 * Articulated supporting characters (Boy, Girl, Teacher) with real
 * shoulder/elbow/hip/knee hierarchical transforms.
 */
export const KidFriend: React.FC<KidFriendProps> = ({
  role,
  x,
  y,
  scale = 1,
  facing = 1,
  bobY = 0,
  torsoTilt = 0,
  headTilt = 0,
  leftShoulder = 12,
  leftElbow = -8,
  rightShoulder = -12,
  rightElbow = 8,
  leftHip = 0,
  leftKnee = 0,
  rightHip = 0,
  rightKnee = 0,
  mouthOpen = 0.2,
  blink = 0,
}) => {
  const outline = "#4B3525";
  const skin = "#FFD9B8";
  const palette =
    role === "boy"
      ? { shirt: "#4D96FF", pants: "#2B59C3", hair: "#3B281E", shoe: "#FF6B6B" }
      : role === "girl"
        ? { shirt: "#FF7AA2", pants: "#FF4D80", hair: "#4A2C22", shoe: "#FFD166" }
        : { shirt: "#6BCB77", pants: "#2D6A4F", hair: "#2E1F18", shoe: "#7F5539" };

  const heightBoost = role === "teacher" ? 1.18 : 1;
  const eyeScaleY = Math.max(0.08, 1 - blink);

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * facing * heightBoost}, ${scale * heightBoost})`}
    >
      <ellipse cx="0" cy="4" rx="58" ry="13" fill="rgba(72, 48, 24, 0.18)" />

      <g transform={`translate(0, ${-110 + bobY})`}>
        {/* Left Leg */}
        <g transform={`translate(-22, 16) rotate(${leftHip})`}>
          <rect
            x="-13"
            y="-4"
            width="26"
            height="52"
            rx="12"
            fill={palette.pants}
            stroke={outline}
            strokeWidth="4"
          />
          <g transform={`translate(0, 44) rotate(${leftKnee})`}>
            <rect
              x="-12"
              y="-4"
              width="24"
              height="48"
              rx="12"
              fill={skin}
              stroke={outline}
              strokeWidth="4"
            />
            <ellipse
              cx="8"
              cy="42"
              rx="20"
              ry="11"
              fill={palette.shoe}
              stroke={outline}
              strokeWidth="4"
            />
          </g>
        </g>

        {/* Right Leg */}
        <g transform={`translate(22, 16) rotate(${rightHip})`}>
          <rect
            x="-13"
            y="-4"
            width="26"
            height="52"
            rx="12"
            fill={palette.pants}
            stroke={outline}
            strokeWidth="4"
          />
          <g transform={`translate(0, 44) rotate(${rightKnee})`}>
            <rect
              x="-12"
              y="-4"
              width="24"
              height="48"
              rx="12"
              fill={skin}
              stroke={outline}
              strokeWidth="4"
            />
            <ellipse
              cx="8"
              cy="42"
              rx="20"
              ry="11"
              fill={palette.shoe}
              stroke={outline}
              strokeWidth="4"
            />
          </g>
        </g>

        {/* Torso */}
        <g transform={`rotate(${torsoTilt})`}>
          {/* Left Arm */}
          <g transform={`translate(-46, -86) rotate(${leftShoulder})`}>
            <rect
              x="-12"
              y="-6"
              width="24"
              height="48"
              rx="12"
              fill={palette.shirt}
              stroke={outline}
              strokeWidth="4"
            />
            <g transform={`translate(0, 38) rotate(${leftElbow})`}>
              <rect
                x="-11"
                y="-4"
                width="22"
                height="44"
                rx="11"
                fill={skin}
                stroke={outline}
                strokeWidth="4"
              />
              <circle cx="0" cy="40" r="12" fill={skin} stroke={outline} strokeWidth="3.5" />
            </g>
          </g>

          {/* Shirt / Dress */}
          {role === "girl" || role === "teacher" ? (
            <path
              d="M -42 -96 L 42 -96 L 58 18 L -58 18 Z"
              fill={palette.shirt}
              stroke={outline}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          ) : (
            <rect
              x="-44"
              y="-96"
              width="88"
              height="112"
              rx="26"
              fill={palette.shirt}
              stroke={outline}
              strokeWidth="4.5"
            />
          )}

          {/* Collar / accent */}
          <path
            d="M -18 -96 Q 0 -76 18 -96"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Right Arm */}
          <g transform={`translate(46, -86) rotate(${rightShoulder})`}>
            <rect
              x="-12"
              y="-6"
              width="24"
              height="48"
              rx="12"
              fill={palette.shirt}
              stroke={outline}
              strokeWidth="4"
            />
            <g transform={`translate(0, 38) rotate(${rightElbow})`}>
              <rect
                x="-11"
                y="-4"
                width="22"
                height="44"
                rx="11"
                fill={skin}
                stroke={outline}
                strokeWidth="4"
              />
              <circle cx="0" cy="40" r="12" fill={skin} stroke={outline} strokeWidth="3.5" />
            </g>
          </g>

          {/* Head */}
          <g transform={`translate(0, -104) rotate(${headTilt})`}>
            {role === "girl" ? (
              <>
                <circle cx="-54" cy="-58" r="20" fill={palette.hair} stroke={outline} strokeWidth="4" />
                <circle cx="54" cy="-58" r="20" fill={palette.hair} stroke={outline} strokeWidth="4" />
              </>
            ) : null}
            {role === "teacher" ? (
              <circle cx="0" cy="-108" r="24" fill={palette.hair} stroke={outline} strokeWidth="4" />
            ) : null}
            <circle cx="0" cy="-52" r="56" fill={skin} stroke={outline} strokeWidth="4.5" />
            {/* Hair cap */}
            <path
              d="M -56 -56 Q -54 -116 0 -116 Q 54 -116 56 -56 Q 34 -78 0 -72 Q -34 -78 -56 -56 Z"
              fill={palette.hair}
              stroke={outline}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Cheeks */}
            <ellipse cx="-30" cy="-36" rx="10" ry="6" fill="#FF9E8A" opacity="0.55" />
            <ellipse cx="30" cy="-36" rx="10" ry="6" fill="#FF9E8A" opacity="0.55" />
            {/* Eyes */}
            <g transform={`translate(-20, -48) scale(1, ${eyeScaleY})`}>
              <circle cx="0" cy="0" r="7.5" fill="#2A1D15" />
              <circle cx="2.5" cy="-2.5" r="2.5" fill="#FFFFFF" />
            </g>
            <g transform={`translate(20, -48) scale(1, ${eyeScaleY})`}>
              <circle cx="0" cy="0" r="7.5" fill="#2A1D15" />
              <circle cx="2.5" cy="-2.5" r="2.5" fill="#FFFFFF" />
            </g>
            {/* Teacher glasses */}
            {role === "teacher" ? (
              <g fill="none" stroke="#4B3525" strokeWidth="3">
                <circle cx="-20" cy="-48" r="14" />
                <circle cx="20" cy="-48" r="14" />
                <line x1="-6" y1="-48" x2="6" y2="-48" />
              </g>
            ) : null}
            {/* Mouth */}
            {mouthOpen > 0.15 ? (
              <path
                d={`M -12 -24 Q 0 ${-14 + mouthOpen * 18} 12 -24 Q 0 ${-20 + mouthOpen * 4} -12 -24 Z`}
                fill="#C8534E"
                stroke={outline}
                strokeWidth="3"
              />
            ) : (
              <path
                d="M -12 -24 Q 0 -12 12 -24"
                fill="none"
                stroke={outline}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>
      </g>
    </g>
  );
};
