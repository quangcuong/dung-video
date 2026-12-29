import React from "react";

type ClassroomBackgroundProps = {
  /** Subtle ambient phase in seconds */
  timeSec: number;
  /** Optional headline written on the green classroom board */
  boardTitle?: string;
  boardSubtitle?: string;
};

/**
 * Bright, warm kindergarten classroom SVG backdrop (1920x1080).
 * No external images or network fetches.
 */
export const ClassroomBackground: React.FC<ClassroomBackgroundProps> = ({
  timeSec,
  boardTitle = "",
  boardSubtitle = "",
}) => {
  const floatA = Math.sin(timeSec * 1.4) * 6;
  const floatB = Math.cos(timeSec * 1.1) * 8;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7E6" />
          <stop offset="100%" stopColor="#FCE9C5" />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4B37E" />
          <stop offset="100%" stopColor="#CC9359" />
        </linearGradient>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9EDBFF" />
          <stop offset="100%" stopColor="#DCF4FF" />
        </linearGradient>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1920" height="760" fill="url(#wallGrad)" />

      {/* Festive bunting flags */}
      <path
        d="M 40 90 Q 480 185 960 110 Q 1440 185 1880 90"
        fill="none"
        stroke="#8B6B4D"
        strokeWidth="4"
      />
      {[
        { x: 160, y: 118, c: "#FF6B6B" },
        { x: 300, y: 142, c: "#FFD166" },
        { x: 440, y: 152, c: "#6BCB77" },
        { x: 1480, y: 152, c: "#4D96FF" },
        { x: 1620, y: 142, c: "#FF9F43" },
        { x: 1760, y: 118, c: "#FF7AA2" },
      ].map((f, idx) => (
        <polygon
          key={idx}
          points={`${f.x - 28},${f.y} ${f.x + 28},${f.y} ${f.x},${f.y + 52}`}
          fill={f.c}
          stroke="#6E4E34"
          strokeWidth="2.5"
        />
      ))}

      {/* Left sunlit window */}
      <g transform="translate(90, 210)">
        <rect
          x="0"
          y="0"
          width="280"
          height="320"
          rx="18"
          fill="url(#skyGrad)"
          stroke="#A87449"
          strokeWidth="12"
        />
        <circle cx="205" cy="78" r="34" fill="#FFD95A" />
        <g transform={`translate(${floatA}, 0)`}>
          <ellipse cx="95" cy="112" rx="44" ry="20" fill="#FFFFFF" opacity="0.92" />
          <ellipse cx="122" cy="100" rx="28" ry="18" fill="#FFFFFF" opacity="0.92" />
        </g>
        <line x1="140" y1="0" x2="140" y2="320" stroke="#A87449" strokeWidth="8" />
        <line x1="0" y1="160" x2="280" y2="160" stroke="#A87449" strokeWidth="8" />
      </g>

      {/* Center green classroom board */}
      <g transform="translate(470, 170)">
        <rect
          x="0"
          y="0"
          width="980"
          height="390"
          rx="20"
          fill="#245242"
          stroke="#9E6B3E"
          strokeWidth="16"
        />
        <rect
          x="22"
          y="22"
          width="936"
          height="346"
          rx="12"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="3"
        />
        {boardTitle ? (
          <text
            x="490"
            y={boardSubtitle ? 168 : 210}
            textAnchor="middle"
            fill="#FFFDF5"
            fontSize="66"
            fontWeight="800"
            fontFamily="Arial, Helvetica, sans-serif"
          >
            {boardTitle}
          </text>
        ) : null}
        {boardSubtitle ? (
          <text
            x="490"
            y="256"
            textAnchor="middle"
            fill="#FFE082"
            fontSize="44"
            fontWeight="700"
            fontFamily="Arial, Helvetica, sans-serif"
          >
            {boardSubtitle}
          </text>
        ) : null}
        {/* Chalk tray */}
        <rect x="60" y="384" width="860" height="22" rx="8" fill="#8C5B32" />
        <rect x="160" y="376" width="52" height="10" rx="4" fill="#FFFFFF" />
        <rect x="230" y="376" width="52" height="10" rx="4" fill="#FFD166" />
      </g>

      {/* Right bookshelf & plant */}
      <g transform="translate(1540, 260)">
        <rect
          x="0"
          y="0"
          width="280"
          height="300"
          rx="14"
          fill="#F4D3A1"
          stroke="#9E6B3E"
          strokeWidth="8"
        />
        <line x1="0" y1="100" x2="280" y2="100" stroke="#9E6B3E" strokeWidth="8" />
        <line x1="0" y1="200" x2="280" y2="200" stroke="#9E6B3E" strokeWidth="8" />
        {/* Books */}
        <rect x="24" y="28" width="32" height="68" rx="4" fill="#FF6B6B" />
        <rect x="60" y="36" width="28" height="60" rx="4" fill="#4D96FF" />
        <rect x="92" y="24" width="34" height="72" rx="4" fill="#6BCB77" />
        <rect x="178" y="34" width="30" height="62" rx="4" fill="#FFD166" />
        <rect x="212" y="26" width="36" height="70" rx="4" fill="#FF7AA2" />
        {/* Second shelf blocks */}
        <rect x="34" y="136" width="54" height="58" rx="8" fill="#FF9F43" />
        <circle cx="145" cy="166" r="28" fill="#4D96FF" />
        <polygon points="210,194 240,136 268,194" fill="#6BCB77" />
      </g>

      {/* Floor */}
      <rect x="0" y="760" width="1920" height="320" fill="url(#floorGrad)" />
      <line x1="0" y1="760" x2="1920" y2="760" stroke="#9E6B3E" strokeWidth="8" />
      {[120, 360, 600, 840, 1080, 1320, 1560, 1800].map((fx) => (
        <line
          key={fx}
          x1={fx}
          y1="760"
          x2={fx + (fx - 960) * 0.25}
          y2="1080"
          stroke="rgba(120, 74, 34, 0.22)"
          strokeWidth="4"
        />
      ))}

      {/* Soft round classroom rug */}
      <ellipse cx="960" cy="875" rx="640" ry="72" fill="#FFF2D6" opacity="0.55" />
      <ellipse
        cx="960"
        cy="875"
        rx="580"
        ry="58"
        fill="none"
        stroke="#FF9F43"
        strokeWidth="6"
        strokeDasharray="18 14"
        opacity="0.55"
      />

      {/* Ambient decorative stars */}
      <g opacity="0.65">
        <circle cx="430" cy={210 + floatA} r="7" fill="#FFD166" />
        <circle cx="1495" cy={205 + floatB} r="8" fill="#FF7AA2" />
        <circle cx="385" cy={430 - floatB} r="6" fill="#6BCB77" />
      </g>
    </svg>
  );
};
