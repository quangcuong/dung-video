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
import { ClassroomBackground } from "./ClassroomBackground";

export type EpisodeSceneId =
  | "intro"
  | "review1"
  | "name"
  | "five"
  | "boy_girl"
  | "happy_friend"
  | "chant"
  | "qa_end";

export type EpisodeSceneConfig = {
  id: EpisodeSceneId;
  title: string;
  startSec: number;
  endSec: number;
  boardTitle: string;
  boardSubtitle: string;
  subtitle: string;
  vocabBadge?: string;
  pauseStartSec?: number;
  pauseDurationSec?: number;
  pausePrompt?: string;
};

export type EnglishEp2Props = {
  channelName: string;
  episodeTitle: string;
  durationInSeconds: number;
  narrationStart: number;
  hasNarration: boolean;
  hasMusic: boolean;
  narrationFile?: string;
  musicFile?: string;
  musicVolume?: number;
  scenes: EpisodeSceneConfig[];
};

export const defaultEnglishEp2Props: EnglishEp2Props = {
  channelName: "Đọc truyện bé nghe",
  episodeTitle: "Bé học tiếng Anh tập 2 — Tên và tuổi",
  durationInSeconds: 510,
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
      endSec: 40,
      boardTitle: "Hello, friends!",
      boardSubtitle: "Bé học tiếng Anh — Tập 2",
      subtitle: "Hello! = Xin chào! Cùng Muse bước vào lớp học nhé!",
      vocabBadge: "Hello! = Xin chào!",
    },
    {
      id: "review1",
      title: "Ôn tập 1",
      startSec: 40,
      endSec: 100,
      boardTitle: "Ôn tập tập 1",
      boardSubtitle: "bye-bye • please • thank you • sorry",
      subtitle: "Cùng ôn lại: Hello, Bye-bye, Please, Thank you, Sorry!",
    },
    {
      id: "name",
      title: "Từ name",
      startSec: 100,
      endSec: 170,
      boardTitle: "name = tên",
      boardSubtitle: "My name is Muse.",
      subtitle: "My name is Muse. = Tên con là Muse.",
      vocabBadge: "name = tên",
      pauseStartSec: 152,
      pauseDurationSec: 3,
      pausePrompt: "Bé hãy nói to tên của mình nhé!",
    },
    {
      id: "five",
      title: "Từ five",
      startSec: 170,
      endSec: 250,
      boardTitle: "five = năm (5)",
      boardSubtitle: "I am five years old.",
      subtitle: "Five! I am five years old. = Con năm tuổi.",
      vocabBadge: "five = 5",
    },
    {
      id: "boy_girl",
      title: "Từ boy / girl",
      startSec: 250,
      endSec: 320,
      boardTitle: "boy / girl",
      boardSubtitle: "bạn trai / bạn gái",
      subtitle: "I am a boy (bạn trai) • I am a girl (bạn gái)",
      vocabBadge: "boy = bạn trai | girl = bạn gái",
    },
    {
      id: "happy_friend",
      title: "Từ happy + friend",
      startSec: 320,
      endSec: 400,
      boardTitle: "happy • friend",
      boardSubtitle: "We are friends!",
      subtitle: "Happy! We are friends! (happy = vui, friend = bạn)",
      vocabBadge: "happy = vui | friend = bạn",
    },
    {
      id: "chant",
      title: "Hát vận động",
      startSec: 400,
      endSec: 460,
      boardTitle: "Vỗ tay theo nhịp!",
      boardSubtitle: "Hello, my name is Muse!",
      subtitle: "Hello, hello, my name is Muse. I am five, I am happy!",
    },
    {
      id: "qa_end",
      title: "Hỏi đáp & Kết",
      startSec: 460,
      endSec: 510,
      boardTitle: "How old are you?",
      boardSubtitle: "I am five years old!",
      subtitle: "How old are you? = Con mấy tuổi? Hẹn tập sau học màu sắc nhé!",
      pauseStartSec: 472,
      pauseDurationSec: 3,
      pausePrompt: "Bé giơ ngón tay và nói tuổi của mình nhé!",
    },
  ],
};

