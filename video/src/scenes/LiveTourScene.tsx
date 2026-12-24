import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  BrowserDots,
  clamp,
  DarkBackground,
  easeInOut,
  Icon,
  SceneFooter,
} from "../components";
import { mono, palette, sans } from "../theme";

const W = 1728;
const H = 862;
const BASE = W / 1600;

type CamKey = {
  f: number;
  z: number;
  fx: number;
  fy: number;
  ax: number;
  ay: number;
};

const camKeys: CamKey[] = [
  { f: 0, z: 1.0, fx: 800, fy: 398, ax: 0.5, ay: 0.5 },
  { f: 56, z: 1.0, fx: 800, fy: 398, ax: 0.5, ay: 0.5 },
  { f: 86, z: 1.56, fx: 515, fy: 326, ax: 0.5, ay: 0.46 },
  { f: 128, z: 1.56, fx: 515, fy: 326, ax: 0.5, ay: 0.46 },
  { f: 158, z: 1.22, fx: 760, fy: 450, ax: 0.5, ay: 0.5 },
  { f: 190, z: 1.22, fx: 760, fy: 450, ax: 0.5, ay: 0.5 },
  { f: 220, z: 2.0, fx: 715, fy: 370, ax: 0.5, ay: 0.46 },
  { f: 420, z: 2.07, fx: 715, fy: 370, ax: 0.5, ay: 0.46 },
];

const cameraAt = (frame: number) => {
  let a = camKeys[0];
  let b = camKeys[camKeys.length - 1];
  for (let i = 0; i < camKeys.length - 1; i++) {
    if (frame >= camKeys[i].f && frame <= camKeys[i + 1].f) {
      a = camKeys[i];
      b = camKeys[i + 1];
      break;
    }
  }
  if (frame <= camKeys[0].f) {
    a = camKeys[0];
    b = camKeys[0];
  }
  const raw = b.f === a.f ? 0 : (frame - a.f) / (b.f - a.f);
  const t = interpolate(raw, [0, 1], [0, 1], { ...clamp, easing: easeInOut });
  const z = interpolate(t, [0, 1], [a.z, b.z]);
  const fx = interpolate(t, [0, 1], [a.fx, b.fx]);
  const fy = interpolate(t, [0, 1], [a.fy, b.fy]);
  const ax = interpolate(t, [0, 1], [a.ax, b.ax]);
  const ay = interpolate(t, [0, 1], [a.ay, b.ay]);

  const minTx = W - 1600 * BASE * z;
  const minTy = H - 1000 * BASE * z;
  const tx = Math.min(0, Math.max(minTx, ax * W - z * fx * BASE));
  const ty = Math.min(0, Math.max(minTy, ay * H - z * fy * BASE));
  return { z, tx, ty };
};

const windowOpacity = (frame: number, start: number, end: number, fade = 9) =>
  Math.min(
    interpolate(frame, [start, start + fade], [0, 1], clamp),
    interpolate(frame, [end - fade, end], [1, 0], clamp),
  );

const Highlight: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  glow: string;
  opacity: number;
  pulse?: boolean;
}> = ({ x, y, w, h, color, glow, opacity, pulse }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 7,
      border: `3px solid ${color}`,
      boxShadow: `0 0 0 5px ${glow}, 0 0 28px ${glow}`,
      opacity,
      scale: pulse ? 1 : undefined,
    }}
  />
);

