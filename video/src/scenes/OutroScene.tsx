import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  BrowserDots,
  clamp,
  DarkBackground,
  easeOut,
  FadeUp,
  Icon,
  Logo,
  SceneFooter,
} from "../components";
import { display, mono, palette, sans } from "../theme";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cardIn = interpolate(frame, [22, 58], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const urlIn = interpolate(frame, [196, 222], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <DarkBackground greenGlow={0.2} warmGlow={0.14} />

      <FadeUp delay={2} style={{ position: "absolute", left: 96, top: 104 }}>
        <Logo size={92} light />
      </FadeUp>
      <FadeUp delay={12} style={{ position: "absolute", left: 100, top: 212 }}>
        <div
          style={{
            fontFamily: sans,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.56)",
          }}
        >
          Open Agentic Web Directory
        </div>
      </FadeUp>

      <div style={{ position: "absolute", left: 92, top: 258 }}>
        <FadeUp delay={6} duration={20} distance={36}>
          <div
            style={{
              fontFamily: display,
              fontSize: 142,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              color: palette.white,
            }}
          >
            Browse.
          </div>
        </FadeUp>
        <FadeUp delay={68} duration={20} distance={36}>
          <div
            style={{
              fontFamily: display,
              fontSize: 142,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              color: palette.bluePale,
            }}
          >
            Ask.
          </div>
        </FadeUp>
        <FadeUp delay={148} duration={20} distance={36}>
          <div
            style={{
              fontFamily: display,
              fontSize: 142,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              color: palette.mintPale,
            }}
          >
            Get listed.
          </div>
        </FadeUp>
      </div>

      <FadeUp delay={164} style={{ position: "absolute", left: 98, top: 744 }}>
        <div
          style={{
            fontFamily: sans,
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "rgba(255,255,255,0.74)",
          }}
        >
          Verified sites for the Open Agentic Web. Free to browse. Easy to join.
        </div>
      </FadeUp>

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 810,
          opacity: urlIn,
          translate: `0px ${interpolate(urlIn, [0, 1], [20, 0])}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 15,
            height: 80,
            padding: "0 28px",
            boxSizing: "border-box",
            borderRadius: 15,
            background: "rgba(255,255,255,0.075)",
            border: "1.5px solid rgba(255,255,255,0.24)",
            boxShadow: "0 22px 46px rgba(0,0,0,0.28)",
            color: palette.white,
          }}
        >
          <Icon name="globe" size={30} style={{ color: palette.bluePale }} />
          <span
            style={{
              fontFamily: mono,
              fontSize: 37,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              whiteSpace: "nowrap",
            }}
          >
            oawmoz.github.io/oaw-directory
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginLeft: 8,
              padding: "6px 12px",
              borderRadius: 999,
              background: "rgba(34,197,94,0.18)",
              border: "1px solid rgba(34,197,94,0.42)",
              color: palette.mintPale,
              fontFamily: sans,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.12em",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: palette.greenBright,
              }}
            />
            LIVE
          </span>
        </div>
      </div>

      {/* Live site snapshot, tilted in the corner */}
      <div
        style={{
          position: "absolute",
          left: 1086,
          top: 164,
          width: 820,
          opacity: cardIn,
          translate: `${interpolate(cardIn, [0, 1], [180, 0])}px 0px`,
          rotate: "3.5deg",
          transformOrigin: "50% 50%",
        }}
      >
        <div
          style={{
            borderRadius: 16,
            overflow: "hidden",
            background: "#ffffff",
            border: "1px solid rgba(255,255,255,0.24)",
            boxShadow: "0 44px 90px rgba(0,0,0,0.6), 0 0 0 8px rgba(29,78,216,0.14)",
          }}
        >
          <div
            style={{
              height: 38,
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              boxSizing: "border-box",
              background: "#0e223c",
              borderBottom: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <BrowserDots size={9} />
            <span
              style={{
                margin: "0 auto",
                padding: "4px 16px",
                borderRadius: 7,
                background: "rgba(255,255,255,0.09)",
                color: "rgba(255,255,255,0.82)",
                fontFamily: mono,
                fontSize: 15,
              }}
            >
              oawmoz.github.io/oaw-directory
            </span>
          </div>
          <Img
            src={staticFile("shots/site-concierge.png")}
            style={{ display: "block", width: 820, height: 512.5 }}
          />
        </div>
      </div>

      {/* Soft glow accents */}
      <div
        style={{
          position: "absolute",
          left: 1040,
          top: 690,
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(47,107,255,0.26), transparent 68%)",
          opacity: cardIn,
          pointerEvents: "none",
        }}
      />

      <SceneFooter n={7} dark />
    </AbsoluteFill>
  );
};
