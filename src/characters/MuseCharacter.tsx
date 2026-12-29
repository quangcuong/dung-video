import React from "react";

export type MusePose = {
  /** Horizontal offset inside parent SVG */
  x: number;
  /** Vertical ground position (feet rest near y) */
  y: number;
  /** Scale factor (1 = ~420px tall) */
  scale?: number;
  /** Facing direction: 1 = right, -1 = left */
  facing?: 1 | -1;
  /** Pelvis vertical bob in px (positive = down) */
  bobY?: number;
  /** Torso forward/side lean in degrees (for polite bow, never full-body wobble) */
  torsoTilt?: number;
  /** Head nod/tilt in degrees relative to torso */
  headTilt?: number;
  /** Left arm angles (deg, 0 = hanging straight down, negative = outward/up) */
  leftShoulder?: number;
  leftElbow?: number;
  /** Right arm angles (deg, 0 = hanging straight down, positive = outward/up) */
  rightShoulder?: number;
  rightElbow?: number;
  /** Left leg angles (deg, 0 = straight down) */
  leftHip?: number;
  leftKnee?: number;
  /** Right leg angles (deg, 0 = straight down) */
  rightHip?: number;
  rightKnee?: number;
  /** Mouth openness 0..1 */
  mouthOpen?: number;
  /** Eye blink 0 = open, 1 = closed */
  blink?: number;
  /** Smile amount 0..1 */
  smile?: number;
  /** Optional raised hand fingers count (1..5) for counting visual cue */
  showFingers?: number;
  /** Highlight cheeks when happy/shy */
  blush?: number;
};

/**
 * Muse — round, chubby cream-furred mascot with real hierarchical joints:
 * hip -> knee -> foot, shoulder -> elbow -> paw, pelvis -> torso -> head.
 */
