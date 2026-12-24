import { Composition } from "remotion";
import { OAWDirectoryExplainer } from "./OAWDirectoryExplainer";
import { FPS, TOTAL_FRAMES } from "./timing";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="OAWDirectoryExplainer"
      component={OAWDirectoryExplainer}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
