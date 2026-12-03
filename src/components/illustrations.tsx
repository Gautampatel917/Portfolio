import type { Prop } from "@/data/work";
import type { professionalStrengths } from "@/data/profile";

export function Doodle({ kind, className }: { kind: Prop | "crown" | "spark" | "bolt"; className?: string }) {
  const drawings = {
    wave: <>
      <path fill="#FFC399" d="M20 40c-8-10-8-17-3-17 3 0 5 7 8 9l-5-18c-1-4 5-6 7-1l5 14-2-20c0-5 5-5 6-1l3 20 3-16c1-4 6-3 6 1l-1 20c7-9 12-5 9 0-5 9-6 21-17 24-11 3-16-5-19-15Z" />
      <path d="m11 13-5-4m6 12-7-1m48-6 4-4" />
    </>,
    laptop: <>
      <rect x="11" y="11" width="44" height="31" rx="5" fill="#171717" />
      <rect className="doodle-screen" x="16" y="16" width="34" height="22" rx="2" fill="#FFF5DC" />
      <path d="m9 42-5 9q0 4 5 4h48q5 0 5-4l-5-9Z" fill="#AC96F5" />
      <path className="doodle-code" d="m27 23-5 4 5 4m11-8 5 4-5 4m-4-9-3 10" />
      <path d="M27 49h11" />
    </>,
    bulb: <>
      <g className="doodle-effect">
        <circle cx="33" cy="27" r="23" fill="#FFE9AA" stroke="none" />
        <path d="M10 28H4m52 0h6M14 43l-4 4m42-4 4 4" stroke="#9C5200" />
      </g>
      <path className="doodle-bulb" fill="#FFD36A" d="M33 10c-11 0-18 8-18 17 0 8 8 13 9 19h18c1-6 9-11 9-19 0-9-7-17-18-17Z" />
      <path fill="#FFF5DC" d="M25 46h16v9l-4 5h-8l-4-5Z" />
      <path d="m26 30 7 7 7-7m-7 7v9m0-42V1m24 12 5-4M9 13 4 9" />
    </>,
    shield: <>
      <path fill="#83D994" d="M33 6c8 7 16 8 23 9v16c0 15-11 23-23 29-12-6-23-14-23-29V15c7-1 15-2 23-9Z" />
      <path fill="#FFF5DC" d="M33 14c6 4 11 6 16 7v10c0 11-8 17-16 22-8-5-16-11-16-22V21c5-1 10-3 16-7Z" />
      <path d="m25 32 6 7 11-12" />
      <path className="doodle-effect" d="M53 13V3m-5 5h10M10 39v8m-4-4h8" stroke="#397644" />
    </>,
    boxes: <>
      <path fill="#FFC399" d="m5 31 14-8 14 8 14-8 14 8v17l-14 8-14-8-14 8-14-8Z" />
      <path d="M5 31l14 8 14-8 14 8 14-8M19 39v17m14-25v17m14-9v17" />
      <g className="doodle-box-top">
        <path fill="#5298F5" d="m19 16 14-8 14 8v16l-14 8-14-8Z" />
        <path d="m19 16 14 8 14-8m-14 8v16" />
      </g>
    </>,
    search: <>
      <path fill="#AC96F5" d="m39 38 6-5 14 15c4 5-3 12-8 8Z" />
      <circle cx="27" cy="25" r="19" fill="#FFF5DC" />
      <circle cx="27" cy="25" r="13" fill="#5298F5" />
      <path d="M20 25a7 7 0 0 1 7-7" stroke="#FFF5DC" />
      <path className="doodle-effect" d="m20 33 15-15m-9 17 11-11" stroke="#FFF5DC" />
    </>,
    rocket: <>
      <g className="rocket-trail" strokeWidth="2.5">
        <path d="m23 53-12 12m21-9-8 8M13 43 3 53" stroke="#171717" />
        <path d="m18 48-8 8m19-5-8 8M10 41l-6 6" stroke="#FF70A6" />
      </g>
      <g className="rocket-flight">
        <path className="rocket-flame" fill="#FFD36A" d="M28 40C25 52 15 60 6 61c1-10 7-17 18-23Z" />
        <path fill="#FF70A6" d="M27 42c-3 9-9 15-18 16 1-9 6-15 14-18" />
        <path fill="#AC96F5" d="m26 25-10 2-8 13 13-1m20 1-2 10-13 8 1-13" />
        <path fill="#FFF5DC" d="M20 37 26 46c22-3 32-19 32-39-18-1-34 10-38 30Z" />
        <path fill="#FF70A6" d="M43 10c5-2 10-3 15-3 0 6-1 11-3 16Z" />
        <circle cx="39" cy="27" r="6" fill="#5298F5" />
      </g>
    </>,
    puzzle: <><path className="puzzle-first" fill="#AC96F5" d="M7 12h15c-3 9 12 9 9 0h13v15c9-3 9 12 0 9v13H30c2-9-13-9-10 0H7V35c9 3 9-12 0-9Z"/><path className="puzzle-second" fill="#83D994" d="M36 34h11c-3-9 10-9 8 0h7v11c-9-2-9 10 0 8v9H51c2-9-10-9-8 0h-7V51c-9 2-9-10 0-8Z"/></>,
    coffee: <><path fill="#FFD36A" d="M46 29h9a7 7 0 0 1 0 14H44"/><path fill="#FFF5DC" d="M10 24h39l-4 23c-1 8-8 12-15 12s-15-4-16-12Z"/><path d="M7 59h48"/><path className="doodle-steam" d="M23 18c-7-5 6-8 0-14m14 14c-7-5 6-8 0-14"/><path fill="#FF70A6" d="M30 48c-12-7-6-15 0-9 6-6 12 2 0 9Z"/></>,
    mail: <><rect x="5" y="16" width="56" height="37" rx="5" fill="#FFD36A"/><path fill="#FFF5DC" d="m6 20 27 19 27-19M8 50l17-17m33 17L41 33"/><path fill="#FF70A6" d="M33 42c-9-6-7-12 0-9 7-3 9 3 0 9Z"/></>,
    crown: <><path fill="#FFD36A" d="m8 21 13 10 11-19 13 17 13-10-7 30H16Z"/><path d="M18 43h31m-17-24 2 5"/><circle fill="#FF70A6" cx="8" cy="19" r="3"/><circle fill="#FF70A6" cx="32" cy="10" r="3"/><circle fill="#FF70A6" cx="58" cy="17" r="3"/></>,
    spark: <><path fill="#FFD36A" d="M32 5c3 18 10 25 27 28-17 3-24 10-27 27C29 43 22 36 5 33 22 30 29 23 32 5Z"/><path d="M45 11v10m-5-5h10"/></>,
    bolt: <>
      <path className="doodle-effect" d="m16 10-9 13m52 12-8 12m7-28h6M7 43H2" stroke="#9C5200" />
      <path className="doodle-bolt" fill="#FFD36A" d="M34 4 12 37h19l-4 25 27-36H34l5-22Z" />
    </>,
  };

  return <svg viewBox="0 0 66 66" className={className} data-doodle={kind} aria-hidden="true" fill="none" stroke="#171717" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><g className="doodle-art">{drawings[kind]}</g></svg>;
}

