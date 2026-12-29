import React from "react";

export type HandwashingBackdropMode = "sandbox" | "germ_zoom" | "bathroom" | "when_to_wash";

type HandwashingBackgroundProps = {
  mode: HandwashingBackdropMode;
  timeSec: number;
  waterOn?: boolean;
  boardTitle?: string;
  boardSubtitle?: string;
};

/**
 * Cheerful SVG backdrops for Life Skills Ep 1 — Handwashing (1920x1080).
 * No external images or network fetches.
 */
export const HandwashingBackground: React.FC<HandwashingBackgroundProps> = ({
  mode,
  timeSec,
  waterOn = false,
  boardTitle = "",
  boardSubtitle = "",
}) => {
  const cloudShift = Math.sin(timeSec * 0.9) * 14;
  const waterWave = Math.sin(timeSec * 14) * 5;

  if (mode === "sandbox") {
    return (
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8FD3FF" />
            <stop offset="100%" stopColor="#E1F5FF" />
          </linearGradient>
          <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86D97C" />
            <stop offset="100%" stopColor="#5CB85C" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1920" height="680" fill="url(#skyDay)" />
        {/* Sun */}
        <circle cx="1680" cy="150" r="68" fill="#FFD95A" />
        {/* Clouds */}
        <g transform={`translate(${cloudShift}, 0)`}>
          <ellipse cx="340" cy="150" rx="84" ry="34" fill="#FFFFFF" opacity="0.92" />
          <ellipse cx="400" cy="130" rx="52" ry="30" fill="#FFFFFF" opacity="0.92" />
        </g>
        <g transform={`translate(${-cloudShift * 0.7}, 0)`}>
          <ellipse cx="1120" cy="120" rx="72" ry="30" fill="#FFFFFF" opacity="0.9" />
          <ellipse cx="1175" cy="105" rx="46" ry="26" fill="#FFFFFF" opacity="0.9" />
        </g>
        {/* Grass */}
        <rect x="0" y="660" width="1920" height="420" fill="url(#grassGrad)" />
        {/* Sandbox on left */}
        <ellipse cx="430" cy="840" rx="300" ry="86" fill="#F6D58E" stroke="#B67C46" strokeWidth="14" />
        <ellipse cx="410" cy="825" rx="120" ry="44" fill="#FFE6A8" />
        {/* Toy bucket & shovel */}
        <polygon points="280,790 340,790 330,850 290,850" fill="#FF6B6B" stroke="#5C422B" strokeWidth="4" />
        <line x1="355" y1="845" x2="395" y2="790" stroke="#4D96FF" strokeWidth="9" strokeLinecap="round" />
        {/* Wooden snack table with cupcake on right */}
        <g transform="translate(1320, 680)">
          <rect x="40" y="90" width="24" height="150" fill="#A0673A" />
          <rect x="340" y="90" width="24" height="150" fill="#A0673A" />
          <rect x="0" y="62" width="400" height="36" rx="12" fill="#C98A52" stroke="#6E4626" strokeWidth="5" />
          {/* Plate & cupcake */}
          <ellipse cx="200" cy="58" rx="68" ry="16" fill="#FFFFFF" stroke="#B8C4CC" strokeWidth="4" />
          <polygon points="172,54 228,54 218,24 182,24" fill="#F4B084" stroke="#6E4626" strokeWidth="3.5" />
          <path d="M 168 26 Q 200 -24 232 26 Z" fill="#FF7AA2" stroke="#6E4626" strokeWidth="3.5" />
          <circle cx="200" cy="-2" r="9" fill="#FF4D4F" />
        </g>
        {/* Top sky headline card */}
        {boardTitle ? (
          <g transform="translate(960, 270)">
            <rect x="-420" y="-86" width="840" height="172" rx="28" fill="rgba(255,255,255,0.92)" stroke="#5CB85C" strokeWidth="8" />
            <text x="0" y="-12" textAnchor="middle" fill="#2D6A4F" fontSize="56" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif">
              {boardTitle}
            </text>
            {boardSubtitle ? (
              <text x="0" y="48" textAnchor="middle" fill="#E67E22" fontSize="34" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">
                {boardSubtitle}
              </text>
            ) : null}
          </g>
        ) : null}
      </svg>
    );
  }

  if (mode === "germ_zoom") {
    return (
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="germBg" cx="50%" cy="46%" r="60%">
            <stop offset="0%" stopColor="#FFF9E6" />
            <stop offset="100%" stopColor="#D9F0FF" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="1920" height="1080" fill="url(#germBg)" />
        {/* Soft decorative bokeh circles */}
        {[
          { x: 220, y: 240, r: 90, c: "#B5EAD7" },
          { x: 1690, y: 280, r: 110, c: "#FFDAC1" },
          { x: 280, y: 800, r: 75, c: "#E2F0CB" },
          { x: 1640, y: 780, r: 85, c: "#C7CEEA" },
        ].map((b, i) => (
          <circle
            key={i}
            cx={b.x}
            cy={b.y + Math.sin(timeSec * 1.1 + i) * 14}
            r={b.r}
            fill={b.c}
            opacity="0.45"
          />
        ))}
        {/* Header banner */}
        {boardTitle ? (
          <g transform="translate(960, 175)">
            <rect x="-460" y="-70" width="920" height="140" rx="28" fill="#FFFFFF" stroke="#4D96FF" strokeWidth="8" />
            <text x="0" y="-6" textAnchor="middle" fill="#2B59C3" fontSize="54" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif">
              {boardTitle}
            </text>
            {boardSubtitle ? (
              <text x="0" y="42" textAnchor="middle" fill="#FF6B6B" fontSize="32" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">
                {boardSubtitle}
              </text>
            ) : null}
          </g>
        ) : null}
      </svg>
    );
  }

  // Bathroom / sink backdrop (also used for "when_to_wash")
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="tileWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6F7FF" />
          <stop offset="100%" stopColor="#CCF0FF" />
        </linearGradient>
        <linearGradient id="bathFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CBE8F6" />
          <stop offset="100%" stopColor="#A6D8F0" />
        </linearGradient>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1920" height="760" fill="url(#tileWall)" />
      {/* Tile grid lines */}
      {[160, 320, 480, 640].map((ty) => (
        <line key={ty} x1="0" y1={ty} x2="1920" y2={ty} stroke="rgba(255,255,255,0.65)" strokeWidth="4" />
      ))}
      {[240, 480, 720, 960, 1200, 1440, 1680].map((tx) => (
        <line key={tx} x1={tx} y1="0" x2={tx} y2="760" stroke="rgba(255,255,255,0.55)" strokeWidth="4" />
      ))}

      {/* Board / Sign above sink */}
      <g transform="translate(520, 130)">
        <rect x="0" y="0" width="880" height="220" rx="28" fill="#FFFFFF" stroke="#4D96FF" strokeWidth="10" />
        {boardTitle ? (
          <text x="440" y={boardSubtitle ? 96 : 124} textAnchor="middle" fill="#2B59C3" fontSize="56" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif">
            {boardTitle}
          </text>
        ) : null}
        {boardSubtitle ? (
          <text x="440" y="164" textAnchor="middle" fill="#E67E22" fontSize="34" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">
            {boardSubtitle}
          </text>
        ) : null}
      </g>

      {/* Clean towel hanging on rail (left) */}
      <g transform="translate(170, 380)">
        <rect x="-16" y="0" width="190" height="16" rx="8" fill="#9E6B3E" />
        <rect x="12" y="12" width="134" height="210" rx="18" fill="#FFD166" stroke="#5C422B" strokeWidth="5" />
        <line x1="28" y1="184" x2="130" y2="184" stroke="#FF9F43" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Floor */}
      <rect x="0" y="760" width="1920" height="320" fill="url(#bathFloor)" />
      <line x1="0" y1="760" x2="1920" y2="760" stroke="#7EBAD8" strokeWidth="8" />

      {/* Kid-friendly Sink Basin (right-center) */}
      <g transform="translate(1180, 560)">
        {/* Pedestal */}
        <rect x="128" y="120" width="110" height="220" rx="16" fill="#FFFFFF" stroke="#9CC3D5" strokeWidth="6" />
        {/* Basin */}
        <path
          d="M 0 60 L 366 60 Q 344 166 183 166 Q 22 166 0 60 Z"
          fill="#FFFFFF"
          stroke="#9CC3D5"
          strokeWidth="8"
        />
        {/* Soap pump bottle */}
        <g transform="translate(278, -28)">
          <rect x="0" y="24" width="54" height="72" rx="16" fill="#6BCB77" stroke="#2D6A4F" strokeWidth="4" />
          <rect x="18" y="6" width="18" height="22" fill="#FFFFFF" stroke="#2D6A4F" strokeWidth="3.5" />
          <line x1="6" y1="6" x2="40" y2="6" stroke="#2D6A4F" strokeWidth="6" strokeLinecap="round" />
        </g>
        {/* Faucet */}
        <path
          d="M 183 60 L 183 -14 Q 183 -54 140 -54 L 116 -54 L 116 -30"
          fill="none"
          stroke="#B0BEC5"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="183" cy="52" r="14" fill="#90A4AE" />
        {/* Running water stream */}
        {waterOn ? (
          <g>
            <path
              d={`M 106 -30 Q ${100 + waterWave} 18 106 72 L 126 72 Q ${132 + waterWave} 18 126 -30 Z`}
              fill="#64C5FF"
              opacity="0.88"
            />
            {[0, 1, 2, 3].map((idx) => (
              <circle
                key={idx}
                cx={96 + idx * 14 + Math.sin(timeSec * 12 + idx) * 6}
                cy={68 - Math.abs(Math.sin(timeSec * 10 + idx * 1.4)) * 18}
                r="6"
                fill="#FFFFFF"
                opacity="0.9"
              />
            ))}
          </g>
        ) : null}
      </g>
    </svg>
  );
};