/** Large, clear 5-finger counting hand overlay for the "five" & hint scenes */
const CountingHandOverlay: React.FC<{
  count: number;
  x: number;
  y: number;
  scale?: number;
}> = ({ count, x, y, scale = 1 }) => {
  const fingers = [
    { num: 1, x: -72, y: 12, w: 30, h: 78, rot: -42 }, // thumb
    { num: 2, x: -42, y: -62, w: 28, h: 112, rot: -12 }, // index
    { num: 3, x: -4, y: -74, w: 29, h: 124, rot: 0 }, // middle
    { num: 4, x: 36, y: -62, w: 28, h: 110, rot: 12 }, // ring
    { num: 5, x: 70, y: -38, w: 24, h: 86, rot: 26 }, // pinky
  ];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft spotlight circle */}
      <circle
        cx="0"
        cy="-10"
        r="128"
        fill="#FFFFFF"
        stroke="#FF9F43"
        strokeWidth="8"
        opacity="0.96"
      />
      {/* Fingers */}
      {fingers.map((f) => {
        const active = count >= f.num;
        const current = count === f.num;
        return (
          <g key={f.num} transform={`translate(${f.x}, ${f.y}) rotate(${f.rot})`}>
            <rect
              x={-f.w / 2}
              y={active ? -f.h * 0.55 : -12}
              width={f.w}
              height={active ? f.h : 42}
              rx={f.w / 2}
              fill={current ? "#FFE066" : active ? "#FFF5DF" : "#E6D5B8"}
              stroke="#5C422B"
              strokeWidth="4.5"
            />
            {active ? (
              <g transform={`translate(0, ${-f.h * 0.55 - 24})`}>
                <circle
                  cx="0"
                  cy="0"
                  r={current ? 24 : 20}
                  fill={current ? "#FF6B6B" : "#4D96FF"}
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                />
                <text
                  x="0"
                  y="9"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="26"
                  fontWeight="800"
                  fontFamily="Arial, Helvetica, sans-serif"
                >
                  {f.num}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
      {/* Palm */}
      <rect
        x="-56"
        y="-10"
        width="112"
        height="96"
        rx="44"
        fill="#FFF5DF"
        stroke="#5C422B"
        strokeWidth="5"
      />
      <text
        x="0"
        y="48"
        textAnchor="middle"
        fill="#5C422B"
        fontSize="44"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        {count > 0 ? count : "?"}
      </text>
    </g>
  );
};

export const EnglishEp2: React.FC<EnglishEp2Props> = ({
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

  // Periodic natural blink every ~3.8s
  const blinkCycle = timeSec % 3.8;
  const blink = blinkCycle > 3.62 ? 1 : 0;

  // Talking mouth rhythm (subtle, child-friendly)
  const talkingMouth = Math.abs(Math.sin(timeSec * 6.5)) * 0.65;

  // Active 3-second pause check
  const pauseActive =
    activeScene.pauseStartSec !== undefined &&
    activeScene.pauseDurationSec !== undefined &&
    timeSec >= activeScene.pauseStartSec &&
    timeSec < activeScene.pauseStartSec + activeScene.pauseDurationSec;
  const pauseRemaining = pauseActive
    ? Math.ceil(
        (activeScene.pauseStartSec ?? 0) +
          (activeScene.pauseDurationSec ?? 0) -
          timeSec
      )
    : 0;
  const pauseProgress = pauseActive
    ? (timeSec - (activeScene.pauseStartSec ?? 0)) /
      Math.max(1, activeScene.pauseDurationSec ?? 1)
    : 0;

  // Default Muse articulated pose
  let museX = 960;
  const museY = 890;
  let museFacing: 1 | -1 = 1;
  let museBob = Math.sin(timeSec * 2.2) * 3;
  let museTorsoTilt = 0;
  let museHeadTilt = 0;
  let museLS = 16;
  let museLE = -12;
  let museRS = -16;
  let museRE = 12;
  let museLH = 0;
  let museLK = 0;
  let museRH = 0;
  let museRK = 0;
  let museMouth = talkingMouth;

  // Dynamic text overrides per scene segment
  let dynamicBoardTitle = activeScene.boardTitle;
  let dynamicBoardSub = activeScene.boardSubtitle;
  let dynamicSubtitle = activeScene.subtitle;

  // Optional secondary characters
  let showTeacher = false;
  let showBoy = false;
  let showGirl = false;
  let boyX = 460;
  let boyFacing: 1 | -1 = 1;
  let boyBob = 0;
  let boyLS = 14;
  let boyLE = -10;
  let boyRS = -14;
  let boyRE = 10;
  let boyLH = 0;
  let boyLK = 0;
  let boyRH = 0;
  let boyRK = 0;

  let girlX = 1460;
  let girlFacing: 1 | -1 = -1;
  let girlBob = 0;
  let girlLS = 14;
  let girlLE = -10;
  let girlRS = -14;
  let girlRE = 10;
  let girlLH = 0;
  let girlLK = 0;
  let girlRH = 0;
  let girlRK = 0;

  let showCountingHand = false;
  let countingNumber = 0;
  let showBeatBadge = false;
  let beatPulse = 1;
  let showParentCard = false;

  if (activeScene.id === "intro") {
    // 0–8s: Muse walks into classroom with real alternating legs & arm swing
    const walkProgress = Math.min(1, sceneElapsed / 8);
    museX = interpolate(walkProgress, [0, 1], [180, 960]);
    if (walkProgress < 1) {
      const stride = Math.sin(timeSec * 6.2);
      museLH = stride * 28;
      museLK = Math.max(0, -stride) * 26;
      museRH = -stride * 28;
      museRK = Math.max(0, stride) * 26;
      museBob = Math.abs(Math.cos(timeSec * 6.2)) * -14;
      museLS = -stride * 30;
      museLE = -22;
      museRS = stride * 30;
      museRE = 22;
    } else {
      // Stop and wave "Hello! Hello, friends!"
      const wave = Math.sin(timeSec * 8.5);
      museRS = -126;
      museRE = 38 + wave * 28;
      museLS = 22;
      museLE = -14;
      museHeadTilt = Math.sin(timeSec * 3) * 4;
      museBob = Math.sin(timeSec * 3.5) * 4;
    }
  } else if (activeScene.id === "review1") {
    // 4 segments: bye-bye, please, thank you, sorry
    const seg = Math.floor((sceneElapsed / sceneDur) * 4);
    const localT = sceneElapsed % (sceneDur / 4);
    if (seg === 0) {
      dynamicBoardTitle = "Bye-bye!";
      dynamicBoardSub = "Tạm biệt!";
      dynamicSubtitle = "Bye-bye! = Tạm biệt! Bé vẫy tay cùng Muse nào!";
      museRS = -132;
      museRE = 35 + Math.sin(localT * 9) * 32;
      museHeadTilt = Math.sin(localT * 3) * 4;
    } else if (seg === 1) {
      dynamicBoardTitle = "Please!";
      dynamicBoardSub = "Làm ơn!";
      dynamicSubtitle = "Please! = Làm ơn! Bé chắp hai tay trước ngực nhé!";
      museLS = -48;
      museLE = -72;
      museRS = 48;
      museRE = 72;
      museHeadTilt = 6;
    } else if (seg === 2) {
      dynamicBoardTitle = "Thank you!";
      dynamicBoardSub = "Cảm ơn!";
      dynamicSubtitle = "Thank you! = Cảm ơn! Mình cúi đầu nhẹ nhé!";
      const bow = Math.max(0, Math.sin(localT * 2.4));
      museTorsoTilt = bow * 16;
      museHeadTilt = bow * 12;
      museLS = -38;
      museLE = -54;
      museRS = 38;
      museRE = 54;
    } else {
      dynamicBoardTitle = "Sorry!";
      dynamicBoardSub = "Xin lỗi!";
      dynamicSubtitle = "Sorry! = Xin lỗi! Cúi đầu thật ngoan nhé!";
      const bow = Math.max(0, Math.sin(localT * 2.2));
      museTorsoTilt = bow * 18;
      museHeadTilt = bow * 14;
      museLS = 44;
      museLE = -48;
      museRS = -24;
      museRE = 28;
    }
  } else if (activeScene.id === "name") {
    showTeacher = true;
    museX = 1120;
    museFacing = -1;
    // Muse points right paw toward own chest ("My name is Muse.")
    if (pauseActive) {
      museRS = -36;
      museRE = 18;
      museLS = 22;
      museLE = -18;
      museMouth = 0;
      museHeadTilt = 5;
      dynamicSubtitle = "Đến lượt bé! Bé hãy nói: My name is ...";
    } else {
      museRS = -58;
      museRE = 98 + Math.sin(timeSec * 4) * 6;
      museHeadTilt = Math.sin(timeSec * 2.5) * 4;
    }
  } else if (activeScene.id === "five") {
    museX = 760;
    showCountingHand = true;
    // Progress through 1 -> 2 -> 3 -> 4 -> 5 then hold 5
    const step = Math.min(5, Math.floor(sceneElapsed / 10) + 1);
    countingNumber = step;
    dynamicBoardTitle = `five = năm (${countingNumber})`;
    dynamicBoardSub =
      countingNumber < 5
        ? `Đếm cùng Muse: ${countingNumber}...`
        : "Five! I am five years old.";
    dynamicSubtitle =
      countingNumber < 5
        ? `Bé giơ ngón tay đếm cùng Muse: ${countingNumber}!`
        : "Five! I am five years old. = Con năm tuổi.";

    // Raise right arm high to show hand
    museRS = -138;
    museRE = 28 + Math.sin(timeSec * 3.5) * 6;
    museBob = Math.abs(Math.sin(timeSec * 3)) * -6;
    museLS = 20;
    museLE = -18;
  } else if (activeScene.id === "boy_girl") {
    showBoy = true;
    showGirl = true;
    museX = 960;

    // Friends walk in during first 7 seconds
    const enter = Math.min(1, sceneElapsed / 7);
    boyX = interpolate(enter, [0, 1], [140, 490]);
    girlX = interpolate(enter, [0, 1], [1780, 1430]);

    if (enter < 1) {
      const s = Math.sin(timeSec * 6);
      boyLH = s * 24;
      boyLK = Math.max(0, -s) * 20;
      boyRH = -s * 24;
      boyRK = Math.max(0, s) * 20;
      boyBob = Math.abs(Math.cos(timeSec * 6)) * -10;
      boyLS = -s * 24;
      boyRS = s * 24;

      girlLH = -s * 24;
      girlLK = Math.max(0, s) * 20;
      girlRH = s * 24;
      girlRK = Math.max(0, -s) * 20;
      girlBob = Math.abs(Math.cos(timeSec * 6)) * -10;
      girlLS = s * 24;
      girlRS = -s * 24;
    } else if (sceneElapsed < 36) {
      // Boy waves "I am a boy"
      dynamicBoardTitle = "boy = bạn trai";
      dynamicBoardSub = "I am a boy!";
      dynamicSubtitle = "I am a boy! = Mình là bạn trai!";
      boyRS = -132;
      boyRE = 36 + Math.sin(timeSec * 8) * 26;
      museLS = -78;
      museLE = -12;
      museHeadTilt = -6;
    } else {
      // Girl waves "I am a girl"
      dynamicBoardTitle = "girl = bạn gái";
      dynamicBoardSub = "I am a girl!";
      dynamicSubtitle = "I am a girl! = Mình là bạn gái!";
      girlLS = 132;
      girlLE = -36 + Math.sin(timeSec * 8) * 26;
      museRS = -78;
      museRE = 12;
      museHeadTilt = 6;
    }
  } else if (activeScene.id === "happy_friend") {
    showBoy = true;
    showGirl = true;
    // Dance/hop happily in a gentle circle, arms held high
    const orbit = Math.sin(timeSec * 1.6) * 48;
    const hop = Math.abs(Math.sin(timeSec * 5.2)) * -26;
    museX = 960 + orbit * 0.4;
    museBob = hop;
    museLS = -112;
    museLE = -24;
    museRS = -112;
    museRE = 24;
    museLH = 10;
    museLK = hop < -12 ? 22 : 0;
    museRH = -10;
    museRK = hop < -12 ? 22 : 0;

    boyX = 540 + orbit * 0.5;
    boyFacing = 1;
    boyBob = Math.abs(Math.sin(timeSec * 5.2 + 0.5)) * -24;
    boyRS = -118;
    boyRE = 20;
    boyLS = -106;
    boyLE = -18;
    boyLK = boyBob < -12 ? 18 : 0;
    boyRK = boyBob < -12 ? 18 : 0;

    girlX = 1380 + orbit * 0.5;
    girlFacing = -1;
    girlBob = Math.abs(Math.sin(timeSec * 5.2 + 1)) * -24;
    girlLS = 118;
    girlLE = -20;
    girlRS = 106;
    girlRE = 18;
    girlLK = girlBob < -12 ? 18 : 0;
    girlRK = girlBob < -12 ? 18 : 0;
  } else if (activeScene.id === "chant") {
    showBeatBadge = true;
    // 110 BPM clap rhythm
    const beatPhase = (timeSec * 110) / 60;
    const clap = Math.pow(Math.abs(Math.sin(beatPhase * Math.PI)), 1.6);
    beatPulse = 1 + (1 - clap) * 0.14;

    museLS = -56 + clap * 20;
    museLE = -88 + clap * 34;
    museRS = 56 - clap * 20;
    museRE = 88 - clap * 34;
    museBob = -Math.abs(Math.sin(beatPhase * Math.PI)) * 16;
    museLK = Math.abs(Math.sin(beatPhase * Math.PI)) * 16;
    museRK = Math.abs(Math.sin(beatPhase * Math.PI)) * 16;
    museHeadTilt = Math.sin(beatPhase * Math.PI * 0.5) * 6;
  } else if (activeScene.id === "qa_end") {
    museX = 760;
    showCountingHand = true;
    countingNumber = 5;
    showParentCard = true;
    if (pauseActive) {
      museMouth = 0;
      museRS = -134;
      museRE = 28;
      dynamicSubtitle = "How old are you? Bé giơ ngón tay trả lời nhé!";
    } else if (sceneElapsed > 34) {
      // Ending wave bye-bye
      museX = 960;
      showCountingHand = false;
      museRS = -136;
      museRE = 36 + Math.sin(timeSec * 9) * 30;
      dynamicBoardTitle = "Bye-bye!";
      dynamicBoardSub = "Tập sau: Học màu sắc (Colors)!";
      dynamicSubtitle = "Bye-bye! Hẹn gặp bé ở tập sau học màu sắc nhé!";
    }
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
        backgroundColor: "#FFF7E6",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Classroom backdrop + green board */}
      <ClassroomBackground
        timeSec={timeSec}
        boardTitle={dynamicBoardTitle}
        boardSubtitle={dynamicBoardSub}
      />

      {/* Character & prop SVG stage */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {showTeacher ? (
          <KidFriend
            role="teacher"
            x={460}
            y={890}
            scale={1.08}
            facing={1}
            bobY={Math.sin(timeSec * 2) * 2}
            rightShoulder={-64}
            rightElbow={24 + Math.sin(timeSec * 3.2) * 10}
            mouthOpen={talkingMouth * 0.7}
            blink={blink}
          />
        ) : null}

        {showBoy ? (
          <KidFriend
            role="boy"
            x={boyX}
            y={895}
            scale={1.02}
            facing={boyFacing}
            bobY={boyBob}
            leftShoulder={boyLS}
            leftElbow={boyLE}
            rightShoulder={boyRS}
            rightElbow={boyRE}
            leftHip={boyLH}
            leftKnee={boyLK}
            rightHip={boyRH}
            rightKnee={boyRK}
            mouthOpen={talkingMouth * 0.65}
            blink={blink}
          />
        ) : null}

        {showGirl ? (
          <KidFriend
            role="girl"
            x={girlX}
            y={895}
            scale={1.02}
            facing={girlFacing}
            bobY={girlBob}
            leftShoulder={girlLS}
            leftElbow={girlLE}
            rightShoulder={girlRS}
            rightElbow={girlRE}
            leftHip={girlLH}
            leftKnee={girlLK}
            rightHip={girlRH}
            rightKnee={girlRK}
            mouthOpen={talkingMouth * 0.65}
            blink={blink}
          />
        ) : null}

        {/* Main Hero: Muse */}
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
          mouthOpen={museMouth}
          blink={blink}
          smile={0.9}
        />

        {/* Large 5-finger counting graphic */}
        {showCountingHand ? (
          <CountingHandOverlay count={countingNumber} x={1360} y={625} scale={1.18} />
        ) : null}
      </svg>

      {/* Top channel pill & scene indicator */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 36,
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          border: "4px solid #FF9F43",
          borderRadius: 999,
          padding: "10px 26px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
        }}
      >
        <span style={{ fontSize: 28, fontWeight: 800, color: "#5C422B" }}>
          {channelName}
        </span>
        <span style={{ fontSize: 24, fontWeight: 700, color: "#FF6B6B" }}>
          • {activeScene.title}
        </span>
      </div>

      {/* Vocab highlight badge */}
      {activeScene.vocabBadge ? (
        <div
          style={{
            position: "absolute",
            top: 28,
            right: 36,
            transform: `scale(${interpolate(badgePop, [0, 1], [0.85, 1])})`,
            backgroundColor: "#FF6B6B",
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: 800,
            padding: "12px 28px",
            borderRadius: 20,
            border: "4px solid #FFFFFF",
            boxShadow: "0 6px 18px rgba(0,0,0,0.16)",
          }}
        >
          {activeScene.vocabBadge}
        </div>
      ) : null}

      {/* Chant beat indicator */}
      {showBeatBadge ? (
        <div
          style={{
            position: "absolute",
            top: 240,
            right: 120,
            transform: `scale(${beatPulse})`,
            backgroundColor: "#FFD166",
            color: "#5C422B",
            fontSize: 38,
            fontWeight: 900,
            padding: "20px 34px",
            borderRadius: 28,
            border: "5px solid #5C422B",
            boxShadow: "0 8px 22px rgba(0,0,0,0.15)",
          }}
        >
          Vỗ tay!
        </div>
      ) : null}

      {/* Parent prompt card in final scene */}
      {showParentCard ? (
        <div
          style={{
            position: "absolute",
            bottom: 168,
            right: 48,
            maxWidth: 520,
            backgroundColor: "rgba(255, 255, 255, 0.96)",
            border: "4px solid #4D96FF",
            borderRadius: 22,
            padding: "16px 24px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.14)",
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: "#2B59C3", marginBottom: 6 }}>
            Gợi ý cho ba mẹ:
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#3D2B1F", lineHeight: 1.35 }}>
            Hỏi bé &ldquo;How old are you?&rdquo; rồi cùng bé giơ ngón tay nói tuổi nhé!
          </div>
        </div>
      ) : null}

      {/* 3-second interactive pause overlay */}
      {pauseActive ? (
        <div
          style={{
            position: "absolute",
            top: 130,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#245242",
            color: "#FFFFFF",
            border: "6px solid #FFD166",
            borderRadius: 28,
            padding: "18px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 10px 28px rgba(0,0,0,0.28)",
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 800 }}>
            {activeScene.pausePrompt ?? "Đến lượt bé nói!"} ({pauseRemaining}s)
          </div>
          <div
            style={{
              width: 380,
              height: 16,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.25)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.min(100, Math.max(0, pauseProgress * 100))}%`,
                height: "100%",
                backgroundColor: "#FFD166",
              }}
            />
          </div>
        </div>
      ) : null}

      {/* Large, non-overlapping bottom subtitle bar */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 34,
          backgroundColor: "rgba(40, 28, 18, 0.86)",
          border: "4px solid #FFE082",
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

      {/* Subtle episode progress strip */}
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
            backgroundColor: "#FF9F43",
          }}
        />
      </div>

      {/* Optional narration & quiet background music via staticFile */}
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
