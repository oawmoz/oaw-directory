import type { ReactNode } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  clamp,
  easeOut,
  FadeUp,
  Icon,
  type IconName,
  Kicker,
  PaperBackground,
  SceneFooter,
} from "../components";
import { display, mono, palette, sans } from "../theme";

const CHECK_FRAMES = [156, 180, 204, 228, 264];

const StageCard: React.FC<{
  step: string;
  label: string;
  icon: IconName;
  delay: number;
  children: ReactNode;
}> = ({ step, label, icon, delay, children }) => (
  <FadeUp
    delay={delay}
    duration={18}
    distance={22}
    style={{ position: "absolute", top: 286, width: "inherit", height: 628 }}
  >
    <div
      style={{
        width: "100%",
        height: 628,
        boxSizing: "border-box",
        borderRadius: 18,
        background: palette.cream,
        border: "1.5px solid #d2c9b6",
        boxShadow: "0 28px 56px rgba(11,37,69,0.12), 0 2px 0 rgba(255,255,255,0.8) inset",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          height: 84,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "0 26px",
          borderBottom: "1px dashed #d8d0be",
          background: "#fffdf8",
        }}
      >
        <span
          style={{
            width: 46,
            height: 46,
            borderRadius: 10,
            background: palette.navy,
            color: palette.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: mono,
            fontSize: 21,
            fontWeight: 700,
          }}
        >
          {step}
        </span>
        <span
          style={{
            fontFamily: sans,
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: "0.15em",
            color: palette.navy,
          }}
        >
          {label}
        </span>
        <Icon name={icon} size={27} style={{ marginLeft: "auto", color: palette.blue }} />
      </div>
      {children}
    </div>
  </FadeUp>
);

