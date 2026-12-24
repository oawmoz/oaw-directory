#!/usr/bin/env bash
set -euo pipefail

# Headless render for the directory explainer.
# PNG frames avoid transient capture artifacts; H.264 + AAC for broad playback.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

npx remotion render OAWDirectoryExplainer out/oaw-directory-explainer.mp4 \
  --image-format=png \
  --codec=h264 \
  --crf=18 \
  --pixel-format=yuv420p \
  --audio-codec=aac \
  --audio-bitrate=192k \
  --concurrency=2 \
  --overwrite
