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
import { MuseCharacter } from "../characters/MuseCharacter";
import { KidFriend } from "../characters/KidFriend";
import { HandwashingBackground } from "./HandwashingBackground";

export type HandwashingSceneId =
  | "intro"
  | "germs"
  | "six_steps"
  | "when_to_wash"
  | "chant"
  | "qa_end";

export type HandwashingSceneConfig = {
  id: HandwashingSceneId;
  title: string;
  startSec: number;
  endSec: number;
  boardTitle: string;
  boardSubtitle: string;
  subtitle: string;
  badge?: string;
};

export type HandwashingEp1Props = {
  channelName: string;
  episodeTitle: string;
  durationInSeconds: number;
  narrationStart: number;
  hasNarration: boolean;
  hasMusic: boolean;
  narrationFile?: string;
  musicFile?: string;
  musicVolume?: number;
  scenes: HandwashingSceneConfig[];
};

export const defaultHandwashingEp1Props: HandwashingEp1Props = {
  channelName: "Đọc truyện bé nghe",
  episodeTitle: "Kỹ năng sống tập 1 — Rửa tay đúng cách",
  durationInSeconds: 495,
  narrationStart: 0.5,
  hasNarration: false,
  hasMusic: false,
  narrationFile: "narration.mp3",
  musicFile: "music.wav",
  musicVolume: 0.12,
  scenes: [
    {
      id: "intro",
      title: "Mở đầu",
      startSec: 0,
      endSec: 50,
      boardTitle: "Rửa tay trước khi ăn!",
      boardSubtitle: "Kỹ năng sống — Tập 1",
      subtitle: "Tay Muse dính cát rồi! Phải rửa tay sạch trước khi cầm bánh nhé!",
      badge: "Tập 1: Rửa tay",
    },
    {
      id: "germs",
      title: "Vi khuẩn vô hình",
      startSec: 50,
      endSec: 110,
      boardTitle: "Vi khuẩn vô hình",
      boardSubtitle: "Tay nhìn sạch vẫn cần rửa xà phòng!",
      subtitle: "Các bạn vi khuẩn nhỏ xíu thích trốn trên tay và làm bé đau bụng đấy!",
      badge: "Nhìn kỹ nào!",
    },
    {
      id: "six_steps",
      title: "6 bước rửa tay",
      startSec: 110,
      endSec: 270,
      boardTitle: "6 bước rửa tay sạch",
      boardSubtitle: "Làm cùng Muse nhé!",
      subtitle: "Cùng Muse làm thật 6 bước rửa tay với xà phòng trong 20 giây!",
    },
    {
      id: "when_to_wash",
      title: "Khi nào rửa tay?",
      startSec: 270,
      endSec: 350,
      boardTitle: "Khi nào cần rửa tay?",
      boardSubtitle: "3 thời điểm bé cần nhớ!",
      subtitle: "Trước khi ăn, sau khi đi vệ sinh và sau khi chơi ngoài sân!",
      badge: "3 lúc cần nhớ",
    },
    {
      id: "chant",
      title: "Hát vận động",
      startSec: 350,
      endSec: 410,
      boardTitle: "Bài hát rửa tay",
      boardSubtitle: "Chà tay theo nhịp nào!",
      subtitle: "Xoa xoa xà phòng, rửa sạch kẽ tay, đôi tay thơm tho mỗi ngày!",
      badge: "Hát cùng Muse!",
    },
    {
      id: "qa_end",
      title: "Chơi cùng ba mẹ & Kết",
      startSec: 410,
      endSec: 495,
      boardTitle: "Đôi tay sạch sẽ!",
      boardSubtitle: "Tập sau: Qua đường an toàn!",
      subtitle: "Ba mẹ cùng bé rửa tay thật ở bồn rửa nhé! Hẹn tập sau qua đường an toàn!",
    },
  ],
};