export function StrengthIcon({ kind }: { kind: (typeof professionalStrengths)[number]["id"] }) {
  const drawings = {
    communication: <>
      <path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2Z" />
      <path className="strength-message-line" d="M7 8h10" pathLength="1" />
      <path className="strength-message-line" d="M7 13h7" pathLength="1" />
    </>,
    requirements: <>
      <path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3" />
      <rect x="8" y="2" width="8" height="4" rx="1.5" />
      <path d="M13 11h3m-3 6h3" />
      <path className="requirements-clipboard-bullets" d="M8.5 11h.1m-.1 6h.1" />
      <path className="requirements-clipboard-check" d="m6.75 11 1.5 1.5 2.5-3" pathLength="1" />
      <path className="requirements-clipboard-check" d="m6.75 17 1.5 1.5 2.5-3" pathLength="1" />
    </>,
    collaboration: <>
      <g className="strength-teammate"><circle cx="8" cy="8" r="3" /><path d="M2 21v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2" /></g>
      <g className="strength-teammate"><circle cx="17.5" cy="9" r="2.5" /><path d="M17 15h.5a4.5 4.5 0 0 1 4.5 4.5V21" /></g>
    </>,
    problemSolving: <g className="strength-magnifier"><circle cx="10" cy="10" r="6" /><path d="m14.25 14.25 5.5 5.5" /></g>,
    ownership: <>
      <path d="M4 22V3" />
      <path className="strength-flag" d="M4 4c6-4 10 4 16 0v10c-6 4-10-4-16 0" />
    </>,
  };
  return <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {drawings[kind]}
  </svg>;
}

