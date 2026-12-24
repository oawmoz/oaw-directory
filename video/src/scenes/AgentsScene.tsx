import type { ReactNode } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  clamp,
  easeOut,
  FadeUp,
  Icon,
  Kicker,
  PaperBackground,
  SceneFooter,
} from "../components";
import { display, mono, palette, sans } from "../theme";

const codeStyle = {
  fontFamily: mono,
  fontSize: 18,
  lineHeight: 1.62,
  color: palette.inkSoft,
  whiteSpace: "nowrap",
} as const;

const StepRow: React.FC<{
  n: string;
  title: string;
  desc: ReactNode;
  activeAt: number;
  final?: boolean;
  last?: boolean;
}> = ({ n, title, desc, activeAt, final = false, last = false }) => {
  const frame = useCurrentFrame();
  const active = interpolate(frame, [activeAt, activeAt + 14], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const accent = final ? palette.green : palette.navy;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 22,
        height: 138,
        padding: "0 24px",
        boxSizing: "border-box",
        borderBottom: last ? "none" : "1px dashed #d8d0be",
        background: final
          ? `rgba(220, 252, 231, ${active * 0.62})`
          : `rgba(219, 231, 255, ${active * 0.56})`,
        opacity: 0.5 + active * 0.5,
        translate: `${interpolate(active, [0, 1], [20, 0])}px 0px`,
      }}
    >
      <span
        style={{
          width: 58,
          height: 58,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontFamily: mono,
          fontSize: 22,
          fontWeight: 700,
          background: active > 0.05 ? accent : "#ffffff",
          border: `1.5px solid ${active > 0.05 ? accent : "#cfc7b4"}`,
          color: active > 0.05 ? palette.white : palette.muted,
          scale: `${0.9 + active * 0.1}`,
        }}
      >
        {final && active > 0.5 ? <Icon name="check" size={28} strokeWidth={2.6} /> : n}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: sans,
            fontSize: 31,
            fontWeight: 700,
            letterSpacing: "-0.015em",
            color: accent,
            marginBottom: 6,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: sans,
            fontSize: 23,
            lineHeight: 1.36,
            color: palette.inkSoft,
          }}
        >
          {desc}
        </div>
      </div>
      {final ? (
        <span
          style={{
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "7px 13px",
            borderRadius: 999,
            background: palette.mint,
            border: "1.5px solid #9fd8b5",
            color: "#166534",
            fontFamily: sans,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.1em",
            opacity: active,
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
          NEXT AUDIT
        </span>
      ) : null}
    </div>
  );
};

const FileTile: React.FC<{
  name: string;
  badge: string;
  lines: string[];
  delay: number;
}> = ({ name, badge, lines, delay }) => (
  <FadeUp delay={delay} duration={16} distance={20}>
    <div
      style={{
        width: 385,
        height: 188,
        boxSizing: "border-box",
        padding: "18px 20px",
        borderRadius: 16,
        background: palette.cream,
        border: "1.5px solid #d2c9b6",
        boxShadow: "0 18px 36px rgba(11,37,69,0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          paddingBottom: 12,
          marginBottom: 13,
          borderBottom: "1px dashed #d8d0be",
        }}
      >
        <Icon name="doc" size={21} style={{ color: palette.blue }} />
        <span
          style={{
            fontFamily: mono,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: palette.navy,
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontFamily: sans,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: palette.blue,
            background: palette.blueSoft,
            borderRadius: 5,
            padding: "3px 6px",
          }}
        >
          {badge}
        </span>
      </div>
      {lines.map((line) => (
        <div
          key={line}
          style={{
            fontFamily: mono,
            fontSize: 17.5,
            lineHeight: 1.62,
            color: palette.inkSoft,
            whiteSpace: "nowrap",
          }}
        >
          {line}
        </div>
      ))}
    </div>
  </FadeUp>
);