export const MuseCharacter: React.FC<MusePose> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  bobY = 0,
  torsoTilt = 0,
  headTilt = 0,
  leftShoulder = 18,
  leftElbow = -12,
  rightShoulder = -18,
  rightElbow = 12,
  leftHip = 0,
  leftKnee = 0,
  rightHip = 0,
  rightKnee = 0,
  mouthOpen = 0.25,
  blink = 0,
  smile = 0.8,
  blush = 0.55,
}) => {
  const furMain = "#FFF5DF";
  const furShade = "#ECD7B3";
  const bellyColor = "#FFFBF0";
  const outline = "#5C422B";
  const innerEar = "#F7B7A3";
  const noseColor = "#6B442D";
  const pawPad = "#F2A699";

  const eyeScaleY = Math.max(0.08, 1 - blink);
  const mouthHeight = 4 + mouthOpen * 18;
  const mouthCurve = 6 + smile * 14;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}>
      {/* Soft ground contact shadow */}
      <ellipse cx="0" cy="4" rx="88" ry="18" fill="rgba(72, 48, 24, 0.2)" />

      {/* Pelvis / Hip root (feet remain planted cleanly via leg angles) */}
      <g transform={`translate(0, ${-108 + bobY})`}>
        {/* Left Leg (back/left) */}
        <g transform={`translate(-40, 26) rotate(${leftHip})`}>
          {/* Thigh */}
          <rect
            x="-21"
            y="-4"
            width="42"
            height="50"
            rx="21"
            fill={furShade}
            stroke={outline}
            strokeWidth="4.5"
          />
          {/* Knee joint */}
          <g transform={`translate(0, 38) rotate(${leftKnee})`}>
            {/* Calf */}
            <rect
              x="-19"
              y="-4"
              width="38"
              height="44"
              rx="19"
              fill={furMain}
              stroke={outline}
              strokeWidth="4.5"
            />
            {/* Plump foot */}
            <ellipse
              cx="8"
              cy="38"
              rx="28"
              ry="15"
              fill={furMain}
              stroke={outline}
              strokeWidth="4.5"
            />
            <circle cx="14" cy="41" r="4" fill={pawPad} opacity="0.7" />
            <circle cx="24" cy="39" r="3.5" fill={pawPad} opacity="0.7" />
          </g>
        </g>

        {/* Right Leg (front/right) */}
        <g transform={`translate(40, 26) rotate(${rightHip})`}>
          <rect
            x="-21"
            y="-4"
            width="42"
            height="50"
            rx="21"
            fill={furShade}
            stroke={outline}
            strokeWidth="4.5"
          />
          <g transform={`translate(0, 38) rotate(${rightKnee})`}>
            <rect
              x="-19"
              y="-4"
              width="38"
              height="44"
              rx="19"
              fill={furMain}
              stroke={outline}
              strokeWidth="4.5"
            />
            <ellipse
              cx="8"
              cy="38"
              rx="28"
              ry="15"
              fill={furMain}
              stroke={outline}
              strokeWidth="4.5"
            />
            <circle cx="14" cy="41" r="4" fill={pawPad} opacity="0.7" />
            <circle cx="24" cy="39" r="3.5" fill={pawPad} opacity="0.7" />
          </g>
        </g>

        {/* Upper Body / Torso rotates around pelvis hip line */}
        <g transform={`rotate(${torsoTilt})`}>
          {/* Little fluffy tail */}
          <circle
            cx="-92"
            cy="-22"
            r="22"
            fill={furMain}
            stroke={outline}
            strokeWidth="4.5"
          />

          {/* Left Arm (behind torso slightly) */}
          <g transform={`translate(-86, -86) rotate(${leftShoulder})`}>
            {/* Upper arm */}
            <rect
              x="-18"
              y="-8"
              width="36"
              height="52"
              rx="18"
              fill={furShade}
              stroke={outline}
              strokeWidth="4.5"
            />
            {/* Elbow joint */}
            <g transform={`translate(0, 38) rotate(${leftElbow})`}>
              {/* Forearm */}
              <rect
                x="-16"
                y="-6"
                width="32"
                height="48"
                rx="16"
                fill={furMain}
                stroke={outline}
                strokeWidth="4.5"
              />
              {/* Round plump paw */}
              <circle
                cx="0"
                cy="42"
                r="19"
                fill={furMain}
                stroke={outline}
                strokeWidth="4.5"
              />
              <circle cx="0" cy="44" r="7" fill={pawPad} opacity="0.75" />
            </g>
          </g>

          {/* Big round chubby belly & torso */}
          <ellipse
            cx="0"
            cy="-48"
            rx="102"
            ry="94"
            fill={furMain}
            stroke={outline}
            strokeWidth="5"
          />
          {/* Belly patch */}
          <ellipse
            cx="6"
            cy="-34"
            rx="68"
            ry="64"
            fill={bellyColor}
            stroke="#E7D3AE"
            strokeWidth="3"
          />
          {/* Cute scarf badge */}
          <path
            d="M -62 -118 Q 0 -92 62 -118 L 56 -96 Q 0 -72 -56 -96 Z"
            fill="#FF7D5D"
            stroke={outline}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle
            cx="28"
            cy="-96"
            r="11"
            fill="#FFD166"
            stroke={outline}
            strokeWidth="3"
          />

          {/* Right Arm (in front of torso) */}
          <g transform={`translate(86, -86) rotate(${rightShoulder})`}>
            <rect
              x="-18"
              y="-8"
              width="36"
              height="52"
              rx="18"
              fill={furShade}
              stroke={outline}
              strokeWidth="4.5"
            />
            <g transform={`translate(0, 38) rotate(${rightElbow})`}>
              <rect
                x="-16"
                y="-6"
                width="32"
                height="48"
                rx="16"
                fill={furMain}
                stroke={outline}
                strokeWidth="4.5"
              />
              <circle
                cx="0"
                cy="42"
                r="19"
                fill={furMain}
                stroke={outline}
                strokeWidth="4.5"
              />
              <circle cx="0" cy="44" r="7" fill={pawPad} opacity="0.75" />
            </g>
          </g>

          {/* Head with neck pivot */}
          <g transform={`translate(0, -128) rotate(${headTilt})`}>
            {/* Ears */}
            <circle
              cx="-62"
              cy="-96"
              r="28"
              fill={furMain}
              stroke={outline}
              strokeWidth="4.5"
            />
            <circle cx="-62" cy="-96" r="15" fill={innerEar} />
            <circle
              cx="62"
              cy="-96"
              r="28"
              fill={furMain}
              stroke={outline}
              strokeWidth="4.5"
            />
            <circle cx="62" cy="-96" r="15" fill={innerEar} />

            {/* Round chubby head */}
            <ellipse
              cx="0"
              cy="-56"
              rx="88"
              ry="76"
              fill={furMain}
              stroke={outline}
              strokeWidth="5"
            />
            {/* Forehead tuft */}
            <path
              d="M -14 -130 Q 0 -146 10 -128 Q 22 -140 20 -124"
              fill={furMain}
              stroke={outline}
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Rosy cheeks */}
            <ellipse
              cx="-48"
              cy="-38"
              rx="18"
              ry="11"
              fill="#FF9E8A"
              opacity={blush}
            />
            <ellipse
              cx="48"
              cy="-38"
              rx="18"
              ry="11"
              fill="#FF9E8A"
              opacity={blush}
            />

            {/* Eyes */}
            <g transform={`translate(-32, -62) scale(1, ${eyeScaleY})`}>
              <ellipse cx="0" cy="0" rx="11" ry="13" fill="#2F2117" />
              <circle cx="3.5" cy="-4.5" r="4" fill="#FFFFFF" />
            </g>
            <g transform={`translate(32, -62) scale(1, ${eyeScaleY})`}>
              <ellipse cx="0" cy="0" rx="11" ry="13" fill="#2F2117" />
              <circle cx="3.5" cy="-4.5" r="4" fill="#FFFFFF" />
            </g>

            {/* Snout */}
            <ellipse cx="0" cy="-36" rx="28" ry="20" fill={bellyColor} />
            <ellipse cx="0" cy="-44" rx="12" ry="8.5" fill={noseColor} />
            <ellipse cx="-3" cy="-46.5" rx="3.5" ry="2" fill="#FFFFFF" opacity="0.55" />

            {/* Expressive talking mouth */}
            {mouthOpen > 0.12 ? (
              <path
                d={`M -16 -28 Q 0 ${-28 + mouthCurve + mouthHeight} 16 -28 Q 0 ${-28 + mouthHeight * 0.25} -16 -28 Z`}
                fill="#C8534E"
                stroke={outline}
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d={`M -16 -28 Q 0 ${-28 + mouthCurve} 16 -28`}
                fill="none"
                stroke={outline}
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>
      </g>
    </g>
  );
};
