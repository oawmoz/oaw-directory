import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  BigStat,
  clamp,
  easeOut,
  FadeUp,
  Icon,
  Logo,
  PaperBackground,
  SceneFooter,
} from "../components";
import { display, mono, palette, sans } from "../theme";

const categories = [
  ["01", "Business & Work"],
  ["02", "Data & AI"],
  ["03", "Developer Tools"],
  ["04", "Devices & Infrastructure"],
  ["05", "Home & Garden"],
  ["06", "Marketplaces & Commerce"],
  ["07", "Science & Nature"],
  ["08", "Travel & Hospitality"],
] as const;

const CategoryRow: React.FC<{ index: number; order: string; name: string; delay: number }> = ({
  index,
  order,
  name,
  delay,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 16], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  return (
    <div
      style={{
        gridColumn: index < 4 ? 1 : 2,
        gridRow: (index % 4) + 1,
        height: 72,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "0 16px",
        boxSizing: "border-box",
        borderRadius: 10,
        background: "#ffffff",
        border: "1px solid #d7d0bf",
        boxShadow: "0 2px 0 rgba(11,37,69,0.05)",
        opacity: progress,
        translate: `0px ${interpolate(progress, [0, 1], [18, 0])}px`,
      }}
    >
      <span style={{ fontFamily: mono, fontSize: 17, color: palette.soft, fontWeight: 700 }}>
        {order}
      </span>
      <span
        style={{
          flex: 1,
          fontFamily: sans,
          fontSize: 23,
          fontWeight: 700,
          color: palette.navy,
          letterSpacing: "-0.01em",
        }}
      >
        {name}
      </span>
      <Icon name="arrow" size={20} style={{ color: palette.soft }} />
    </div>
  );
};