export const LiveTourScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = cameraAt(frame);
  const cross = interpolate(frame, [142, 164], [0, 1], clamp);

  const captions = [
    {
      start: 8,
      end: 64,
      text: "The live site — one catalogue for the agent-ready web.",
    },
    {
      start: 72,
      end: 136,
      text: "Search by capability  ·  browse the live categories.",
    },
    {
      start: 150,
      end: 202,
      text: "“hotel” → 5 verified stays. The list updates as you type.",
    },
    {
      start: 212,
      end: 396,
      text: "Every badge is earned: 100/100 conformance · CORS ✓ · Safety ✓ · last verified.",
    },
  ];

  return (
    <AbsoluteFill>
      <DarkBackground greenGlow={0.14} warmGlow={0.06} />

      <div
        style={{
          position: "absolute",
          left: 100,
          top: 20,
          right: 100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "rgba(255,255,255,0.64)",
          fontFamily: sans,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.17em",
          textTransform: "uppercase",
        }}
      >
        <span>Live site tour</span>
        <span style={{ letterSpacing: "0.08em", textTransform: "none", fontWeight: 600, opacity: 0.8 }}>
          Captured from the deployed directory
        </span>
      </div>

      {/* Browser window */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 58,
          width: W,
          height: H + 44,
          borderRadius: 18,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.2)",
          background: "#ffffff",
          boxShadow: "0 44px 100px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.3)",
        }}
      >
        {/* Chrome bar */}
        <div
          style={{
            height: 44,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            boxSizing: "border-box",
            background: "#0e223c",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            position: "relative",
          }}
        >
          <BrowserDots size={11} />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              translate: "-50% -50%",
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "6px 20px",
              borderRadius: 9,
              background: "rgba(255,255,255,0.09)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.88)",
              fontFamily: mono,
              fontSize: 19,
            }}
          >
            <Icon name="lock" size={17} style={{ opacity: 0.7 }} />
            oawmoz.github.io/oaw-directory
          </div>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 9,
              color: palette.mintPale,
              fontFamily: sans,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: palette.greenBright,
                boxShadow: `0 0 0 ${4 + Math.sin(frame / 7) * 1.5}px rgba(34,197,94,0.18)`,
              }}
            />
            LIVE CAPTURE
          </div>
        </div>

        {/* Site viewport */}
        <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: "#ffffff" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: W,
              height: 1080,
              transformOrigin: "0 0",
              transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.z})`,
            }}
          >
            <Img
              src={staticFile("shots/site-home.png")}
              style={{ position: "absolute", left: 0, top: 0, width: W, height: 1080, display: "block" }}
            />
            {/* Crossfade to the filtered "hotel" view */}
            <Img
              src={staticFile("shots/site-search-hotel.png")}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: W,
                height: 1080,
                display: "block",
                opacity: cross,
              }}
            />

            {/* Highlight layer in logical screenshot coordinates */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 1600,
                height: 1000,
                transformOrigin: "0 0",
                transform: `scale(${BASE})`,
              }}
            >
              <Highlight
                x={414}
                y={224}
                w={606}
                h={42}
                color="#2563eb"
                glow="rgba(37,99,235,0.24)"
                opacity={windowOpacity(frame, 70, 136, 8) * (0.82 + Math.sin(frame / 5) * 0.18)}
              />
              <Highlight
                x={186}
                y={170}
                w={212}
                h={192}
                color="#2563eb"
                glow="rgba(37,99,235,0.2)"
                opacity={windowOpacity(frame, 92, 136, 8)}
              />
              <Highlight
                x={410}
                y={284}
                w={618}
                h={560}
                color="#2563eb"
                glow="rgba(37,99,235,0.16)"
                opacity={windowOpacity(frame, 164, 204, 8)}
              />
              <Highlight
                x={954}
                y={316}
                w={70}
                h={30}
                color="#2563eb"
                glow="rgba(37,99,235,0.28)"
                opacity={
                  windowOpacity(frame, 208, 408, 8) * (0.84 + Math.sin(frame / 5.5) * 0.16)
                }
              />
              <Highlight
                x={419}
                y={381}
                w={410}
                h={18}
                color="#16a34a"
                glow="rgba(22,163,74,0.26)"
                opacity={windowOpacity(frame, 244, 408, 8)}
              />
            </div>
          </div>

          {/* Beat captions */}
          {captions.map((caption) => (
            <div
              key={caption.start}
              style={{
                position: "absolute",
                left: "50%",
                bottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 12,
                maxWidth: 1560,
                padding: "12px 26px",
                borderRadius: 30,
                background: "rgba(6, 22, 44, 0.9)",
                border: "1px solid rgba(255,255,255,0.16)",
                boxShadow: "0 14px 34px rgba(0,0,0,0.28)",
                color: "rgba(255,255,255,0.96)",
                fontFamily: sans,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.25,
                whiteSpace: "nowrap",
                opacity: windowOpacity(frame, caption.start, caption.end, 8),
                translate: `-50% ${interpolate(
                  windowOpacity(frame, caption.start, caption.end, 8),
                  [0, 1],
                  [10, 0],
                )}px`,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: palette.mintPale,
                  flexShrink: 0,
                }}
              />
              {caption.text}
            </div>
          ))}
        </div>
      </div>

      <SceneFooter n={3} dark />
    </AbsoluteFill>
  );
};
