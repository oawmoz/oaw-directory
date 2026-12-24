import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { display, mono, palette, sans } from "./theme";
import { scenes, TOTAL_FRAMES } from "./timing";

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const easeOut = Easing.out(Easing.cubic);
export const easeInOut = Easing.inOut(Easing.cubic);

export const fadeIn = (frame: number, delay = 0, duration = 16) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: easeOut,
  });

export const FadeUp: React.FC<{
  delay?: number;
  duration?: number;
  distance?: number;
  children: ReactNode;
  style?: CSSProperties;
}> = ({ delay = 0, duration = 16, distance = 28, children, style }) => {
  const frame = useCurrentFrame();
  const progress = fadeIn(frame, delay, duration);
  return (
    <div
      style={{
        opacity: progress,
        translate: `0px ${interpolate(progress, [0, 1], [distance, 0])}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const TypedText: React.FC<{
  text: string;
  start: number;
  charsPerSecond?: number;
  style?: CSSProperties;
  showCursor?: boolean;
}> = ({ text, start, charsPerSecond = 26, style, showCursor = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = Math.max(0, frame - start) / fps;
  const characters = Math.min(text.length, Math.floor(elapsed * charsPerSecond));
  const done = characters >= text.length;
  const blink = Math.floor(Math.max(0, frame - start) / 9) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, characters)}
      {showCursor && frame >= start && (!done || blink) ? (
        <span
          style={{
            display: "inline-block",
            width: "0.09em",
            height: "1.02em",
            marginLeft: 4,
            verticalAlign: "-0.12em",
            background: "currentColor",
            opacity: 0.75,
          }}
        />
      ) : null}
    </span>
  );
};

export const PaperBackground: React.FC<{
  blueGlow?: number;
  warmGlow?: number;
}> = ({ blueGlow = 0.1, warmGlow = 0.75 }) => (
  <AbsoluteFill style={{ background: palette.paper }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(1100px 680px at 92% -8%, rgba(29, 78, 216, ${blueGlow}), transparent 64%), radial-gradient(900px 620px at 0% 104%, rgba(233, 226, 210, ${warmGlow}), transparent 66%)`,
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          "radial-gradient(rgba(11, 37, 69, 0.09) 1.2px, transparent 1.2px)",
        backgroundSize: "36px 36px",
        opacity: 0.7,
      }}
    />
  </AbsoluteFill>
);

export const DarkBackground: React.FC<{
  greenGlow?: number;
  warmGlow?: number;
}> = ({ greenGlow = 0.16, warmGlow = 0.1 }) => (
  <AbsoluteFill style={{ background: palette.navyDeep }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(1150px 720px at 82% 2%, rgba(29, 78, 216, ${greenGlow + 0.12}), transparent 64%), radial-gradient(900px 680px at 4% 98%, rgba(21, 128, 61, ${greenGlow}), transparent 66%), radial-gradient(760px 520px at 96% 96%, rgba(242, 193, 78, ${warmGlow}), transparent 70%), linear-gradient(155deg, #0a2142 0%, #06162c 58%, #071c2f 100%)`,
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          "radial-gradient(rgba(167, 199, 255, 0.16) 1.2px, transparent 1.2px)",
        backgroundSize: "38px 38px",
        opacity: 0.5,
      }}
    />
  </AbsoluteFill>
);

export const Logo: React.FC<{
  size?: number;
  light?: boolean;
  style?: CSSProperties;
}> = ({ size = 30, light = false, style }) => (
  <span
    style={{
      fontFamily: sans,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: "-0.045em",
      lineHeight: 1,
      textTransform: "none",
      color: light ? palette.white : palette.navy,
      ...style,
    }}
  >
    oaw<span style={{ color: light ? palette.mintPale : palette.green }}>dmoz</span>
  </span>
);

export const SceneFooter: React.FC<{ n: number; dark?: boolean }> = ({
  n,
  dark = false,
}) => (
  <div
    style={{
      position: "absolute",
      left: 72,
      right: 72,
      bottom: 30,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      zIndex: 60,
      color: dark ? "rgba(255,255,255,0.62)" : "rgba(16,24,40,0.58)",
      fontFamily: sans,
      fontSize: 16,
      fontWeight: 600,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
    }}
  >
    <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Logo size={24} light={dark} />
      <span style={{ opacity: 0.45 }}>·</span>
      <span>Open Agentic Web Directory</span>
    </span>
    <span>
      {String(n).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
    </span>
  </div>
);

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const width = interpolate(frame, [0, TOTAL_FRAMES - 1], [0, 100], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 5,
        background: "rgba(125, 211, 252, 0.18)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${width}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${palette.blueBright}, ${palette.mintPale})`,
        }}
      />
    </div>
  );
};