export const AgentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const indexCardIn = interpolate(frame, [70, 92], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const indexFlash = interpolate(frame, [82, 90, 140, 172], [0, 1, 1, 0], clamp);
  const pingIn = interpolate(frame, [226, 250], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const pingPulse = interpolate(frame, [236, 250, 300, 326], [0, 1, 1, 0], clamp);
  const codeLines = [
    "{",
    '  "total_verified": 26,',
    '  "sites": [',
    '    { "network_name": "plant_doctor", "conformance_score": 100 },',
    '    { "network_name": "hotel-transit", "conformance_score": 100 },',
    "    … 24 more verified sites",
    "  ]",
    "}",
  ];

  return (
    <AbsoluteFill>
      <PaperBackground blueGlow={0.1} />

      <Kicker style={{ position: "absolute", left: 96, top: 74 }}>Open by design</Kicker>
      <FadeUp delay={4} duration={18} style={{ position: "absolute", left: 96, top: 110 }}>
        <div
          style={{
            fontFamily: display,
            fontSize: 82,
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: palette.navy,
            whiteSpace: "nowrap",
          }}
        >
          Built for agents. Easy to join.
        </div>
      </FadeUp>
      <FadeUp delay={18} style={{ position: "absolute", right: 96, top: 126 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "11px 18px",
            borderRadius: 999,
            background: "#ffffff",
            border: "1.5px solid #cfc7b4",
            color: palette.navy,
            fontFamily: mono,
            fontSize: 19,
            fontWeight: 700,
            boxShadow: "0 10px 22px rgba(11,37,69,0.08)",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: palette.greenBright,
            }}
          />
          one public registry
        </div>
      </FadeUp>

      {/* Left column — agents */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 226,
          fontFamily: sans,
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: palette.blue,
        }}
      >
        For agents
      </div>

      {/* index.json registry card */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 264,
          width: 790,
          height: 252,
          boxSizing: "border-box",
          borderRadius: 16,
          background: palette.cream,
          border: `1.5px solid ${indexFlash > 0.05 ? `rgba(37,99,235,${0.4 + indexFlash * 0.6})` : "#d2c9b6"}`,
          boxShadow: `0 0 0 ${indexFlash * 6}px rgba(37,99,235,0.1), 0 22px 44px rgba(11,37,69,0.1)`,
          opacity: indexCardIn,
          translate: `0px ${interpolate(indexCardIn, [0, 1], [22, 0])}px`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: 60,
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "0 22px",
            borderBottom: "1px dashed #d8d0be",
            background: "#fffdf8",
          }}
        >
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 9,
              background: palette.blueSoft,
              color: palette.blue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="doc" size={22} />
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 29,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              color: palette.navy,
            }}
          >
            index.json
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontFamily: sans,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.13em",
              color: "#166534",
              background: palette.mint,
              border: "1px solid #a7dcb9",
              borderRadius: 999,
              padding: "5px 11px",
            }}
          >
            PUBLIC REGISTRY
          </span>
        </div>
        <div style={{ padding: "13px 22px" }}>
          {codeLines.map((line, i) => {
            const lineIn = interpolate(frame, [88 + i * 5, 100 + i * 5], [0, 1], clamp);
            return (
              <div
                key={line}
                style={{
                  ...codeStyle,
                  opacity: lineIn,
                  color: line.includes('"conformance_score"')
                    ? palette.green
                    : line.includes("total_verified")
                      ? palette.navyMid
                      : line.includes("…")
                        ? palette.muted
                        : palette.inkSoft,
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ position: "absolute", left: 96, top: 540, display: "flex", gap: 20 }}>
        <FileTile
          name="agent-manifest.json"
          badge="EXPORT"
          lines={['"networks": [ {', '  "name": "oaw_directory",', '  "front_man": "…"', '} ]']}
          delay={152}
        />
        <FileTile
          name="directory-bridge.json"
          badge="BRIDGE"
          lines={['"directory_url": "…"', '"ping_relay_url": "…"', '"privacy_rule": "3 fields"']}
          delay={170}
        />
      </div>

      {/* Anonymous ping strip */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 748,
          width: 790,
          height: 138,
          boxSizing: "border-box",
          padding: "18px 24px",
          borderRadius: 16,
          background: palette.navy,
          border: "1.5px solid rgba(125,211,252,0.35)",
          boxShadow: `0 22px 44px rgba(11,37,69,0.24), 0 0 0 ${pingPulse * 5}px rgba(37,99,235,0.14)`,
          opacity: pingIn,
          translate: `0px ${interpolate(pingIn, [0, 1], [22, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 15,
          }}
        >
          <span
            style={{
              fontFamily: sans,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.17em",
              textTransform: "uppercase",
              color: palette.bluePale,
            }}
          >
            Anonymous ping relay
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: sans,
              fontSize: 18,
              fontWeight: 700,
              color: palette.mintPale,
            }}
          >
            <Icon name="lock" size={19} />
            privacy rule
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {["target_url", "latency_ms", "status"].map((field) => (
            <span
              key={field}
              style={{
                fontFamily: mono,
                fontSize: 21,
                padding: "7px 12px",
                borderRadius: 8,
                background: "rgba(255,255,255,0.09)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: palette.white,
                whiteSpace: "nowrap",
              }}
            >
              {field}
            </span>
          ))}
          <span
            style={{
              marginLeft: "auto",
              fontFamily: sans,
              fontSize: 21,
              fontWeight: 700,
              color: palette.mintPale,
              whiteSpace: "nowrap",
            }}
          >
            No prompts. No keys.
          </span>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          position: "absolute",
          left: 918,
          top: 226,
          width: 1,
          height: 676,
          background: "rgba(11,37,69,0.14)",
        }}
      />

      {/* Right column — join */}
      <div
        style={{
          position: "absolute",
          left: 948,
          top: 226,
          fontFamily: sans,
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: palette.green,
        }}
      >
        Join in four steps
      </div>

      <FadeUp delay={40} duration={18} distance={22} style={{ position: "absolute", left: 948, top: 264 }}>
        <div
          style={{
            width: 876,
            borderRadius: 18,
            background: palette.cream,
            border: "1.5px solid #d2c9b6",
            boxShadow: "0 28px 56px rgba(11,37,69,0.12), 0 2px 0 rgba(255,255,255,0.8) inset",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 62,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px",
              background: "#fffdf8",
              borderBottom: "1px dashed #d8d0be",
            }}
          >
            <span
              style={{
                fontFamily: mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.02em",
                color: palette.muted,
              }}
            >
  enroll form → audit → index.json
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: sans,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: palette.green,
              }}
            >
              <Icon name="refresh" size={19} strokeWidth={2.2} />
              6h
            </span>
          </div>
          <StepRow
            n="01"
            title="Publish"
            desc={
              <>
                Put <strong style={{ color: palette.navy }}>agent-manifest.json</strong> and the resolved
                network on a public HTTPS origin with CORS.
              </>
            }
            activeAt={326}
          />
          <StepRow
            n="02"
            title="Link"
            desc={
              <>
                Add the <code style={{ fontFamily: mono, fontSize: 21, color: palette.navy }}>oaw_directory</code>{" "}
                binding and copy the directory bridge.
              </>
            }
            activeAt={404}
          />
          <StepRow
            n="03"
            title="Enroll"
            desc={
              <>
                Open the <strong style={{ color: palette.navy }}>Enroll a site</strong> form on GitHub, or add
                your URL to{" "}
                <code
                  style={{
                    fontFamily: mono,
                    fontSize: 21,
                    color: palette.navy,
                    background: palette.paperDeep,
                    borderRadius: 5,
                    padding: "1px 6px",
                  }}
                >
                  seeds.txt
                </code>{" "}
                in a pull request.
              </>
            }
            activeAt={453}
          />
          <StepRow
            n="04"
            title="Get listed"
            desc={
              <>
                The next audit runs. <strong style={{ color: palette.green }}>Pass → listed</strong> in{" "}
                <span style={{ fontFamily: mono, fontSize: 21, color: palette.navy }}>index.json</span>.
              </>
            }
            activeAt={622}
            final
            last
          />
        </div>
      </FadeUp>

      <SceneFooter n={6} />
    </AbsoluteFill>
  );
};