export const MapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [244, 270], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const cardIn = interpolate(frame, [18, 44], [0, 1], {
    ...clamp,
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <PaperBackground />

      <div style={{ position: "absolute", left: 100, top: 130 }}>
        <FadeUp delay={0}>
          <Logo size={138} />
        </FadeUp>
        <FadeUp delay={10} style={{ marginTop: 22 }}>
          <div
            style={{
              fontFamily: sans,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: palette.muted,
            }}
          >
            The Open Agentic Web Directory
          </div>
        </FadeUp>
      </div>

      <div style={{ position: "absolute", left: 100, top: 372, width: 900 }}>
        <FadeUp delay={22} duration={18}>
          <div
            style={{
              fontFamily: display,
              fontSize: 94,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: palette.navy,
            }}
          >
            A map of the
            <br />
            agent-ready web.
          </div>
        </FadeUp>
        <FadeUp delay={48}>
          <p
            style={{
              margin: "30px 0 0",
              fontFamily: sans,
              fontSize: 31,
              lineHeight: 1.42,
              color: palette.inkSoft,
              maxWidth: 850,
            }}
          >
            A DMOZ-style index of sites that speak the Open Agentic Web standard.{" "}
            <strong style={{ color: palette.navy }}>Human-curated categories.</strong>{" "}
            <strong style={{ color: palette.green }}>Agent-verified listings.</strong>
          </p>
        </FadeUp>
        <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
          {[
            { label: "DMOZ-style", delay: 66, tone: "blue" as const },
            { label: "Human-curated", delay: 96, tone: "gold" as const },
            { label: "Agent-verified", delay: 132, tone: "green" as const },
          ].map((chip) => (
            <FadeUp key={chip.label} delay={chip.delay} distance={16}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "9px 17px",
                  borderRadius: 999,
                  fontFamily: sans,
                  fontSize: 23,
                  fontWeight: 700,
                  color:
                    chip.tone === "green"
                      ? "#166534"
                      : chip.tone === "blue"
                        ? palette.navyMid
                        : "#92400e",
                  background:
                    chip.tone === "green"
                      ? palette.mint
                      : chip.tone === "blue"
                        ? palette.blueSoft
                        : palette.amberSoft,
                  border: `1.5px solid ${
                    chip.tone === "green"
                      ? "#a7dcb9"
                      : chip.tone === "blue"
                        ? "#b8ccf3"
                        : "#ead08a"
                  }`,
                }}
              >
                <Icon name="check" size={21} strokeWidth={2.4} />
                {chip.label}
              </span>
            </FadeUp>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 846, display: "flex", gap: 58 }}>
        <FadeUp delay={98}>
          <BigStat value="26" label="Verified sites" />
        </FadeUp>
        <FadeUp delay={114}>
          <BigStat value="8" label="Live categories" />
        </FadeUp>
        <FadeUp delay={130}>
          <BigStat value="6h" label="Re-audit cadence" />
        </FadeUp>
      </div>

      {/* The card-catalog card */}
      <div
        style={{
          position: "absolute",
          left: 1068,
          top: 156,
          width: 756,
          height: 716,
          opacity: cardIn,
          translate: `${interpolate(cardIn, [0, 1], [60, 0])}px ${interpolate(cardIn, [0, 1], [24, 0])}px`,
          rotate: "-1.8deg",
        }}
      >
        {/* folder tab */}
        <div
          style={{
            position: "absolute",
            left: 30,
            top: -42,
            width: 322,
            height: 52,
            borderRadius: "14px 14px 0 0",
            background: palette.paperDeep,
            border: "1.5px solid #cfc7b4",
            borderBottom: "none",
            display: "flex",
            alignItems: "center",
            paddingLeft: 22,
            boxSizing: "border-box",
            fontFamily: mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: palette.inkSoft,
          }}
        >
          CATEGORY-INDEX / OAWDMOZ
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 18,
            background: palette.cream,
            border: "1.5px solid #cfc7b4",
            boxShadow: "0 34px 60px rgba(11,37,69,0.16), 0 2px 0 rgba(255,255,255,0.8) inset",
            padding: "34px 38px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 20,
              borderBottom: "1px solid #ddd5c3",
              marginBottom: 26,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: palette.muted,
                  marginBottom: 8,
                }}
              >
                Curated taxonomy
              </div>
              <div
                style={{
                  fontFamily: display,
                  fontSize: 45,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: palette.navy,
                }}
              >
                Browse by category
              </div>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                padding: "7px 14px",
                borderRadius: 999,
                background: palette.mint,
                border: "1.5px solid #a7dcb9",
                fontFamily: sans,
                fontSize: 19,
                fontWeight: 700,
                color: "#166534",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: palette.greenBright,
                }}
              />
              8 live
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "repeat(4, 72px)",
              columnGap: 16,
              rowGap: 13,
            }}
          >
            {categories.map(([order, name], index) => (
              <CategoryRow
                key={order}
                index={index}
                order={order}
                name={name}
                delay={92 + index * 9}
              />
            ))}
          </div>

          <div
            style={{
              marginTop: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: mono,
              fontSize: 18,
              color: palette.muted,
            }}
          >
            <span>Every listing passed the live audit.</span>
            <span>taxonomy.json</span>
          </div>
        </div>

        {/* Rubber stamp */}
        <div
          style={{
            position: "absolute",
            right: 34,
            bottom: 42,
            padding: "14px 24px 13px",
            borderRadius: 12,
            border: "5px double #15803d",
            background: "rgba(251,248,240,0.94)",
            color: palette.green,
            textAlign: "center",
            rotate: "-9deg",
            opacity: stamp,
            scale: `${interpolate(stamp, [0, 1], [1.7, 1])}`,
            boxShadow: "0 8px 20px rgba(11,37,69,0.16)",
          }}
        >
          <div
            style={{
              fontFamily: sans,
              fontSize: 31,
              fontWeight: 800,
              letterSpacing: "0.1em",
              lineHeight: 1,
            }}
          >
            AGENT-VERIFIED
          </div>
          <div
            style={{
              marginTop: 7,
              fontFamily: mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            LIVE AUDIT PASSED · 100/100
          </div>
        </div>
      </div>

      <SceneFooter n={2} />
    </AbsoluteFill>
  );
};
