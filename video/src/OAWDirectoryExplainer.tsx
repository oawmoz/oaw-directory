import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { clamp, ProgressBar } from "./components";
import { AgentsScene } from "./scenes/AgentsScene";
import { AuditScene } from "./scenes/AuditScene";
import { ConciergeScene } from "./scenes/ConciergeScene";
import { HookScene } from "./scenes/HookScene";
import { LiveTourScene } from "./scenes/LiveTourScene";
import { MapScene } from "./scenes/MapScene";
import { OutroScene } from "./scenes/OutroScene";
import { palette } from "./theme";
import { OVERLAP, scenes } from "./timing";

const sceneComponents = [
  HookScene,
  MapScene,
  LiveTourScene,
  ConciergeScene,
  AuditScene,
  AgentsScene,
  OutroScene,
];

const SceneFade: React.FC<{
  children: ReactNode;
  durationInFrames: number;
  fadeOut?: boolean;
}> = ({ children, durationInFrames, fadeOut = false }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, OVERLAP], [0, 1], clamp);
  const fadeOutValue = fadeOut
    ? interpolate(frame, [durationInFrames - 25, durationInFrames - 2], [1, 0], clamp)
    : 1;
  return <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOutValue) }}>{children}</AbsoluteFill>;
};

export const OAWDirectoryExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: palette.navyDeep }}>
      {scenes.map((scene, index) => {
        const Scene = sceneComponents[index];
        return (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames}>
            <SceneFade
              durationInFrames={scene.durationInFrames}
              fadeOut={index === scenes.length - 1}
            >
              <Scene />
            </SceneFade>
          </Sequence>
        );
      })}

      {scenes.map((scene) => (
        <Sequence
          key={`audio-${scene.id}`}
          from={scene.audioFrom}
          durationInFrames={scene.audioFrames}
        >
          <Audio src={staticFile(scene.audio)} volume={1} />
        </Sequence>
      ))}

      <ProgressBar />
    </AbsoluteFill>
  );
};