const propPlacement = {
  bulb: { x: 154, y: 141 },
  shield: { x: 141, y: 153 },
  boxes: { x: 132, y: 148 },
  search: { x: 142, y: 146 },
  rocket: { x: 149, y: 148 },
  puzzle: { x: 137, y: 146 },
  mail: { x: 134, y: 151 },
} as const;

export function DeveloperAvatar({ pose = "wave", label }: { pose?: Prop | "video-call"; label?: string }) {
  return (
    <svg viewBox="0 0 286 250" className="developer-avatar" data-pose={pose} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <g stroke="#171717" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M38 220c-3-58 40-97 102-95 55 2 91 44 91 95" fill="#FFD36A" />
        <path d="M39 220c-3-58 40-97 102-95 55 2 91 44 91 95" fill="none" strokeDasharray="2 11" transform="translate(7 -9)" />
        <g className="mascot-character">
          <path
            d={pose === "wave"
              ? "M60 218c6-39 27-62 64-67l39-1c15 2 25 9 32 23l-8 45Z"
              : "M60 218c6-39 27-62 64-67l39-1c29 4 48 27 55 68Z"}
            fill="#AC96F5"
          />
          <path d="M126 148c-10 3-19 11-19 18 0 11 16 13 34 8 4-1 8-1 12 0 19 5 35 3 35-8 0-7-8-14-20-18Z" fill="#9A81E3" />
          <path className="mascot-neck" d="M132 141c4 4 9 6 15 6s12-3 16-7l-2 18c-1 6-7 10-14 10s-13-4-14-10Z" fill="#FFC399" />
          <path d="M126 172l-4 20m42-20 4 20" fill="none" />
          <path className="mascot-resting-arm" d="M94 184c-6 8-10 20-11 34" fill="none" />
          <g className="mascot-head">
            <path d="M99 112c-18-40 0-69 22-74 7-15 31-16 45-7 24-1 39 19 31 43 2 21-3 41-12 47Z" fill="#171717" />
            <path d="M112 102c-15-11-23 5-13 17 3 4 7 5 13 5 7 21 27 29 45 24 16-4 27-18 29-36 13-3 15-19 7-21-2-1-5 0-8 2l-2-27c-15 8-27 5-41-2-4 12-15 19-29 20Z" fill="#FFC399" />
            <path d="M115 82c-4 12-2 18-2 29m-9-4 5 6m78-14 4-4M124 91l9-3m27-3 10 1m-28 23-2 7 7 1" fill="none" />
            {pose === "video-call" ? <>
              <path className="mascot-speaking-mouth" d="M138 127q10 3 20-2-4 11-11 11-5 0-9-9Z" fill="#171717" stroke="none" />
              <path d="M176 48c16 5 22 19 22 42m0 19c0 12-9 17-25 17" fill="none" />
              <rect x="190" y="86" width="13" height="25" rx="6" fill="#5298F5" />
              <path d="M170 126h5" strokeWidth="5" />
            </> : <path d="M137 126c7 6 15 5 20-3" fill="none" />}
            <circle cx="129" cy="102" r="2.5" fill="#171717" /><circle cx="165" cy="99" r="2.5" fill="#171717" />
            <path d="M119 96h21v7c0 5-3 8-8 8h-5c-5 0-8-4-8-8Zm34-2h21v7c0 5-3 8-8 8h-5c-5 0-8-4-8-8Zm-13 5c4-3 9-3 13-1m-34 1-8-2" fill="none" />
            <path d="M106 65c6-13 15-14 25-15m18-7c8-2 15-1 21 2" fill="none" stroke="#68616f" />
          </g>
          {pose === "wave" && <g className="mascot-wave">
            <path d="M181 171c16-4 25-19 29-36l28 6c-5 32-18 54-35 62-7 4-13 5-19 5" fill="#AC96F5" />
            <path d="M211 128l29 7-4 12c-8 3-21 0-27-6Z" fill="#9A81E3" />
            <path d="M212 130c-4-11-16-17-13-24 4-7 12 0 17 6l-2-28c0-7 9-8 10-1l3 19 3-27c1-7 10-6 10 1l-1 27 7-20c2-6 10-4 9 2l-5 23 6-7c5-5 11 1 8 6l-15 23c-3 5-7 8-10 9-8 2-19-1-27-9Z" fill="#FFC399" />
            <path d="M217 117c8-2 14 1 17 6m33-39 7-5m-5 14 10-1" fill="none" />
          </g>}
          {(pose === "wave" || pose === "laptop" || pose === "video-call") && <>
            <path d="M102 191c-1-5 3-10 8-10h77c5 0 8 4 7 9l-7 30h-78Z" fill="#FFF5DC" />
            {pose === "video-call" ? <path d="M136 194h16v11h-16Zm16 4 9-4v11l-9-4M196 184c5 9 8 21 9 34" fill="none" />
              : <path className="mascot-code" d="m142 193-7 6 7 6m14-12 7 6-7 6m-5-14-4 17" fill="none" />}
            <path d="M90 220h109v6H90Z" fill="none" />
            {pose === "laptop" && <g className="mascot-typing-hand">
              <path d="M197 179c8 5 15 14 16 24 1 8-5 14-13 14h-9v-12" fill="#AC96F5" />
              <path d="M194 205c-3-4-9-6-13-3-4 2-4 6-1 8l4 1c-3 2-2 6 2 7l8-1Z" fill="#FFC399" />
            </g>}
          </>}
          {pose === "coffee" && <g className="mascot-sip-arm">
            <path d="M188 162c13 6 23 18 23 29 0 12-10 18-23 15-10-2-16-6-20-11l7-14" fill="#AC96F5" />
            <path d="m177 183-7 14" fill="none" />
            <g className="mascot-sip">
              <path d="M155 178h8a7 7 0 0 1 0 14h-7" fill="none" />
              <path d="M125 173h34l-3 21q-2 8-14 8t-14-8Z" fill="#FFF5DC" />
              <path d="M125 179h33" fill="none" />
              <path d="M142 193c-7-4-4-10 0-6 5-4 8 2 0 6Z" fill="#FF70A6" strokeWidth="2" />
              <path d="M174 183c-5-4-11-4-14 0-3 4 0 9 5 10 4 1 8-1 10-4Z" fill="#FFC399" />
              <path className="mascot-steam" d="M131 168c-7-4 0-8-5-13m12 13c-7-4 0-8-5-13" fill="none" stroke="#7A5450" strokeWidth="2.4" />
            </g>
          </g>}
          {pose !== "wave" && pose !== "laptop" && pose !== "coffee" && pose !== "video-call" && <g className="mascot-prop">
            <path d="M188 164c15 6 24 15 25 25 1 12-8 19-21 17-7-1-13-5-18-10l9-13" fill="#AC96F5" />
            <path d="m185 185-8 14" fill="none" />
            <svg {...propPlacement[pose]} width="62" height="62" viewBox="0 0 66 66" overflow="visible">
              <Doodle kind={pose} />
            </svg>
            <path className="mascot-grip" d="M184 181c4-1 8 2 8 6 0 5-4 8-9 9-4 0-7-1-7-4 0-2 2-3 4-4-4 0-5-3-3-5 1-1 4-2 7-2Z" fill="#FFC399" />
          </g>}
        </g>
        {pose === "video-call" && <g>
          <rect x="210" y="32" width="64" height="52" rx="9" fill="#FFF5DC" />
          <circle cx="242" cy="52" r="8" fill="#FFC399" />
          <path d="M228 74c0-15 28-15 28 0Z" fill="#83D994" />
          <path d="M232 84l-11 9v-9" fill="#FFF5DC" />
          <g className="mascot-call-audio" fill="none">
            <path d="M216 119v6" /><path d="M224 114v16" /><path d="M232 110v24" /><path d="M240 116v12" />
          </g>
        </g>}
        <path d="M29 226h224m-211 8h45m123 0h25" fill="none" />
      </g>
    </svg>
  );
}

