# Production approaches

New here? Start with [your plain-language workflow guide](../HUMAN_WORKFLOW_GUIDE.md), then read the [Approach 1 guide](01-audio-transcription/HUMAN_WORKFLOW_GUIDE.md) or [Approach 2 guide](02-verified-timeline/HUMAN_WORKFLOW_GUIDE.md).

Select one approach, then read its AGENTS.md and instructions.md even when the target files live under `videos/`. Only the selected approach applies. Root [AGENTS.md](../AGENTS.md) defines routing and conflict handling.

| ID | Approach | Selection phrases | Entry point |
| --- | --- | --- | --- |
| 1 (default) | Audio first; optional transcription | “Follow first approach”, “Approach 1”, “audio transcription approach” | [Instructions](01-audio-transcription/instructions.md) |
| 2 | User-verified timeline | “Follow second approach”, “Approach 2”, “verified timeline approach”, or a final-script visual-production request with verified dialogue, timing and visual instructions | [Instructions](02-verified-timeline/instructions.md) |

Example: `Follow second approach. Produce sources for videos/<topic>/short-video/ from its production-brief.md.` Selecting an approach alone retains the current task context; supply a target/stage if none is established. An explicit current selection overrides a saved selection; otherwise retain the video's/current task's selection, defaulting to Approach 1.

Common rules remain in [WORKFLOW.md](../WORKFLOW.md), [visual standards](../VIDEO_PRODUCTION_STANDARDS.md), [shared configuration](../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions) and [DEPENDENCIES.md](../DEPENDENCIES.md). No project-local skills were found during setup; use applicable existing host skills when needed rather than creating duplicate workflow skills. These folders contain documentation and copy-ready prompts, not new executable pipeline commands.

Approach 1's preparation checklist and production prompts were organized here from the root guide; original guide headings remain as forwarding links. Existing assets, audio, implementation, tooling and historical video instructions stay in place.

## Document ownership

| Document | Root responsibility | Each approach's responsibility |
| --- | --- | --- |
| AGENTS.md | Routing, scope, preservation, architecture and common permissions | Approach-specific agent behavior and timing/audio restrictions |
| WORKFLOW.md | Common technical conventions and frame quantization | Production stages, input layout, timing, assembly and export process |
| VIDEO_GENERATION_PROMPT_GUIDE.md | Shared video configuration and prompt-guide index | Stage prompts, appenders, examples and process settings |
| VIDEO_PRODUCTION_STANDARDS.md | Shared layout, typography, contrast, titles, safe areas and motion design | Validation/checklist, evidence and review requirements |

Each approach now has all four named files plus instructions.md, prompts/ and templates/. Read only the selected approach's process documents. The root documents keep common requirements in one place; no approach-specific production process lives there.

- Approach 1: [workflow](01-audio-transcription/WORKFLOW.md), [prompt guide](01-audio-transcription/VIDEO_GENERATION_PROMPT_GUIDE.md), [production standards](01-audio-transcription/VIDEO_PRODUCTION_STANDARDS.md).
- Approach 2: [workflow](02-verified-timeline/WORKFLOW.md), [prompt guide](02-verified-timeline/VIDEO_GENERATION_PROMPT_GUIDE.md), [production standards](02-verified-timeline/VIDEO_PRODUCTION_STANDARDS.md).

## Register a future Approach 3

1. Add `03-<descriptive-name>/AGENTS.md`, `instructions.md`, `WORKFLOW.md`, `VIDEO_GENERATION_PROMPT_GUIDE.md`, `VIDEO_PRODUCTION_STANDARDS.md`, `prompts/` and `templates/` without moving video inputs. State scope, authoritative inputs, timing policy, checks and render authorization.
2. Add an ID, aliases and entry point to this table and root AGENTS.md routing. Define any exceptions to common process rules explicitly; do not activate the new approach globally or change the default implicitly.
3. Add a discoverable link in WORKFLOW.md and the root prompt guide. Reference shared configuration/design/dependencies instead of copying them. Supply standalone prompts, appenders, invocation examples and templates for its stages.
4. Check internal links, routing and isolation against existing approaches. Preserve previous workflows and historical projects. Add dependencies or executable tooling only under a separately authorized need.
