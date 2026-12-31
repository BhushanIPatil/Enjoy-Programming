# Stage 2 — verified notes to production brief

Use the [production-brief template](../templates/production-brief.md) and [illustrative example](../templates/example-production-brief.md). For a separate chat without project access, paste/attach these and the [instructions](../instructions.md), supplied script, settings and notes. Audio need not be accessible just to format supplied verified notes; do not claim metadata checks that were not performed.

## Standalone prompt

```text
Follow second approach — Enjoy Programming Studio, timeline preparation only.
Video directory/format and configuration: [Path or attached/pasted settings]
Ordered approved scenes and exact dialogue: [Attach/paste]
Original audio filenames/references and mode per scene: [Scene clips / continuous track]
My verified scene durations, beat timestamps and intentional pauses: [Attach/paste notes]
Continuous-track scene source start/end positions, if applicable: [Values]
Animation instructions: [Attach/paste]
Intended production/export scope and output path if known: [Values or deferred]

Format my inputs into a complete production brief. Preserve exact dialogue, verified
scene durations, timestamps and scene order. Do not replace them with estimates,
invent essential missing timings or request a second timing confirmation. Mark missing
fields and ask only for the specific essential information or inconsistency blocking
completion. Do not ask me to resupply valid fields. Stage-1 estimates are not verified.

Each scene must identify Scene ID, audio filename/reference, scene duration, separate
clip or continuous-track mode, and source-track start/end for continuous audio.
Include the table: Time within scene | Spoken dialogue | Animation. Use scene-relative
timestamps and explicit pause/no-speech rows where I supplied them. One scene may
have multiple rows/beats; do not split rows into scenes. Distinguish source positions
from video positions. Calculate overall scene start/end times cumulatively from my
verified scene durations. Preserve subsecond precision; document units and provenance.

Check interval arithmetic/order/bounds, unexplained gaps and unintended overlaps;
do not inspect speech. Default metadata/range-duration tolerance is 0.050 seconds,
documented per comparison, without permission to trim/stretch or lose audio samples.
Do not transcribe, run ASR, infer word timings, audit dialogue or realign animations.
Metadata duration checks are optional here when audio is available, necessary before
production; report unavailable checks honestly. Preserve supplied audio. Do not
rewrite narration, implement/render video or add review/revision cycles in this stage.
Use the project's Approach 2 production-brief template and shared visual/settings
references if accessible; otherwise preserve this self-contained contract. Ask for
settings only when essential and uninferable. Return the brief and specific blockers.
```

## Short appending prompt

```text
Follow second approach, stage 2. Format my verified scene/beat timing notes into
the production brief. Preserve dialogue, timings and scene order; use local beat
tables plus continuous-source ranges and cumulative video starts. Mark missing
essentials and ask only about them. No transcription, timing invention, reconfirmation,
speech alignment, narration edits or added review cycles.
```

## Invocation example

`Follow second approach. Stage 2: turn the attached verified scene timing notes and animation guidance into production-brief.md for videos/<topic>/short-video/.`
