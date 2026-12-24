// Generates scene narration with Murf (Falcon 2.1, Seth, Conversational).
// Usage: MURF_API_KEY=... node scripts/generate-voiceover.mjs
// The key is read from the environment and is never written to disk.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "audio");
mkdirSync(out, { recursive: true });

const apiKey = process.env.MURF_API_KEY;
if (!apiKey) {
  console.error("Set MURF_API_KEY before running this script.");
  process.exit(1);
}

const endpoint = "https://global.api.murf.ai/v1/speech/stream";
const voice = {
  voiceId: "Seth",
  style: "Conversational",
  model: "falcon-2.1",
  locale: "en-US",
  format: "MP3",
  sampleRate: 44100,
  channelType: "MONO",
};

export const scenes = [
  {
    id: "scene-01",
    text: "Agents can call websites, book rooms, and compare offers. But how do they find the right site in the first place? The Open Agentic Web needs a map.",
  },
  {
    id: "scene-02",
    text: "The Open Agentic Web Directory is that map. It is a DMOZ-style, human-curated index of agent-ready websites. Every listing passed a live conformance audit before it earned a place.",
  },
  {
    id: "scene-03",
    text: "Here is the live site. Search by capability, or browse categories from hotels to devices. Every listing shows its conformance score, latency, CORS and safety checks, and the last time it was verified.",
  },
  {
    id: "scene-04",
    text: "Need a shortlist? Open the B Y O K concierge in the bottom corner. It uses your own A I key, stays in your browser, and reads the public index through read-only tools. Ask for a houseplant expert, and it points you to Plant Doctor.",
  },
  {
    id: "scene-05",
    text: "The audit runs automatically. Every six hours, the benchmark fetches each site's agent manifest and network file. It checks HTTPS, CORS, valid JSON, and the front-man tool. It also scans the instructions for prompt injection. Sites that pass get a hundred percent. Sites that fail are left out.",
  },
  {
    id: "scene-06",
    text: "The directory is built for agents, too. Index dot J S O N is one public registry. A manifest and a bridge file tell partner agents how to read it and send anonymous pings. To join, publish your manifest and network, add the bridge to your site, then open the enroll form on GitHub, or add your URL to seeds dot text in a pull request. The next audit does the rest.",
  },
  {
    id: "scene-07",
    text: "Browse verified sites. Let the concierge do the searching. And get your own agent-ready site found at oawmoz dot github dot io, slash oaw directory.",
  },
];

const durationOf = (file) =>
  Number(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      file,
    ])
      .toString()
      .trim(),
  );

// Optional args limit regeneration to specific scene ids, e.g. `scene-06`.
const only = process.argv.slice(2);
for (const scene of scenes) {
  if (only.length && !only.includes(scene.id)) continue;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ ...voice, text: scene.text }),
  });
  if (!response.ok) {
    throw new Error(`Murf ${scene.id} failed: ${response.status} ${await response.text()}`);
  }
  const raw = join(out, `${scene.id}.raw.mp3`);
  const final = join(out, `${scene.id}.mp3`);
  writeFileSync(raw, Buffer.from(await response.arrayBuffer()));
  // Trim leading/trailing silence and normalise loudness for the mix.
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-i",
    raw,
    "-af",
    "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,loudnorm=I=-16:TP=-1.5:LRA=11",
    "-ar",
    "44100",
    "-ac",
    "1",
    "-codec:a",
    "libmp3lame",
    "-b:a",
    "192k",
    final,
  ]);
  rmSync(raw);
  console.log(`${scene.id}  ${durationOf(final).toFixed(2)}s  (${scene.text.length} chars)`);
}
