# Approach 2: production standards and lightweight QA

Apply root [shared visual design standards](../../VIDEO_PRODUCTION_STANDARDS.md) for the cinematic technology visual identity, alignment, typography/glyph support, contrast, titles, safe areas, collision prevention and deterministic motion. Keep a consistent video-specific style. Those design goals do not add an exhaustive validation cycle.

Follow only [Approach 2 workflow's lightweight checks](WORKFLOW.md#lightweight-checks): required assets, duration metadata, interval/range arithmetic and tolerance, a small representative frame set, and exported-media checks when export is requested. No transcription, speech/word alignment, spoken-dialogue validation, manual sync audit, every-scene beginning/middle/end checklist or repeated full-video reviews.

Inspect representative frames for obvious rendering failures, clipping, collisions, glyph/readability/contrast issues and title placement. Fix observed defects and recheck affected frames only. Record checked frames, relevant metadata/results and actual limitations briefly; reuse valid evidence. No extra timing confirmation or review/revision gate. A current explicit production/export request authorizes that scoped render; sources-only tasks do not.