const backgroundStickers = [
  { name: "heart", side: "left", top: 1.2, rotate: -13,
    art: <><path data-motion="heartbeat" fill="var(--pink)" d="M8 13h6V8h10v5h6v-5h10v5h6v13h-6v6h-6v6h-6v6h-4v-6h-6v-6h-6v-6H8Z" /><path d="M13 21v-5h6m34 13v10m-5-5h10" /></>,
  },
  { name: "handheld", side: "right", top: 3.8, rotate: 12,
    art: <><rect fill="var(--purple)" x="10" y="5" width="39" height="53" rx="8" /><rect data-motion="screen" fill="var(--green)" x="16" y="11" width="27" height="23" rx="4" /><path data-motion="screen-code" d="m23 21 4 3-4 3m7 0h5" /><path d="M19 43v8m-4-4h8" /><circle fill="var(--pink)" cx="39" cy="46" r="3" /><path d="M55 11v8m-4-4h8" /></>,
  },
  { name: "headphones", side: "left", top: 15, rotate: -9,
    art: <><path fill="var(--blue)" d="M11 29C11 17 21 9 31 9s20 8 20 20v12h-7V30c0-8-5-14-13-14s-13 6-13 14v11h-7Z" /><rect fill="var(--purple)" x="7" y="32" width="13" height="18" rx="5" /><rect fill="var(--pink)" x="42" y="32" width="13" height="18" rx="5" /><path data-motion="audio" d="M26 47v6m6-9v12m6-9v6" /></>,
  },
  { name: "sparkles", side: "right", top: 22, rotate: 17,
    art: <><path data-motion="twinkle" fill="var(--yellow)" d="M31 6c1 15 7 21 22 23-15 2-21 8-22 23-2-15-8-21-23-23C23 27 29 21 31 6Z" /><path data-motion="twinkle" fill="var(--pink)" d="M50 2c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" /><path d="M16 47v10m-5-5h10" /></>,
  },
  { name: "cassette", side: "left", top: 33, rotate: -14,
    art: <><rect fill="var(--orange)" x="7" y="13" width="50" height="35" rx="7" /><rect fill="var(--canvas)" x="15" y="20" width="34" height="13" rx="5" /><path fill="var(--purple)" d="m19 47 4-9h18l4 9Z" /><g data-motion="reel"><circle cx="23" cy="27" r="4" /><path d="M23 23v3" strokeWidth="1.7" /></g><g data-motion="reel"><circle cx="41" cy="27" r="4" /><path d="M41 23v3" strokeWidth="1.7" /></g><path d="M27 27h10" /></>,
  },
  { name: "cursor", side: "right", top: 40, rotate: 11,
    art: <><g data-motion="cursor-click"><path fill="var(--green)" d="m16 8 32 25-17 3-7 16Z" /><path fill="var(--purple)" d="m30 36 7 12-4 3-7-11" /></g><path data-motion="click-rays" d="M48 7v12m-6-6h12M10 25v8m-4-4h8" /></>,
  },
  { name: "floppy", side: "left", top: 50, rotate: 11,
    art: <><path fill="var(--green)" d="M11 8h35l9 9v33a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5Z" /><path fill="var(--purple)" d="M18 8h23v19H18Z" /><path fill="var(--canvas)" d="M15 37h30v18H15Z" /><path d="M33 12v10M21 44h17m-17 5h12" /><circle data-motion="drive-light" cx="47" cy="31" r="2.6" stroke="none" fill="var(--yellow)" /></>,
  },
  { name: "controller", side: "right", top: 57, rotate: -14,
    art: <><path fill="var(--blue)" d="M9 22c1-8 7-12 14-10l9 4 9-4c7-2 13 2 14 10l4 21c1 6-4 9-8 5L40 37H24L13 48c-4 4-9 1-8-5Z" /><path d="M20 22v12m-6-6h12" /><circle data-motion="controller-tap" fill="var(--pink)" cx="45" cy="23" r="3" /><circle data-motion="controller-tap" fill="var(--yellow)" cx="51" cy="30" r="3" /><path d="M29 29h7" /></>,
  },
  { name: "planet", side: "left", top: 66, rotate: -18,
    art: <><circle fill="var(--purple)" cx="31" cy="32" r="17" /><g data-motion="orbital-ring"><ellipse cx="31" cy="32" rx="28" ry="7" transform="rotate(-27 31 32)" /><circle fill="var(--yellow)" cx="55" cy="20" r="3" strokeWidth="1.6" /></g><path fill="var(--yellow)" d="M47 5c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" /><path d="M14 47v9m-5-5h10" /></>,
  },
  { name: "smile", side: "right", top: 73, rotate: -10,
    art: <><circle cx="31" cy="31" r="24" fill="var(--yellow)" /><path d="M21 32c2 9 17 9 20 0" /><g data-motion="blink" fill="currentColor" stroke="none"><circle cx="21" cy="24" r="1.7" /><circle cx="41" cy="24" r="1.7" /></g><path fill="var(--pink)" d="M50 38c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" /></>,
  },
  { name: "camera", side: "left", top: 83, rotate: -15,
    art: <><path fill="var(--blue)" d="M13 18h9l4-7h15l4 7h7a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H13a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6Z" /><circle fill="var(--purple)" cx="32" cy="35" r="11" /><circle fill="var(--canvas)" cx="32" cy="35" r="5" /><path d="M46 24h4" /><path data-motion="shutter" fill="var(--yellow)" d="M53 4c1 6 4 8 9 9-5 1-8 3-9 9-1-6-4-8-9-9 5-1 8-3 9-9Z" strokeWidth="1.8" /></>,
  },
  { name: "alien", side: "right", top: 92, rotate: 12,
    art: <><path fill="var(--green)" d="M13 28C13 17 21 9 32 9s19 8 19 19c0 9-10 21-19 26-9-5-19-17-19-26Z" /><path data-motion="blink" fill="var(--ink)" d="M20 27c5-4 10 1 11 7-6 2-11-1-11-7Zm24 0c-5-4-10 1-11 7 6 2 11-1 11-7Z" /><path data-motion="alien-signal" d="M1 15h10m-5-5v10m47 22h10m-5-5v10" /></>,
  },
] as const;

export function BackgroundCanvas() {
  return <div className="background-canvas" aria-hidden="true">
    {backgroundStickers.map(({ name, side, top, rotate, art }, index) => <svg
      className="background-sticker"
      data-side={side}
      focusable="false"
      data-sticker={name}
      key={name}
      style={{ top: `${top}%`, rotate: `${rotate}deg`, animationDelay: `${-index * .64}s` }}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >{art}</svg>)}
  </div>;
}