export const Kicker: React.FC<{
  children: ReactNode;
  color?: string;
  style?: CSSProperties;
}> = ({ children, color = palette.blue, style }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      fontFamily: sans,
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color,
      ...style,
    }}
  >
    <span
      style={{
        display: "inline-block",
        width: 34,
        height: 2,
        background: "currentColor",
        opacity: 0.7,
      }}
    />
    {children}
  </div>
);

export type IconName =
  | "search"
  | "check"
  | "doc"
  | "key"
  | "shield"
  | "globe"
  | "arrow"
  | "refresh"
  | "lock"
  | "chat"
  | "pin"
  | "spark";

const paths: Record<IconName, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16.5 16.5 21 21" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 6.5" />,
  doc: (
    <>
      <path d="M6 2.8h8l4 4V21H6z" />
      <path d="M14 2.8V7h4M9 12h6M9 16h6" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="4.2" />
      <path d="m10.6 12.4 8.6-8.6M16 7l2.5 2.5M13 10l2 2" />
    </>
  ),
  shield: <path d="M12 2.8 4.5 6v5.6c0 4.4 3 7.6 7.5 9.6 4.5-2 7.5-5.2 7.5-9.6V6z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 2.7 4.2 5.7 4.2 9s-1.4 6.3-4.2 9c-2.8-2.7-4.2-5.7-4.2-9S9.2 5.7 12 3z" />
    </>
  ),
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.5-4.2L4 8.5" />
      <path d="M4 4v4.5h4.5M4 13a8 8 0 0 0 14.5 4.2L20 15.5" />
      <path d="M20 20v-4.5h-4.5" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11.2A7 7 0 0 0 5 9.8C5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </>
  ),
  spark: <path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5-6.5-2L10 9z" />,
};

export const Icon: React.FC<{
  name: IconName;
  size?: number;
  strokeWidth?: number;
  style?: CSSProperties;
}> = ({ name, size = 28, strokeWidth = 1.9, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0, ...style }}
  >
    {paths[name]}
  </svg>
);

export const BigStat: React.FC<{
  value: string;
  label: string;
  style?: CSSProperties;
}> = ({ value, label, style }) => (
  <div style={style}>
    <div
      style={{
        fontFamily: display,
        fontSize: 62,
        fontWeight: 700,
        lineHeight: 1,
        color: palette.navy,
      }}
    >
      {value}
    </div>
    <div
      style={{
        marginTop: 8,
        fontFamily: sans,
        fontSize: 19,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: palette.muted,
      }}
    >
      {label}
    </div>
  </div>
);

export const BrowserDots: React.FC<{ size?: number }> = ({ size = 12 }) => (
  <div style={{ display: "flex", gap: size * 0.65 }}>
    {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
      <span
        key={color}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          display: "inline-block",
        }}
      />
    ))}
  </div>
);

export const Chip: React.FC<{
  children: ReactNode;
  tone?: "blue" | "green" | "gold" | "neutral" | "dark";
  style?: CSSProperties;
}> = ({ children, tone = "neutral", style }) => {
  const tones = {
    blue: { bg: palette.blueSoft, fg: palette.navyMid, border: "#b9cdf5" },
    green: { bg: palette.mint, fg: "#166534", border: "#9ed8b3" },
    gold: { bg: palette.amberSoft, fg: "#92400e", border: "#efd28b" },
    neutral: { bg: "#fffdf8", fg: palette.inkSoft, border: palette.line },
    dark: { bg: "rgba(255,255,255,0.08)", fg: "rgba(255,255,255,0.86)", border: "rgba(255,255,255,0.22)" },
  }[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        border: `1.5px solid ${tones.border}`,
        background: tones.bg,
        color: tones.fg,
        borderRadius: 9,
        padding: "7px 14px",
        fontFamily: sans,
        fontSize: 21,
        fontWeight: 700,
        lineHeight: 1.2,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

export const monoLabel: CSSProperties = {
  fontFamily: mono,
  fontSize: 19,
  letterSpacing: "-0.01em",
};
