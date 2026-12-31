# Production brief — Approach 2

Production approach: Approach 2 — user-verified timeline
Status: [Ready only when required timings are supplied as user-verified; otherwise incomplete]
Timing provenance: [User's supplied notes/message/file; no second confirmation required]
Exact video directory / format: [Path; short-video or long-form-video]
Requested stage/scope: [Selected scenes/parts or whole video; sources only or explicit production and export]
Shared configuration reference / task overrides: [Path/settings; use project defaults where inferable]
Resolution / FPS / codec: [Format default; 30 FPS; MP4/H.264 unless overridden]
Narration / on-screen languages: [Values]
Style / fonts / transitions / captions: [Existing video settings or shared defaults; captions off unless requested]
Permitted assets/components: [Actual paths and permissions; none unless authorized]
Output: [Exact versioned path under this video's output/ when export is requested]
Transcription: Disabled; no speech analysis, inferred word timings or manual speech-sync audit
Duration tolerance: 0.050 seconds absolute per comparison unless explicitly overridden
Timestamp notation: MM:SS.mmm (or HH:MM:SS.mmm); all beat intervals are scene-relative, half-open

## Scene order and computed video positions

| Scene ID | Verified duration | Computed video start | Computed video end |
| --- | --- | --- | --- |
| [scene-01] | [Duration] | 00:00 | [Cumulative end] |
| [scene-02] | [Duration] | [Previous cumulative end] | [Cumulative end] |

Compute positions from verified scene durations without rounding each scene independently. Never confuse these positions with source-track ranges. Store derived frames separately when implementing.

## Scene [ID]

Timing status/provenance: [User-verified, reference; or explicit missing/inconsistent fields]
Audio filename or reference: [Original path, resolved relative to this brief unless stated otherwise]
Audio mode: [Separate scene clip / Part of one continuous track]
Scene duration: [Verified value in seconds or timestamp]
Source-track start / end: [Required for continuous track; Not applicable for separate clip]
Source lead/tail, gaps or repeated ranges: [Explicit user intent or None; do not omit/duplicate narration by assumption]

| Time within scene | Spoken dialogue | Animation |
| --- | --- | --- |
| [00:00–00:03] | [Exact supplied dialogue] | [Supplied animation beat] |
| [00:03–00:04] | [No speech — intentional pause, only if user specified] | [Supplied hold/motion] |
| [00:04–scene end] | [Exact dialogue] | [Animation] |

Intentional overlapping animation intervals: [Explicit intervals and purpose, or None]
Initial/final visual state / transition: [Supplied guidance; within verified budget]

Repeat one block per scene, not per table row. Replace all placeholders before production. Remove sample pause rows that are not actually supplied; do not invent silence. Add only the needed scenes for the requested scope. One scene may contain multiple beats and one logical part may contain multiple scenes.

## Production and lightweight check record — Codex fills when needed

Preserve supplied text/audio/timing; do not rewrite, reorder, trim/stretch or realign narration. No additional timing confirmation or review cycle. Follow [Approach 2 workflow](../WORKFLOW.md) in the source project; when copying this template elsewhere, replace this link with the actual project-root path or attach those instructions.

Record source identity/duration metadata, ordered interval/range validation, any duration differences/tolerance, FPS and derived frame boundaries/padding, representative frames checked and export metadata/openability/audio-route checks if exported. Reuse valid metadata. Specific blockers: [None, or only essential missing/inconsistent fields]. Unperformed checks: [State honestly]. Do not treat a non-ready example or draft as verified.