const SIX_STEPS = [
  {
    step: 1,
    title: "Bước 1: Làm ướt tay",
    sub: "Mở vòi nước nhẹ nhàng",
    subtitle: "Bước 1: Làm ướt hai bàn tay dưới vòi nước sạch!",
    waterOn: true,
    bubbles: false,
    towel: false,
  },
  {
    step: 2,
    title: "Bước 2: Xoa lòng bàn tay",
    sub: "Lấy xà phòng và xoa đều",
    subtitle: "Bước 2: Lấy xà phòng, xoa hai lòng bàn tay vào nhau!",
    waterOn: false,
    bubbles: true,
    towel: false,
  },
  {
    step: 3,
    title: "Bước 3: Chà mu bàn tay",
    sub: "Chà kỹ cả kẽ ngón tay",
    subtitle: "Bước 3: Chà mu bàn tay và luồn sạch từng kẽ ngón tay!",
    waterOn: false,
    bubbles: true,
    towel: false,
  },
  {
    step: 4,
    title: "Bước 4: Xoay đầu ngón tay",
    sub: "Đếm chậm 20 giây nhé!",
    subtitle: "Bước 4: Xoay đầu ngón tay trong lòng bàn tay — đếm chậm 20 giây!",
    waterOn: false,
    bubbles: true,
    towel: false,
  },
  {
    step: 5,
    title: "Bước 5: Xả sạch bọt",
    sub: "Rửa sạch dưới vòi nước",
    subtitle: "Bước 5: Rửa sạch xà phòng dưới vòi nước cho bọt trôi hết!",
    waterOn: true,
    bubbles: false,
    towel: false,
  },
  {
    step: 6,
    title: "Bước 6: Lau khô tay",
    sub: "Dùng khăn sạch lau khô",
    subtitle: "Bước 6: Lau khô hai bàn tay bằng khăn sạch thật gọn gàng!",
    waterOn: false,
    bubbles: false,
    towel: true,
  },
];

const WHEN_CASES = [
  {
    label: "1. Trước khi ăn cơm",
    subtitle: "Trước khi ăn cơm — Muse chạy đi rửa tay sạch đã nhé!",
    color: "#FF9F43",
  },
  {
    label: "2. Sau khi đi vệ sinh",
    subtitle: "Sau khi đi vệ sinh — luôn nhớ rửa tay với xà phòng!",
    color: "#4D96FF",
  },
  {
    label: "3. Sau khi chơi ngoài sân",
    subtitle: "Sau khi chơi cát, chơi bóng ngoài sân — tay sạch bụng khỏe!",
    color: "#6BCB77",
  },
];

