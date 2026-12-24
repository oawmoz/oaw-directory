# Open Agentic Web Directory — explainer video

A 98-second Remotion explainer for the live directory at
<https://oawmoz.github.io/oaw-directory/>.

**Final file:** [`out/oaw-directory-explainer.mp4`](out/oaw-directory-explainer.mp4)
(1920×1080, 30 fps, H.264 + AAC).

## Scenes

| # | Scene | What it shows |
| --- | --- | --- |
| 01 | Hook | Agents can call the web, but they need a map. Site cards shuffle into `index.json`. |
| 02 | The map | Brand, DMOZ-style positioning, eight live categories, and the "agent-verified" stamp. |
| 03 | Live site tour | The deployed homepage, search for "hotel", and listing badges. Captured from the live site. |
| 04 | BYOK concierge | The real bottom-right concierge panel with a typed question, plus a sample grounded result for Plant Doctor. |
| 05 | The audit | Fetch manifest + network → five checks → 100/100 stamp; failed sites are skipped. |
| 06 | Agents and join | `index.json`, manifest, bridge, anonymous ping fields, and the four join steps: Publish, Link, Enroll (issue form or `seeds.txt` PR), Get listed. |
| 07 | Outro | Browse. Ask. Get listed. URL and live snapshot. |

## How it is built

- **Remotion 4** composition `OAWDirectoryExplainer` (`src/Root.tsx`).
- **Narration:** Murf API, voice `Seth`, style `Conversational`, model `Falcon 2.1`. The key is read
  from the `MURF_API_KEY` environment variable and is never stored in this repo. Regenerate one scene
  with `MURF_API_KEY=... node scripts/generate-voiceover.mjs scene-06`, then update that scene's
  seconds in `src/timing.ts`.
- **Timing:** `src/timing.ts` derives each scene length from the narration file, with a 14-frame
  lead-in, 26-frame tail, and 12-frame crossfades between scenes.
- **Live site shots:** `scripts/capture-site.mjs` captures the deployed site with Puppeteer:
  homepage, "hotel" search state, and the open concierge panel with a sample question typed.
- **Fonts:** local macOS fonts (`Iowan Old Style`, `Avenir Next`, `SFMono-Regular`) for deterministic
  renders.

## Commands

```bash
cd video
npm install

# 1. Optional: re-capture the live site screenshots (needs Chrome and network)
npm run capture

# 2. Optional: re-generate narration (needs a Murf API key in the shell only)
MURF_API_KEY=... npm run voiceover

# 3. Preview in Remotion Studio
npm run studio

# 4. Render the MP4
npm run render
```

## Notes

- The site screenshots are captures of the live site as of 24 December 2026, including the
  **Enroll your site** block and the form button. Re-run `npm run capture` after homepage or data
  changes, then render again.
- On-screen figures (`26` verified sites, `8` live categories) come from `index.json` and the live
  homepage at capture time. Update `src/scenes/MapScene.tsx` and `src/scenes/AgentsScene.tsx` when
  those numbers change materially.
- The concierge result card is labeled **Sample result · grounded in index.json**. It shows the real
  Plant Doctor listing, not a recorded model reply.
