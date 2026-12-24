import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  clamp,
  DarkBackground,
  easeOut,
  FadeUp,
  FadeUp as Reveal,
  Icon,
  IconName,
  Kicker,
  SceneFooter,
} from "../components";
import { display, mono, palette, sans } from "../theme";

const features: {
  icon: IconName;
  title: string;
  body: string;
  delay: number;
}[] = [
  {
    icon: "key",
    title: "Your key",
    body: "Bring your own AI key. It stays in your browser.",
    delay: 108,
  },
  {
    icon: "doc",
    title: "Read-only tools",
    body: "Reads index.json. Never invents listings.",
    delay: 172,
  },
  {
    icon: "chat",
    title: "Plain words",
    body: "Ask by category, capability, or score.",
    delay: 230,
  },
];

export const ConciergeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const panelIn = interpolate(frame, [18, 52], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const settingsRing = interpolate(frame, [114, 132, 164, 182], [0, 1, 1, 0], clamp);
  const inputRing = interpolate(frame, [234, 250, 302, 318], [0, 1, 1, 0.45], clamp);
  const sampleIn = interpolate(frame, [296, 322], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const pulse = 0.75 + Math.sin(frame / 6) * 0.25;

  return (
    <AbsoluteFill>
      <DarkBackground greenGlow={0.16} warmGlow={0.12} />

      <Kicker color={palette.bluePale} style={{ position: "absolute", left: 96, top: 80 }}>
        BYOK concierge · bottom-right bubble
      </Kicker>

      <FadeUp delay={10} duration={18} style={{ position: "absolute", left: 96, top: 122 }}>
        <div
          style={{
            fontFamily: display,
            fontSize: 94,
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: palette.white,
          }}
        >
          Ask for a shortlist.
        </div>
      </FadeUp>

      <FadeUp delay={26} style={{ position: "absolute", left: 96, top: 238, width: 1120 }}>
        <div
          style={{
            fontFamily: sans,
            fontSize: 32,
            lineHeight: 1.42,
            color: "rgba(255,255,255,0.76)",
          }}
        >
          Your own AI key. Read-only tools. Answers grounded in the public{" "}
          <span style={{ fontFamily: mono, color: palette.mintPale, fontSize: 30 }}>index.json</span>.
        </div>
      </FadeUp>

      {/* Three capability cards */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 370,
          display: "flex",
          gap: 22,
        }}
      >
        {features.map((feature) => (
          <FadeUp key={feature.title} delay={feature.delay} duration={16} distance={24}>
            <div
              style={{
                width: 358,
                height: 240,
                boxSizing: "border-box",
                padding: "26px 26px 24px",
                borderRadius: 16,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.16)",
                boxShadow: "0 20px 44px rgba(0,0,0,0.22)",
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 12,
                  background: "rgba(125,211,252,0.14)",
                  border: "1px solid rgba(125,211,252,0.3)",
                  color: palette.bluePale,
                  marginBottom: 20,
                }}
              >
                <Icon name={feature.icon} size={28} />
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 33,
                  fontWeight: 700,
                  letterSpacing: "-0.015em",
                  color: palette.white,
                  marginBottom: 10,
                }}
              >
                {feature.title}
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 25,
                  lineHeight: 1.4,
                  color: "rgba(255,255,255,0.72)",
                }}
              >
                {feature.body}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      {/* Sample grounded result */}
      <Reveal
        delay={296}
        duration={20}
        style={{ position: "absolute", left: 96, top: 656, width: 1118 }}
      >
        <div
          style={{
            fontFamily: sans,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.17em",
            textTransform: "uppercase",
            color: palette.bluePale,
            marginBottom: 12,
          }}
        >
          Sample result · grounded in index.json
        </div>
      </Reveal>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 696,
          width: 1118,
          height: 168,
          boxSizing: "border-box",
          padding: "20px 26px",
          borderRadius: 16,
          background: "rgba(8, 30, 54, 0.82)",
          border: "1px solid rgba(167,243,208,0.34)",
          boxShadow: `0 22px 46px rgba(0,0,0,0.28), 0 0 0 ${interpolate(
            sampleIn,
            [0, 1],
            [0, 1],
          )}px rgba(167,243,208,0.08)`,
          opacity: sampleIn,
          translate: `0px ${interpolate(sampleIn, [0, 1], [26, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: mono,
            fontSize: 20,
            color: palette.bluePale,
            marginBottom: 16,
          }}
        >
          <Icon name="search" size={19} />
          <span>
            search_directory(<span style={{ color: palette.mintPale }}>"houseplant"</span>) → 1 match
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 12,
              background: palette.mint,
              border: "1px solid #9fd8b5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: display,
              fontSize: 34,
              fontWeight: 700,
              color: palette.green,
              flexShrink: 0,
            }}
          >
            P
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: display,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.05,
                color: palette.white,
              }}
            >
              Plant Doctor
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: sans,
                fontSize: 21,
                fontWeight: 600,
                color: "rgba(255,255,255,0.62)",
              }}
            >
              Home &amp; Garden · houseplant care agent
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <span
              style={{
                fontFamily: mono,
                fontSize: 22,
                fontWeight: 700,
                padding: "7px 12px",
                borderRadius: 8,
                background: palette.mint,
                color: "#166534",
                border: "1px solid #9fd8b5",
              }}
            >
              100/100
            </span>
            <span
              style={{
                fontFamily: mono,
                fontSize: 20,
                padding: "7px 12px",
                borderRadius: 8,
                background: "rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(255,255,255,0.16)",
              }}
            >
              72 ms
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontFamily: sans,
                fontSize: 20,
                fontWeight: 700,
                padding: "7px 12px",
                borderRadius: 8,
                background: "rgba(34,197,94,0.16)",
                color: palette.mintPale,
                border: "1px solid rgba(34,197,94,0.36)",
              }}
            >
              <Icon name="check" size={19} strokeWidth={2.4} />
              Verified
            </span>
          </div>
        </div>
      </div>

      {/* Real BYOK concierge panel captured from the live site */}
      <div
        style={{
          position: "absolute",
          left: 1359,
          top: 66,
          width: 465,
          opacity: panelIn,
          translate: `${interpolate(panelIn, [0, 1], [540, 0])}px 0px`,
        }}
      >
        <div
          style={{
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            boxSizing: "border-box",
            background: "#0e223c",
            border: "1px solid rgba(255,255,255,0.18)",
            borderBottom: "none",
            borderRadius: "14px 14px 0 0",
            color: "rgba(255,255,255,0.78)",
            fontFamily: sans,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: palette.mintPale }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: palette.greenBright,
              }}
            />
            Live panel
          </span>
          <span style={{ fontFamily: mono, letterSpacing: 0, textTransform: "none", fontWeight: 400, opacity: 0.7 }}>
            oaw-directory
          </span>
        </div>
        <div
          style={{
            position: "relative",
            width: 465,
            height: 858.5,
            borderRadius: "0 0 14px 14px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.22)",
            boxShadow: "0 36px 80px rgba(0,0,0,0.55), 0 0 0 6px rgba(29,78,216,0.16)",
            background: palette.cream,
          }}
        >
          <Img
            src={staticFile("shots/concierge-panel.png")}
            style={{ display: "block", width: 465, height: 858.5 }}
          />
          {/* Ring around AI model settings */}
          <div
            style={{
              position: "absolute",
              left: "3.4%",
              top: "80.2%",
              width: "93.2%",
              height: "18.6%",
              borderRadius: 12,
              border: "3px solid #2563eb",
              boxShadow: "0 0 0 5px rgba(37,99,235,0.18), 0 0 28px rgba(37,99,235,0.36)",
              opacity: settingsRing * pulse,
            }}
          />
          {/* Ring around the question input */}
          <div
            style={{
              position: "absolute",
              left: "3.6%",
              top: "64.4%",
              width: "72.5%",
              height: "6.3%",
              borderRadius: 12,
              border: "3px solid #2563eb",
              boxShadow: "0 0 0 5px rgba(37,99,235,0.2), 0 0 28px rgba(37,99,235,0.4)",
              opacity: inputRing * pulse,
            }}
          />
        </div>
      </div>

      <SceneFooter n={4} dark />
    </AbsoluteFill>
  );
};