/** Friendly magnified hand with playful cartoon germs (never scary) */
const MagnifiedGermHand: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const germs = [
    { x: -72, y: -74, color: "#FF7AA2", r: 24, phase: 0 },
    { x: 18, y: -116, color: "#7BD389", r: 22, phase: 1.3 },
    { x: 84, y: -42, color: "#FFB703", r: 20, phase: 2.4 },
    { x: -24, y: 12, color: "#8ECAE6", r: 26, phase: 3.1 },
    { x: 42, y: 38, color: "#C77DFF", r: 18, phase: 4.2 },
  ];

  return (
    <g transform="translate(960, 560)">
      {/* Magnifier ring */}
      <circle cx="0" cy="0" r="215" fill="#FFFFFF" stroke="#4D96FF" strokeWidth="16" />
      <line x1="154" y1="154" x2="275" y2="275" stroke="#4D96FF" strokeWidth="30" strokeLinecap="round" />

      {/* Plump Muse paw close-up */}
      <g transform="translate(0, 18)">
        <rect x="-86" y="-128" width="38" height="106" rx="19" fill="#FFF5DF" stroke="#5C422B" strokeWidth="5" transform="rotate(-16 -67 -75)" />
        <rect x="-36" y="-148" width="40" height="122" rx="20" fill="#FFF5DF" stroke="#5C422B" strokeWidth="5" />
        <rect x="18" y="-134" width="38" height="110" rx="19" fill="#FFF5DF" stroke="#5C422B" strokeWidth="5" transform="rotate(12 37 -79)" />
        <rect x="64" y="-98" width="34" height="86" rx="17" fill="#FFF5DF" stroke="#5C422B" strokeWidth="5" transform="rotate(26 81 -55)" />
        <rect x="-118" y="-26" width="40" height="84" rx="20" fill="#FFF5DF" stroke="#5C422B" strokeWidth="5" transform="rotate(-38 -98 16)" />
        <rect x="-78" y="-44" width="160" height="132" rx="64" fill="#FFF5DF" stroke="#5C422B" strokeWidth="5.5" />
      </g>

      {/* Cute bouncing germs */}
      {germs.map((g, i) => {
        const hopY = Math.abs(Math.sin(timeSec * 3.8 + g.phase)) * -18;
        const wiggle = Math.sin(timeSec * 4.5 + g.phase) * 8;
        return (
          <g key={i} transform={`translate(${g.x + wiggle}, ${g.y + hopY})`}>
            <circle cx="0" cy="0" r={g.r} fill={g.color} stroke="#4B3525" strokeWidth="3.5" />
            <circle cx={-g.r * 0.3} cy={-g.r * 0.15} r="4" fill="#2F2117" />
            <circle cx={g.r * 0.3} cy={-g.r * 0.15} r="4" fill="#2F2117" />
            <path
              d={`M ${-g.r * 0.3} ${g.r * 0.25} Q 0 ${g.r * 0.5} ${g.r * 0.3} ${g.r * 0.25}`}
              fill="none"
              stroke="#2F2117"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
  );
};

export const HandwashingEp1: React.FC<HandwashingEp1Props> = ({
  channelName,
  durationInSeconds,
  narrationStart,
  hasNarration,
  hasMusic,
  narrationFile = "narration.mp3",
  musicFile = "music.wav",
  musicVolume = 0.12,
  scenes,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const activeScene =
    scenes.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    scenes[scenes.length - 1];

  const sceneElapsed = Math.max(0, timeSec - activeScene.startSec);
  const sceneDur = Math.max(1, activeScene.endSec - activeScene.startSec);
  const sceneFrame = Math.max(0, Math.round(sceneElapsed * fps));

  const blink = timeSec % 3.9 > 3.72 ? 1 : 0;
  const talkingMouth = Math.abs(Math.sin(timeSec * 6.2)) * 0.62;

  let backdropMode: "sandbox" | "germ_zoom" | "bathroom" | "when_to_wash" = "bathroom";
  let waterOn = false;
  let dynamicBoardTitle = activeScene.boardTitle;
  let dynamicBoardSub = activeScene.boardSubtitle;
  let dynamicSubtitle = activeScene.subtitle;
  let dynamicBadge = activeScene.badge ?? "";

  let museX = 880;
  const museY = 892;
  let museFacing: 1 | -1 = 1;
  let museBob = Math.sin(timeSec * 2.2) * 3;
  let museTorsoTilt = 0;
  let museHeadTilt = 0;
  let museLS = 18;
  let museLE = -12;
  let museRS = -18;
  let museRE = 12;
  let museLH = 0;
  let museLK = 0;
  let museRH = 0;
  let museRK = 0;

  let showTeacher = false;
  let showMuse = true;
  let showBubbles = false;
  let showCleanSparkles = false;
  let showBeatBadge = false;
  let beatPulse = 1;
  let showParentCard = false;
  let showSandSpecks = false;
  let timerText = "";

  if (activeScene.id === "intro") {
    backdropMode = "sandbox";
    showTeacher = true;
    showSandSpecks = true;
    if (sceneElapsed < 14) {
      // Muse plays near sandbox
      museX = 430;
      museBob = Math.abs(Math.sin(timeSec * 3.2)) * -8;
      museLS = -52;
      museLE = -48 + Math.sin(timeSec * 6) * 18;
      museRS = -58;
      museRE = 42 - Math.sin(timeSec * 6) * 18;
    } else if (sceneElapsed < 28) {
      // Runs excitedly toward snack table
      const p = (sceneElapsed - 14) / 14;
      museX = interpolate(p, [0, 1], [430, 1140]);
      const s = Math.sin(timeSec * 8);
      museLH = s * 32;
      museLK = Math.max(0, -s) * 28;
      museRH = -s * 32;
      museRK = Math.max(0, s) * 28;
      museBob = Math.abs(Math.cos(timeSec * 8)) * -16;
      museLS = -s * 30;
      museRS = s * 30;
    } else {
      // Teacher gently reminds Muse
      museX = 1120;
      museFacing = -1;
      museHeadTilt = 6;
      museLS = -42;
      museLE = -54;
      museRS = -48;
      museRE = 46;
      dynamicBoardTitle = "Tay bẩn rồi!";
      dynamicBoardSub = "Rửa tay sạch trước khi ăn nhé!";
    }
  } else if (activeScene.id === "germs") {
    backdropMode = "germ_zoom";
    showMuse = false;
  } else if (activeScene.id === "six_steps") {
    backdropMode = "bathroom";
    const stepIndex = Math.min(5, Math.floor((sceneElapsed / sceneDur) * 6));
    const currentStep = SIX_STEPS[stepIndex];
    const stepStart = (stepIndex * sceneDur) / 6;
    const stepLocal = sceneElapsed - stepStart;

    waterOn = currentStep.waterOn;
    showBubbles = currentStep.bubbles;
    dynamicBoardTitle = currentStep.title;
    dynamicBoardSub = currentStep.sub;
    dynamicSubtitle = currentStep.subtitle;
    dynamicBadge = `Bước ${currentStep.step}/6`;

    museX = 1040;
    museFacing = 1;
    // Animate realistic arm scrubbing/washing/drying poses
    const scrub = Math.sin(timeSec * 9.5);
    if (currentStep.step === 1 || currentStep.step === 5) {
      museRS = -78;
      museRE = 38 + scrub * 16;
      museLS = -66;
      museLE = 34 - scrub * 16;
      museTorsoTilt = 8;
    } else if (currentStep.step === 2 || currentStep.step === 3 || currentStep.step === 4) {
      museLS = -48 + scrub * 12;
      museLE = -82 + scrub * 22;
      museRS = 48 - scrub * 12;
      museRE = 82 - scrub * 22;
      museHeadTilt = Math.sin(timeSec * 4) * 5;
      // Show 20-second slow count progress during steps 2-4
      const scrubStart = sceneDur / 6;
      const scrubElapsed = Math.max(0, sceneElapsed - scrubStart);
      const countSec = Math.min(20, Math.floor((scrubElapsed / (sceneDur * 0.5)) * 20) + 1);
      timerText = `Đếm chậm: ${countSec}/20s`;
    } else {
      // Towel dry
      museLS = -54 + scrub * 18;
      museLE = -70;
      museRS = 54 + scrub * 18;
      museRE = 70;
      museBob = Math.sin(stepLocal * 3) * 4;
      showCleanSparkles = true;
    }
  } else if (activeScene.id === "when_to_wash") {
    backdropMode = "when_to_wash";
    const idx = Math.min(2, Math.floor((sceneElapsed / sceneDur) * 3));
    const local = sceneElapsed - (idx * sceneDur) / 3;
    const item = WHEN_CASES[idx];
    waterOn = true;
    dynamicBoardTitle = item.label;
    dynamicBoardSub = "Muse tự chạy đi rửa tay!";
    dynamicSubtitle = item.subtitle;
    dynamicBadge = `${idx + 1}/3`;

    // Muse walks cheerfully toward the sink in each vignette
    const p = Math.min(1, local / 7);
    museX = interpolate(p, [0, 1], [320, 1020]);
    if (p < 1) {
      const s = Math.sin(timeSec * 7.2);
      museLH = s * 28;
      museLK = Math.max(0, -s) * 24;
      museRH = -s * 28;
      museRK = Math.max(0, s) * 24;
      museBob = Math.abs(Math.cos(timeSec * 7.2)) * -12;
      museLS = -s * 26;
      museRS = s * 26;
    } else {
      museRS = -76;
      museRE = 36 + Math.sin(timeSec * 9) * 14;
      museLS = -64;
      museLE = 32 - Math.sin(timeSec * 9) * 14;
      showBubbles = true;
    }
  } else if (activeScene.id === "chant") {
    backdropMode = "bathroom";
    showBubbles = true;
    showBeatBadge = true;
    const beatPhase = (timeSec * 112) / 60;
    const scrub = Math.sin(beatPhase * Math.PI * 2);
    beatPulse = 1 + Math.abs(Math.sin(beatPhase * Math.PI)) * 0.14;
    museX = 960;
    museLS = -50 + scrub * 14;
    museLE = -84 + scrub * 20;
    museRS = 50 - scrub * 14;
    museRE = 84 - scrub * 20;
    museBob = -Math.abs(Math.sin(beatPhase * Math.PI)) * 16;
    museLK = Math.abs(Math.sin(beatPhase * Math.PI)) * 16;
    museRK = Math.abs(Math.sin(beatPhase * Math.PI)) * 16;
    museHeadTilt = Math.sin(beatPhase * Math.PI * 0.5) * 6;
  } else if (activeScene.id === "qa_end") {
    backdropMode = "bathroom";
    showTeacher = true;
    showParentCard = true;
    showCleanSparkles = true;
    museX = 1040;
    // Muse proudly holds up both sparkling clean hands and waves
    museLS = -118;
    museLE = -28 + Math.sin(timeSec * 7) * 18;
    museRS = -118;
    museRE = 28 + Math.sin(timeSec * 7) * 18;
    museBob = Math.abs(Math.sin(timeSec * 3.5)) * -8;
  }

  const badgePop = spring({
    frame: sceneFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const progressRatio = Math.min(1, Math.max(0, timeSec / Math.max(1, durationInSeconds)));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#E6F7FF",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      <HandwashingBackground
        mode={backdropMode}
        timeSec={timeSec}
        waterOn={waterOn}
        boardTitle={dynamicBoardTitle}
        boardSubtitle={dynamicBoardSub}
      />

      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {activeScene.id === "germs" ? <MagnifiedGermHand timeSec={timeSec} /> : null}

        {showTeacher ? (
          <KidFriend
            role="teacher"
            x={backdropMode === "sandbox" ? 1520 : 520}
            y={892}
            scale={1.06}
            facing={backdropMode === "sandbox" ? -1 : 1}
            bobY={Math.sin(timeSec * 2) * 2}
            rightShoulder={-64}
            rightElbow={24 + Math.sin(timeSec * 3.5) * 10}
            mouthOpen={talkingMouth * 0.7}
            blink={blink}
          />
        ) : null}

        {showMuse ? (
          <MuseCharacter
            x={museX}
            y={museY}
            scale={1.12}
            facing={museFacing}
            bobY={museBob}
            torsoTilt={museTorsoTilt}
            headTilt={museHeadTilt}
            leftShoulder={museLS}
            leftElbow={museLE}
            rightShoulder={museRS}
            rightElbow={museRE}
            leftHip={museLH}
            leftKnee={museLK}
            rightHip={museRH}
            rightKnee={museRK}
            mouthOpen={talkingMouth}
            blink={blink}
            smile={0.9}
          />
        ) : null}

        {/* Sand specks when hands are dirty */}
        {showSandSpecks ? (
          <g fill="#C98A52" opacity="0.85">
            <circle cx={museX + 92} cy={museY - 122} r="6" />
            <circle cx={museX + 106} cy={museY - 110} r="5" />
            <circle cx={museX - 90} cy={museY - 118} r="5" />
          </g>
        ) : null}

        {/* Floating soap bubbles */}
        {showBubbles ? (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const bx = museX + (i - 2.5) * 48 + Math.sin(timeSec * 2.6 + i) * 18;
              const by = 640 - ((timeSec * 52 + i * 38) % 210);
              const r = 14 + (i % 3) * 7;
              return (
                <circle
                  key={i}
                  cx={bx}
                  cy={by}
                  r={r}
                  fill="rgba(255,255,255,0.68)"
                  stroke="#74C7FF"
                  strokeWidth="3.5"
                />
              );
            })}
          </g>
        ) : null}

        {/* Clean hand twinkle stars */}
        {showCleanSparkles ? (
          <g fill="#FFD166" stroke="#FF9F43" strokeWidth="2.5">
            {[
              { x: museX - 165, y: 590 },
              { x: museX + 165, y: 580 },
              { x: museX + 115, y: 510 },
            ].map((sp, i) => {
              const s = 0.8 + Math.abs(Math.sin(timeSec * 5 + i)) * 0.45;
              return (
                <polygon
                  key={i}
                  points="0,-20 5,-5 20,0 5,5 0,20 -5,5 -20,0 -5,-5"
                  transform={`translate(${sp.x}, ${sp.y}) scale(${s})`}
                />
              );
            })}
          </g>
        ) : null}
      </svg>

      {/* Channel pill */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 36,
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          border: "4px solid #4D96FF",
          borderRadius: 999,
          padding: "10px 26px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
        }}
      >
        <span style={{ fontSize: 28, fontWeight: 800, color: "#2B59C3" }}>
          {channelName}
        </span>
        <span style={{ fontSize: 24, fontWeight: 700, color: "#E67E22" }}>
          • {activeScene.title}
        </span>
      </div>

      {/* Step / vocab badge */}
      {dynamicBadge ? (
        <div
          style={{
            position: "absolute",
            top: 28,
            right: 36,
            transform: `scale(${interpolate(badgePop, [0, 1], [0.85, 1])})`,
            backgroundColor: "#6BCB77",
            color: "#FFFFFF",
            fontSize: 32,
            fontWeight: 800,
            padding: "12px 28px",
            borderRadius: 20,
            border: "4px solid #FFFFFF",
            boxShadow: "0 6px 18px rgba(0,0,0,0.16)",
          }}
        >
          {dynamicBadge}
        </div>
      ) : null}

      {/* 20-second scrub timer */}
      {timerText ? (
        <div
          style={{
            position: "absolute",
            top: 112,
            right: 36,
            backgroundColor: "#FFD166",
            color: "#5C422B",
            fontSize: 30,
            fontWeight: 900,
            padding: "10px 26px",
            borderRadius: 18,
            border: "4px solid #5C422B",
            boxShadow: "0 6px 18px rgba(0,0,0,0.14)",
          }}
        >
          {timerText}
        </div>
      ) : null}

      {/* Beat badge in chant scene */}
      {showBeatBadge ? (
        <div
          style={{
            position: "absolute",
            top: 240,
            right: 120,
            transform: `scale(${beatPulse})`,
            backgroundColor: "#FF7AA2",
            color: "#FFFFFF",
            fontSize: 36,
            fontWeight: 900,
            padding: "18px 34px",
            borderRadius: 28,
            border: "5px solid #FFFFFF",
            boxShadow: "0 8px 22px rgba(0,0,0,0.15)",
          }}
        >
          Xoa tay nào!
        </div>
      ) : null}

      {/* Parent guidance card */}
      {showParentCard ? (
        <div
          style={{
            position: "absolute",
            bottom: 168,
            right: 48,
            maxWidth: 540,
            backgroundColor: "rgba(255, 255, 255, 0.96)",
            border: "4px solid #6BCB77",
            borderRadius: 22,
            padding: "16px 24px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.14)",
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: "#2D6A4F", marginBottom: 6 }}>
            Gợi ý cho ba mẹ:
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#3D2B1F", lineHeight: 1.35 }}>
            Cùng bé ra bồn rửa thực hành đủ 6 bước và khen bé khi đôi tay thơm sạch nhé!
          </div>
        </div>
      ) : null}

      {/* Large subtitle bar */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 34,
          backgroundColor: "rgba(22, 48, 72, 0.88)",
          border: "4px solid #74C7FF",
          borderRadius: 26,
          padding: "20px 36px",
          textAlign: "center",
          boxShadow: "0 8px 24px rgba(0,0,0,0.32)",
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.28,
          }}
        >
          {dynamicSubtitle}
        </div>
      </div>

      {/* Progress strip */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 10,
          backgroundColor: "rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            width: `${progressRatio * 100}%`,
            height: "100%",
            backgroundColor: "#4D96FF",
          }}
        />
      </div>

      {hasNarration ? (
        <Sequence from={Math.round(narrationStart * fps)}>
          <Audio src={staticFile(narrationFile)} />
        </Sequence>
      ) : null}
      {hasMusic ? (
        <Audio src={staticFile(musicFile)} volume={musicVolume} loop />
      ) : null}
    </AbsoluteFill>
  );
};
