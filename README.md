# FMS — Arabic Motion Graphics Studio

FMS is a cloud-rendered, Arabic-first programmatic video studio. Planning and source edits happen in GitHub; heavy work runs in GitHub Actions. No local rendering setup is required.

## Cloud pipeline
1. Edit the production data and scene components in `src/`.
2. Open **Actions → Render FMS Video → Run workflow**.
3. Select `9:16` or `16:9`, then start the run.
4. Download the MP4 from the completed run's **Artifacts** section.

The workflow installs Node/Python dependencies, generates per-scene Arabic narration with edge-tts, measures actual audio duration with ffprobe, renders Remotion in headless Chromium, post-processes audio/video with FFmpeg, validates the MP4, and uploads the deliverables.

## Project layout
- `AGENTS.md` — permanent production rules for coding agents.
- `src/config.ts` — title, narration, scene data, and CTA.
- `src/theme.ts` — per-video palette and typography.
- `src/components/` — reusable motion primitives and visual elements.
- `src/scenes/` — scene compositions.
- `scripts/generate_voice.py` — cloud Arabic TTS and duration manifest.
- `.github/workflows/render-video.yml` — cloud-only render pipeline.

## Current starter
The repository begins with a fully editable sample explainer. Replace its topic, narration, and scene visual data before production. Each video should receive its own visual direction.

## Requirements
- GitHub Actions enabled.
- No API key or local software is required for the starter workflow.
- edge-tts uses Microsoft's online speech service; availability and voice catalog may change.

## Output
The workflow artifact contains `FMS-video.mp4` and `qa-report.json`.