const FileCard: React.FC<{
  name: string;
  lines: string[];
  delay: number;
}> = ({ name, lines, delay }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 16], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const flash = interpolate(frame, [delay, delay + 6, delay + 34], [0, 1, 0], clamp);
  return (
    <div
      style={{
        marginTop: 14,
        padding: "15px 17px 16px",
        boxSizing: "border-box",
        height: 154,
        borderRadius: 12,
        background: "#ffffff",
        border: `1.5px solid ${flash > 0.05 ? `rgba(37,99,235,${0.35 + flash * 0.65})` : "#d8d0be"}`,
        boxShadow: `0 0 0 ${flash * 5}px rgba(37,99,235,0.12), 0 4px 10px rgba(11,37,69,0.06)`,
        opacity: 0.28 + progress * 0.72,
        translate: `0px ${interpolate(progress, [0, 1], [20, 0])}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          marginBottom: 10,
          color: palette.navy,
        }}
      >
        <Icon name="doc" size={22} style={{ color: palette.blue }} />
        <span
          style={{
            fontFamily: mono,
            fontSize: 20.5,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontFamily: mono,
            fontSize: 15,
            fontWeight: 700,
            color: palette.green,
            background: palette.mint,
            borderRadius: 5,
            padding: "2px 7px",
          }}
        >
          GET
        </span>
      </div>
      {lines.map((line) => (
        <div
          key={line}
          style={{
            fontFamily: mono,
            fontSize: 16.5,
            lineHeight: 1.55,
            color: palette.muted,
            whiteSpace: "nowrap",
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
};

const CheckRow: React.FC<{
  label: string;
  detail: string;
  activeAt: number;
  last?: boolean;
}> = ({ label, detail, activeAt, last = false }) => {
  const frame = useCurrentFrame();
  const active = interpolate(frame, [activeAt, activeAt + 12], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        height: 88,
        padding: "0 12px",
        margin: "0 -12px",
        boxSizing: "border-box",
        borderRadius: 11,
        borderBottom: last ? "none" : "1px dashed #d8d0be",
        background: `rgba(220, 252, 231, ${active * 0.52})`,
        opacity: 0.38 + active * 0.62,
      }}
    >
      <span
        style={{
          width: 42,
          height: 42,
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: active > 0.05 ? palette.green : "#ffffff",
          border: `1.5px solid ${active > 0.05 ? palette.green : "#cfc7b4"}`,
          color: palette.white,
          flexShrink: 0,
        }}
      >
        <span style={{ opacity: active, scale: `${0.6 + active * 0.4}` }}>
          <Icon name="check" size={25} strokeWidth={2.6} />
        </span>
      </span>
      <span
        style={{
          fontFamily: sans,
          fontSize: 29,
          fontWeight: 700,
          letterSpacing: "-0.015em",
          color: palette.navy,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <span
        style={{
          marginLeft: "auto",
          fontFamily: mono,
          fontSize: 18,
          color: active > 0.5 ? palette.green : palette.muted,
          whiteSpace: "nowrap",
        }}
      >
        {detail}
      </span>
    </div>
  );
};

export const AuditScene: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [336, 360], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const awaiting = interpolate(frame, [0, 12, 326, 342], [0, 1, 1, 0], clamp);
  const stampDetails = interpolate(frame, [350, 370], [0, 1], clamp);
  const failNote = interpolate(frame, [414, 436], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const scanX = interpolate(frame, [262, 312], [-120, 700], clamp);
  const scanOpacity = interpolate(frame, [258, 268, 302, 314], [0, 1, 1, 0], clamp);
  const arrowBob = Math.sin(frame / 7) * 5;

  return (
    <AbsoluteFill>
      <PaperBackground blueGlow={0.09} />

      <Kicker style={{ position: "absolute", left: 96, top: 80 }}>The audit</Kicker>
      <FadeUp delay={4} duration={18} style={{ position: "absolute", left: 96, top: 118 }}>
        <div
          style={{
            fontFamily: display,
            fontSize: 86,
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: palette.navy,
            whiteSpace: "nowrap",
          }}
        >
          Every listing earns its place.
        </div>
      </FadeUp>

      <FadeUp delay={22} style={{ position: "absolute", right: 96, top: 118 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 15,
            height: 72,
            padding: "0 26px 0 16px",
            borderRadius: 36,
            background: "#ffffff",
            border: "1.5px solid #cfc7b4",
            boxShadow: "0 12px 26px rgba(11,37,69,0.1)",
          }}
        >
          <span
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: palette.blueSoft,
              color: palette.blue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              rotate: `${(frame - 20) * 0.55}deg`,
            }}
          >
            <Icon name="refresh" size={25} strokeWidth={2.1} />
          </span>
          <span
            style={{
              fontFamily: sans,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: palette.navy,
              whiteSpace: "nowrap",
            }}
          >
            RE-AUDITED EVERY 6 HOURS
          </span>
        </div>
      </FadeUp>

      {/* Stage 1 — Fetch */}
      <div style={{ position: "absolute", left: 96, top: 0, width: 400, height: 628 }}>
        <StageCard step="01" label="FETCH" icon="globe" delay={8}>
          <div style={{ padding: "22px 26px" }}>
            <div
              style={{
                fontFamily: sans,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: palette.muted,
                marginBottom: 9,
              }}
            >
              Site under audit
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                height: 48,
                padding: "0 13px",
                borderRadius: 10,
                background: "#ffffff",
                border: "1.5px solid #d8d0be",
                color: palette.navy,
                fontFamily: mono,
                fontSize: 18.5,
                fontWeight: 700,
                marginBottom: 18,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: palette.greenBright,
                  flexShrink: 0,
                }}
              />
              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                isgudtek.github.io/plant-doctor
              </span>
            </div>
            <FileCard
              name="agent-manifest.json"
              lines={['"networks": [ {', '  "name": "plant_doctor",', '  "hocon": "./plant_doctor…"', "} ]"]}
              delay={66}
            />
            <FileCard
              name="network file"
              lines={['"tools": [ "front_man", … ]', '"instructions": "…"', "HOCON · CORS · HTTPS"]}
              delay={100}
            />
          </div>
        </StageCard>
      </div>

      {/* Stage 2 — Check */}
      <div style={{ position: "absolute", left: 536, top: 0, width: 760, height: 628 }}>
        <StageCard step="02" label="CHECK" icon="shield" delay={24}>
          <div style={{ padding: "18px 26px 0", position: "relative" }}>
            <div
              style={{
                fontFamily: mono,
                fontSize: 17,
                color: palette.muted,
                marginBottom: 8,
              }}
            >
              5 checks · every candidate · every run
            </div>
            <CheckRow label="HTTPS 200" detail="public origin" activeAt={CHECK_FRAMES[0]} />
            <CheckRow label="CORS header" detail="agents can read it" activeAt={CHECK_FRAMES[1]} />
            <CheckRow label="Valid JSON" detail="manifest + network" activeAt={CHECK_FRAMES[2]} />
            <CheckRow
              label="front_man tool exists"
              detail="named in tools[]"
              activeAt={CHECK_FRAMES[3]}
            />
            <CheckRow
              label="No prompt injection"
              detail="scan clean"
              activeAt={CHECK_FRAMES[4]}
              last
            />
            {/* Scanning beam over the safety row */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 412,
                width: 120,
                height: 80,
                borderRadius: 12,
                background:
                  "linear-gradient(90deg, rgba(37,99,235,0) 0%, rgba(37,99,235,0.16) 55%, rgba(37,99,235,0.34) 100%)",
                borderRight: "2px solid rgba(37,99,235,0.6)",
                translate: `${scanX}px 0px`,
                opacity: scanOpacity,
                pointerEvents: "none",
              }}
            />
          </div>
        </StageCard>
      </div>

      {/* Stage 3 — Publish */}
      <div style={{ position: "absolute", left: 1336, top: 0, width: 488, height: 628 }}>
        <StageCard step="03" label="PUBLISH" icon="check" delay={40}>
          <div
            style={{
              position: "relative",
              height: 544,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "26px 28px 0",
              boxSizing: "border-box",
            }}
          >
            {/* Awaiting state */}
            <div
              style={{
                position: "absolute",
                top: 76,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                opacity: awaiting,
              }}
            >
              <div
                style={{
                  width: 238,
                  height: 238,
                  borderRadius: "50%",
                  border: "2px dashed #c9c0ad",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: palette.soft,
                }}
              >
                <Icon name="refresh" size={58} strokeWidth={1.5} />
              </div>
              <div style={{ fontFamily: mono, fontSize: 21, color: palette.muted }}>
                awaiting audit…
              </div>
            </div>

            {/* The stamp */}
            <div
              style={{
                marginTop: 8,
                width: 288,
                height: 288,
                borderRadius: "50%",
                border: "7px double #15803d",
                background: "rgba(220,252,231,0.62)",
                boxShadow: "0 16px 34px rgba(21,128,61,0.16), 0 0 0 4px rgba(21,128,61,0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: palette.green,
                rotate: "-8deg",
                opacity: stamp,
                scale: `${interpolate(stamp, [0, 1], [1.7, 1])}`,
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 55,
                  fontWeight: 800,
                  letterSpacing: "-0.045em",
                  lineHeight: 1,
                }}
              >
                100/100
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: sans,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                }}
              >
                CONFORMANCE
              </div>
              <div
                style={{
                  width: 142,
                  height: 2,
                  background: "rgba(21,128,61,0.45)",
                  margin: "12px 0 11px",
                }}
              />
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 29,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                }}
              >
                VERIFIED
              </div>
            </div>

            <div
              style={{
                marginTop: 18,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 9,
                opacity: stampDetails,
                translate: `0px ${interpolate(stampDetails, [0, 1], [14, 0])}px`,
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 22,
                  fontWeight: 700,
                  color: palette.navy,
                }}
              >
                Written to <span style={{ fontFamily: mono, fontSize: 21 }}>index.json</span>
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 19,
                  color: palette.green,
                  background: palette.mint,
                  border: "1px solid #a7dcb9",
                  borderRadius: 7,
                  padding: "5px 12px",
                }}
              >
                "conformance_score": 100
              </div>
            </div>

            {/* Failure note */}
            <div
              style={{
                position: "absolute",
                left: 28,
                right: 28,
                bottom: 18,
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "10px 15px",
                borderRadius: 10,
                background: "#f4eadf",
                border: "1px dashed #d3b99d",
                opacity: failNote,
                translate: `0px ${interpolate(failNote, [0, 1], [14, 0])}px`,
              }}
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  background: "#c2410c",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 20.5,
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: "#7c2d12",
                }}
              >
                Any check fails → the site is skipped, not listed.
              </span>
            </div>
          </div>
        </StageCard>
      </div>

      {/* Connectors */}
      <div
        style={{
          position: "absolute",
          left: 501,
          top: 583,
          color: palette.blue,
          opacity: 0.85,
          translate: `${arrowBob}px 0px`,
        }}
      >
        <Icon name="arrow" size={30} strokeWidth={2.5} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 1301,
          top: 583,
          color: palette.blue,
          opacity: 0.85,
          translate: `${-arrowBob}px 0px`,
        }}
      >
        <Icon name="arrow" size={30} strokeWidth={2.5} />
      </div>

      <SceneFooter n={5} />
    </AbsoluteFill>
  );
};
