export const FPS = 30;
export const OVERLAP = 12;
export const AUDIO_LEAD = 14;
export const AUDIO_TAIL = 26;

const defs = [
  { id: "hook", audio: "audio/scene-01.mp3", seconds: 7.945805 },
  { id: "map", audio: "audio/scene-02.mp3", seconds: 10.358639 },
  { id: "live-tour", audio: "audio/scene-03.mp3", seconds: 11.550612 },
  { id: "concierge", audio: "audio/scene-04.mp3", seconds: 12.333243 },
  { id: "audit", audio: "audio/scene-05.mp3", seconds: 16.715147 },
  { id: "agents", audio: "audio/scene-06.mp3", seconds: 19.104898 },
  { id: "outro", audio: "audio/scene-07.mp3", seconds: 9.901859 },
] as const;

let cursor = 0;

export const scenes = defs.map((def, index) => {
  const audioFrames = Math.ceil(def.seconds * FPS);
  const durationInFrames = AUDIO_LEAD + audioFrames + AUDIO_TAIL;
  const from = cursor - index * OVERLAP;
  cursor += durationInFrames;
  return {
    ...def,
    index,
    audioFrames,
    durationInFrames,
    from,
    audioFrom: from + AUDIO_LEAD,
  };
});

export const TOTAL_FRAMES = scenes[scenes.length - 1].from + scenes[scenes.length - 1].durationInFrames;
