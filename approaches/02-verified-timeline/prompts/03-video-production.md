# Stage 3 — produce from the verified brief

Use the [instructions](../instructions.md) and [production brief](../templates/production-brief.md). For a separate Codex chat provide the project location and real input paths; for ChatGPT without filesystem/render tools attach the rules and brief for a handoff. Do not claim production or export happened where those tools are unavailable.

## Standalone prompt

```text
Follow second approach — Enjoy Programming Studio, video production.
Project location: [Path, if outside the current workspace]
Exact video directory / format: [Path; short-video or long-form-video]
Verified production brief: [Path or attached brief]
Supplied original audio and permitted assets: [Paths/references]
Target scenes/parts: [IDs or all scenes in this brief]
Requested output: [Sources only / Produce and export this verified composition]
Export path when requested: [Video directory]/output/[name-version].mp4
Task-specific settings/creative overrides: [Values or none]

Read root AGENTS.md, approaches/02-verified-timeline/AGENTS.md and instructions.md,
this approach's WORKFLOW.md, VIDEO_GENERATION_PROMPT_GUIDE.md and
VIDEO_PRODUCTION_STANDARDS.md, shared visual standards/configuration and selected
video/part instructions.
If these are unavailable, use attached copies; report missing essential project
access rather than claiming files were produced. Generate deterministic Remotion,
React/TypeScript/CSS/SVG visuals through the existing root registry and permitted
components. Apply the shared cinematic technology design standards and consult
styles/shared/visuals/VISUAL_REGISTRY.md using the reuse-first workflow.
Preserve established architecture and unrelated/completed work.

Treat supplied dialogue as authoritative text and user-verified timestamps/durations
as authoritative timing. A scene contains one or more animation beats; row times
are scene-relative, source ranges are track-relative and video starts are cumulative
scene durations. Preserve exact supplied values and store derived visual frames
separately, using cumulative rounding and less than one final frame of padding.
Play the supplied audio once through the appropriate route, preserving samples,
voice, speed, pitch and content. Do not rewrite narration, reorder scenes, transcribe,
run speech recognition, infer word timings, audit spoken dialogue/sync or realign
animations by speech analysis. Never call audio:transcribe or legacy video pipelines.

Only check required assets, duration/stream metadata, ordered/nonoverlapping bounded
intervals and explicit pauses/ranges, and audio/timeline duration agreement within
documented default 0.050-second tolerance. Report exact mismatches or missing
essential timings and ask only for the needed correction. Do not silently trim,
stretch, retime or substitute estimates; tolerance never authorizes sample loss.
Inspect a small representative frame set for obvious rendering/clipping/readability
problems. Fix observed defects and recheck affected frames only. Do not impose
standard per-scene exhaustive QA, manual sync audits or repeated full-video reviews.

Use existing video settings or shared defaults: 1080x1920 Shorts / 1920x1080 long-form,
30 FPS, MP4/H.264, glyph-capable available fonts, purposeful transitions fitting the
verified timing, captions off unless requested. Honor explicit overrides and resource
permissions. Do not acquire external assets, add dependencies or generate audio.

If I request production and export above, this authorizes the scoped render from
this brief without another timing confirmation or added review/approval cycle.
If sources only, do not export. After an authorized export, confirm openability,
dimensions/FPS/duration and supplied narration inclusion through media metadata
and source routing, without speech/waveform synchronization analysis. Preserve old
outputs using the stated versioned path. Report changed files, output, lightweight
checks and any blockers/unperformed checks concisely.
```

## Short appending prompt

```text
Follow second approach, stage 3. Use the supplied audio and verified production
brief directly. Preserve dialogue, scene order, timings and audio. No transcription,
speech analysis/alignment, inferred word timing, timing reconfirmation or extra review
cycle. Apply Approach 2 lightweight checks only; report specific mismatches/missing
essentials without trimming/stretching/retiming. Export only if this task requests it.
```

## Invocation example

`Follow second approach. Produce and export the verified composition in videos/<topic>/short-video/production-brief.md using its supplied audio. Save output/<topic>-v1.mp4 in that video directory.`
