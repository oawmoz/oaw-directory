import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  clamp,
  DarkBackground,
  easeInOut,
  FadeUp,
  Icon,
  Kicker,
  SceneFooter,
  TypedText,
} from "../components";
import { display, mono, palette, sans } from "../theme";

type CardDef = {
  title: string;
  category: string;
  meta: string;
  accent: string;
  chaos: { x: number; y: number; rot: number };
  settled: { x: number; y: number; rot: number };
  phase: number;
};

const cards: CardDef[] = [
  {
    title: "Plant Doctor",
    category: "Home & Garden",
    meta: "72 ms",
    accent: "#15803d",
    chaos: { x: 1105, y: 214, rot: -8 },
    settled: { x: 1105, y: 462, rot: -2.5 },
    phase: 0.4,
  },
  {
    title: "Hotel Transit",
    category: "Travel & Hospitality",
    meta: "22 ms",
    accent: "#1d4ed8",
    chaos: { x: 1518, y: 278, rot: 7 },
    settled: { x: 1512, y: 456, rot: 2 },
    phase: 1.8,
  },
  {
    title: "Floorbot",
    category: "Devices & Infrastructure",
    meta: "86 ms",
    accent: "#b45309",
    chaos: { x: 1088, y: 642, rot: 6 },
    settled: { x: 1105, y: 668, rot: 2 },
    phase: 3.1,
  },
  {
    title: "Vendor Atelier",
    category: "Marketplaces & Commerce",
    meta: "22 ms",
    accent: "#7c3aed",
    chaos: { x: 1502, y: 690, rot: -7 },
    settled: { x: 1510, y: 662, rot: -2 },
    phase: 4.6,
  },
];

