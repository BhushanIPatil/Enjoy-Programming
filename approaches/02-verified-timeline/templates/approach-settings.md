# Approach 2 settings

Use with the root [shared configuration](../../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions) and [production brief](production-brief.md). The root form owns common identity/visual/resource settings; the fields below own this approach's process.

```text
Production approach: Approach 2
Requested stage: [Script preparation / Timeline preparation / Video production]
Targets: [Scene/part IDs or all scenes in the supplied brief]
Audio delivery: [Separate scene clips / Continuous track with verified source ranges]
Audio transcription and speech analysis: Disabled
Dialogue authority: Supplied exact narration
Timing authority: User-verified scene durations and scene-relative beat intervals
Verified timing notes/production brief: [Path/reference]
Duration tolerance: 0.050 seconds per comparison unless overridden
Validation: Lightweight checks only
Requested output: [Sources only / Produce and export supplied verified composition]
Output path if exporting: [Video directory]/output/[name-version].mp4
Additional timing confirmation/review cycle: None
Task-specific overrides: [Explicit values or None]
```
