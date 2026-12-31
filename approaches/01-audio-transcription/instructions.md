# Approach 1: existing audio-first workflow

Invoke with **Follow first approach**. Aliases: **Approach 1**, **audio transcription approach**. This remains the default, including historical full-audio projects.

1. Prepare approved narration and visual guidance using the [preparation/checklist](templates/preparation-checklist.md) and [shared video configuration](../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions).
2. The user creates original audio manually outside Codex. Use separate part audio by default; keep existing continuous-track projects supported.
3. Measure only selected audio or reuse valid metadata. Use the existing [audio metadata and optional transcription process](WORKFLOW.md#audio-metadata-optional-transcription-and-local-timing). Transcription is optional unless needed for synchronization or explicitly required; Disabled forbids it. Label script-based cue estimates honestly. Reuse cached executable/model/results, never run transcription just to obtain duration.
4. Implement only authorized parts through the existing root registry, with local frame-based visuals and permitted resources. Follow the [part/assembly process](WORKFLOW.md#part-components-tracking-and-continuity), proportional QA and user preview/revision workflow. Render only when explicitly authorized after composition approval.

Read the local [workflow](WORKFLOW.md), [prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md) and [production standards](VIDEO_PRODUCTION_STANDARDS.md). Use the preserved [content, single-part, selected-parts, remaining-parts, correction and assembly prompts](prompts/production-prompts.md). Shared configuration, font/visual requirements, default dimensions, FPS, output conventions and resource permissions stay in root documents. No assets or historical projects were migrated; existing script limitations still apply.

## Reusable appending prompt

```text
Follow first approach. Read approaches/01-audio-transcription/AGENTS.md and
instructions.md plus root shared rules. Read this approach's WORKFLOW.md, VIDEO_GENERATION_PROMPT_GUIDE.md and
VIDEO_PRODUCTION_STANDARDS.md. Use supplied original audio, measure only
necessary duration or reuse valid metadata, and transcribe only when needed and
permitted or required. Label estimated cues honestly. Keep scoped part production,
proportional QA, preview/review and explicit final-render approval. Preserve originals,
completed work and cached results; do not install dependencies or generate narration.
```

Example: `Follow first approach. Implement part-01 in videos/<topic>/short-video/; no MP4 render.`