const MiniSiteCard: React.FC<{ card: CardDef; resolve: number; frame: number }> = ({
  card,
  resolve,
  frame,
}) => {
  const x = interpolate(resolve, [0, 1], [card.chaos.x, card.settled.x]);
  const y =
    interpolate(resolve, [0, 1], [card.chaos.y, card.settled.y]) +
    Math.sin(frame / 22 + card.phase * 2.2) * 7 * (1 - resolve * 0.65);
  const rot = interpolate(resolve, [0, 1], [card.chaos.rot, card.settled.rot]);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 330,
        height: 168,
        boxSizing: "border-box",
        padding: "17px 20px",
        borderRadius: 14,
        background: palette.cream,
        border: "1px solid rgba(255,255,255,0.35)",
        boxShadow: "0 26px 55px rgba(0,0,0,0.42), 0 2px 0 rgba(255,255,255,0.25) inset",
        translate: `${x}px ${y}px`,
        rotate: `${rot}deg`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: sans,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: card.accent,
          }}
        >
          {card.category}
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: 18,
            fontWeight: 700,
            color: palette.green,
            background: palette.mint,
            borderRadius: 6,
            padding: "2px 7px",
          }}
        >
          100/100
        </span>
      </div>
      <div
        style={{
          fontFamily: display,
          fontSize: 34,
          fontWeight: 700,
          color: palette.navy,
          lineHeight: 1.05,
          marginBottom: 13,
        }}
      >
        {card.title}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: sans,
          fontSize: 19,
          fontWeight: 600,
          color: palette.inkSoft,
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: palette.greenBright,
              boxShadow: "0 0 0 4px rgba(34,197,94,0.16)",
            }}
          />
          Verified
        </span>
        <span style={{ fontFamily: mono, fontSize: 18, color: palette.muted }}>{card.meta}</span>
      </div>
    </div>
  );
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const resolve = interpolate(frame, [182, 224], [0, 1], {
    ...clamp,
    easing: easeInOut,
  });
  const questionOpacity = interpolate(frame, [0, 14, 182, 206], [0, 1, 1, 0], clamp);
  const line2Dim = interpolate(frame, [182, 212], [1, 0.45], clamp);
  const mapOpacity = interpolate(frame, [212, 238], [0, 1], clamp);

  return (
    <AbsoluteFill>
      <DarkBackground greenGlow={0.2} />
      <Kicker color={palette.bluePale} style={{ position: "absolute", left: 96, top: 84 }}>
        The Open Agentic Web
      </Kicker>

      <div style={{ position: "absolute", left: 96, top: 164, width: 960 }}>
        <FadeUp delay={4} duration={20}>
          <div
            style={{
              fontFamily: display,
              fontSize: 104,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.025em",
              color: palette.white,
            }}
          >
            Agents can call the web.
          </div>
        </FadeUp>

        <FadeUp delay={92} duration={18} style={{ marginTop: 22 }}>
          <div
            style={{
              fontFamily: display,
              fontStyle: "italic",
              fontSize: 68,
              lineHeight: 1.08,
              letterSpacing: "-0.015em",
              color: palette.bluePale,
              maxWidth: 900,
              opacity: line2Dim,
            }}
          >
            But how do they find the right site?
          </div>
        </FadeUp>

        <FadeUp delay={190} duration={20} style={{ marginTop: 36 }}>
          <div
            style={{
              fontFamily: display,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: palette.mintPale,
              maxWidth: 930,
            }}
          >
            The Open Agentic Web needs a map.
          </div>
        </FadeUp>
      </div>

      {/* Prompt console */}
      <div
        style={{
          position: "absolute",
          left: 1104,
          top: 100,
          width: 714,
          height: 86,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "0 26px",
          boxSizing: "border-box",
          borderRadius: 43,
          background: "rgba(255,255,255,0.075)",
          border: "1px solid rgba(255,255,255,0.22)",
          boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
          color: palette.bluePale,
        }}
      >
        <Icon name="search" size={30} />
        <TypedText
          text="Find a verified site for houseplants"
          start={22}
          charsPerSecond={27}
          style={{
            fontFamily: sans,
            fontSize: 28,
            fontWeight: 600,
            color: "rgba(255,255,255,0.92)",
          }}
        />
      </div>

      {/* Dashed map lines, drawn as the cards settle */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, opacity: mapOpacity, pointerEvents: "none" }}
      >
        {[
          "M1270 548 H1678",
          "M1678 548 V744",
          "M1678 746 H1270",
          "M1270 746 V548",
          "M1270 548 L1678 746",
          "M1678 548 L1270 746",
        ].map((d, i) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="rgba(125, 211, 252, 0.5)"
            strokeWidth={2.5}
            strokeDasharray="9 11"
            strokeDashoffset={-(frame - 205) * 1.6 + i * 7}
          />
        ))}
      </svg>

      {/* The wandering site cards */}
      <div style={{ position: "absolute", inset: 0 }}>
        {cards.map((card) => (
          <MiniSiteCard key={card.title} card={card} resolve={resolve} frame={frame} />
        ))}
      </div>

      {/* Question mark, then the index hub */}
      <div
        style={{
          position: "absolute",
          left: 1418,
          top: 536,
          width: 112,
          height: 112,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: palette.gold,
          color: palette.navyDeep,
          fontFamily: display,
          fontSize: 74,
          fontWeight: 700,
          opacity: questionOpacity,
          scale: `${0.9 + Math.sin(frame / 10) * 0.035} ${0.9 + Math.sin(frame / 10) * 0.035}`,
          boxShadow: "0 0 0 14px rgba(242,193,78,0.12), 0 24px 40px rgba(0,0,0,0.35)",
        }}
      >
        ?
      </div>
      <div
        style={{
          position: "absolute",
          left: 1382,
          top: 596,
          width: 184,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          borderRadius: 28,
          background: "#0c2f55",
          border: "1.5px solid rgba(167,243,208,0.7)",
          boxShadow: "0 14px 32px rgba(0,0,0,0.4)",
          color: palette.mintPale,
          fontFamily: mono,
          fontSize: 23,
          fontWeight: 700,
          opacity: mapOpacity,
          scale: `${interpolate(resolve, [0.7, 1], [0.6, 1], clamp)}`,
        }}
      >
        <Icon name="pin" size={22} />
        index.json
      </div>

      <SceneFooter n={1} dark />
    </AbsoluteFill>
  );
};
