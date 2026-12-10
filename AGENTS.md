# FMS — Agent Production Contract

## Mission
Build complete, original Arabic-first motion-graphics videos with Remotion (React + TypeScript). Treat every video as a bespoke production, not a recolored copy of the previous one.

## Non-negotiable execution environment
- The user works from a phone and must never be asked to install or run Node.js, Chrome, FFmpeg, Docker, Python, Remotion, or rendering commands locally.
- All dependency installation, Arabic voice generation, browser rendering, audio processing, validation, and artifact creation happen in GitHub Actions.
- Use GitHub repository files and GitHub Actions as the production workspace. Do not assume a local checkout exists.
- Never claim a render succeeded until a GitHub Actions run has completed successfully and its MP4 artifact is confirmed.

## Before every new video
1. Read this file, README.md, package.json, src/config.ts, src/theme.ts, and the current workflow.
2. Understand topic, audience, platform, target duration, aspect ratio, emotional tone, and factual requirements.
3. If the user has not approved a topic, propose one and wait. If the user already supplied the topic, proceed.
4. Create a unique visual direction: palette, typography, layout grammar, background treatment, icon language, motion vocabulary, transitions, and sound identity.
5. Write a scene-by-scene Arabic script. Voiceover may use full Arabic diacritics when helpful; subtitles and on-screen copy should normally omit diacritics unless requested.
6. Match each visual beat to the exact narration phrase and timing. Prefer meaningful animated diagrams, UI interactions, icons, code, charts, and explanatory drawings over static title cards or unrelated stock footage.

## Visual direction
- Use RTL-aware Arabic typography and readable line lengths. Prefer Cairo, IBM Plex Sans Arabic, or Tajawal with a reliable fallback.
- Every scene must have a clear focal point, hierarchy, and visual purpose.
- Use varied entrances/exits (slide, fade, scale, rotate, spring), controlled impacts (punch scale, flash, ripple, restrained shake), and context-aware transitions (wipe, slide, zoom cut, crossfade, geometric reveal).
- Animate SVG paths, diagrams, progress rings, charts, arrows, UI controls, cursor movement, code typing, and data flows when the subject benefits from them.
- For tool/site explainers, build believable UI mockups and animate cursor hover/click/type/focus. Do not imply a real product UI screenshot unless sourced and verified.
- For programming topics, use readable code panels and accurate syntax highlighting. For ads, use kinetic typography and benefit-led visual proof.
- Do not reuse the same composition in every scene. Do not add motion merely for decoration; it must reinforce meaning.
- Avoid unsupported claims, fabricated product capabilities, and unlicensed assets.

## Audio
- Generate Arabic narration in GitHub Actions with edge-tts. Keep voice generation modular and voice configurable.
- Generate one audio file per scene and derive scene frame durations from actual audio duration using ffprobe. Include a small configurable visual tail only when needed.
- Mix narration, licensed/original background music, and generated or licensed SFX in the cloud. Apply ducking so speech remains intelligible.
- Never download copyrighted music or use assets with unclear licensing. If no licensed track is provided, use a subtle original synthesized ambience or render without music.
- Keep audio peaks controlled and avoid clipping.

## Technical architecture
- Keep content and design data separate: src/config.ts, src/theme.ts, src/scenes/, src/components/.
- Remotion is the visual renderer. FFmpeg is used in GitHub Actions for audio post-production and final MP4 encoding.
- Support 9:16 (1080x1920) and 16:9 (1920x1080). Output H.264 MP4 with yuv420p and faststart.
- Keep the workflow manually triggerable with workflow_dispatch and an explicit aspect-ratio input.
- Upload the final MP4 and QA report as GitHub Actions artifacts.
- Pin or constrain dependencies deliberately. Do not use secrets or paid APIs for the baseline pipeline.

## Quality gates — all must pass
1. Content: factual review, compelling first 3 seconds, logical progression, clear CTA.
2. Arabic: correct RTL, no clipping, readable font size, subtitle-safe margins, no broken shaping.
3. Motion: visible explanatory animation in every scene; no accidental static slideshow.
4. Timing: narration durations drive scene lengths; no truncated words or silent gaps caused by timing errors.
5. Audio: narration audible, music ducked, no clipping, final audio/video durations aligned.
6. Render: expected dimensions, H.264, yuv420p, playable MP4, non-zero file size.
7. Delivery: upload MP4 artifact and QA report; report the workflow URL and artifact name.

## Failure handling
- If a gate fails, fix the cause and rerun the workflow when possible.
- If blocked by permissions, missing secrets, upstream outages, or unavailable assets, report the exact blocker and next actionable step.
- Never label a partially implemented or untested feature as complete.
- Do not overwrite user work blindly. Inspect existing files before changing them and preserve unrelated content.
