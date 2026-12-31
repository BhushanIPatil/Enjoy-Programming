# Shared project conventions and workflow index

For a simple explanation of what you provide and what Codex does, read the [human workflow guide](HUMAN_WORKFLOW_GUIDE.md).

This root file contains only common conventions. Production phases, timing decisions, validation and approval rules belong to the selected approach.

| Approach | Workflow | Prompts | Production standards |
| --- | --- | --- | --- |
| 1 — default audio first | [Workflow](approaches/01-audio-transcription/WORKFLOW.md) | [Guide](approaches/01-audio-transcription/VIDEO_GENERATION_PROMPT_GUIDE.md) | [Standards](approaches/01-audio-transcription/VIDEO_PRODUCTION_STANDARDS.md) |
| 2 — verified timeline | [Workflow](approaches/02-verified-timeline/WORKFLOW.md) | [Guide](approaches/02-verified-timeline/VIDEO_GENERATION_PROMPT_GUIDE.md) | [Standards](approaches/02-verified-timeline/VIDEO_PRODUCTION_STANDARDS.md) |

Read root [AGENTS.md](AGENTS.md) for approach selection and scope, [shared design standards](VIDEO_PRODUCTION_STANDARDS.md), [common configuration](VIDEO_GENERATION_PROMPT_GUIDE.md) and [dependency inventory](DEPENDENCIES.md). Do not apply the unselected approach.

## Production preferences

| Property | YouTube Short | Long-form video |
| --- | --- | --- |
| Frequency preference | One daily | One weekly |
| Format directory | short-video | long-form-video |
| Aspect ratio / resolution | 9:16 / 1080 x 1920 | 16:9 / 1920 x 1080 |
| Default frame rate / output | 30 FPS / MP4 H.264 | 30 FPS / MP4 H.264 |
| Target total duration | Approximately 30–60 seconds | Approximately 5–8 minutes |
| Typical part duration | Approximately 5–15 seconds | Approximately 10–30 seconds |
| Content | One focused, interesting concept | Detailed explanation and real-world examples |
| Primary objective | Reach, engagement, subscriber growth | Retention, educational value, watch hours |

These are planning preferences, not hardcoded limits or requests to schedule automated production. Explicit video settings can change duration, dimensions, FPS or aspect ratio. The selected approach defines authoritative timing; planning targets are provisional. A topic may have either format or both; neither requires the other.


## Common folder and module conventions

Use videos/<topic>/<short-video|long-form-video>/ with lowercase hyphenated topic names. Create only needed formats; keep each format's scripts, settings, audio, implementation and output separate. Additional Shorts may use descriptive subdirectories. Each video's instructions.md records its approach and permitted resources. Logical parts may use parts/part-NN/ and independent components/local timelines. The selected approach specifies whether audio belongs to a part, scene or continuous track and which input files are required. Do not require per-part audio in an approach using continuous audio.

Keep the existing src/index.ts entry, src/Root.tsx registry, per-video modules and .cache/public serving convention. Stage supplied audio byte-identically when necessary. Do not create a parallel app, new package manifest or mandatory extra source tree. Preserve historical flat projects, including Google Pay and existing how-ai-agents-works/assets paths, without migration. Existing module organization takes precedence.

## Resource permissions and configuration inheritance

Availability and permission are separate. Use the prompt guide's configuration fields to decide independently whether to use:
- Topic-specific assets, with required/optional/restricted items.
- Shared style references for inspiration.
- An existing shared style implementation through code imports.
- Shared styling assets embedded in output.
- Shared motion components, shared programmatic visual components and components from earlier videos.
- New video-specific components; modifications to shared components; promotion to the shared library.
- Lucide React, custom SVG, React/CSS graphics and programmatic motion.
- Supplied music and sound effects.

Use the existing `styles/`, `branding/` and `components/` directories or explicitly identified existing paths; do not invent a new shared asset location. Permission to reference an animation is not permission to embed its footage. Permission to reuse a connector is not permission to import a previous video's theme or change its source. Only embed explicitly designated/permitted reusable materials. Shared modifications/promotion require explicit authorization and consideration of affected consumers.

Absent authorization, external image downloads, image generation, paid asset platforms and extra dependency installation are disabled. Asset/style usage requires affirmative permission; otherwise choose permitted programmatic visuals and report the defaults used. If all usable visual methods are disabled or a required asset is missing, identify the concrete conflict instead of silently acquiring assets. If music/SFX are not supplied and generation/download is not authorized, use narration alone.

Read instructions in this inheritance order: root AGENTS, selected approach AGENTS/instructions, reusable standards/workflow, video-level instructions, selected part instructions, then the current execution request. This describes configuration layering, not a rule that places file content above a direct user instruction. The current request controls which parts and operations are authorized. Parts refine individual dialogue without accidentally changing the common identity. Follow explicit user-authorized exceptions to ordinary defaults; identify genuine unresolved conflicts rather than silently choosing a major change.


## Existing tooling: capabilities versus future implementation

Use installed versions and tooling recorded in DEPENDENCIES.md. New composition registration/assembly requires scoped implementation; this documentation adds no orchestration command. The video-prefixed npm commands currently target Google Pay and are not generic production tools. The selected approach decides which audio/checking tools are permitted.

For metadata-only duration inspection, reuse valid metadata or bundled FFprobe; never invoke a transcription tool just to obtain duration:

```powershell
& "./node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe" -v error -show_entries format=duration -show_entries stream=codec_type,duration,sample_rate -of json "<original-audio-path>"
```

Common commands studio, compositions, typecheck and generic render use the existing root entry. Their presence is not render permission. Use explicit versioned output paths under the selected video's output/ and preserve existing outputs. No dependencies or assets are acquired through this documentation update.

## Common frame quantization

The selected approach supplies authoritative durations d_i in seconds at FPS f. It also defines the source of truth and permitted duration checks. Compute exact cumulative boundaries T_i = sum(d_1 ... d_i), internal visual boundaries B_i = round(f * T_i), B_0 = 0, and final boundary B_N = ceil(f * T_N). Visual span i is B_i - B_(i-1). Store source seconds separately from derived frames and document final padding, normally less than one frame. Do not sum independently rounded scene lengths. Handle sub-frame scenes explicitly rather than losing them.

Keep original audio samples intact. Use one narration route and avoid unintended duplicate audio, gaps or overlap. If frame placement cannot preserve exact joins, a distinguishable derived concatenation may be used when allowed by the selected approach, with originals untouched. Do not silently alter narration to satisfy frame rounding.

## Backward compatibility and execution boundaries

Existing projects and outputs remain valid. Do not migrate, implement, transcribe, render, install or publish anything merely because documentation describes it. User requests authorize targets and operations; missing inputs do not authorize unrelated production. Reuse completed work and valid evidence.

## Future folder convention and input ownership

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#future-folder-convention-and-input-ownership). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).

## Responsibilities and nine production phases

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#responsibilities-and-nine-production-phases). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).

## Logical script and audio parts

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#logical-script-and-audio-parts). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).

## Audio metadata, optional transcription and local timing

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#audio-metadata-optional-transcription-and-local-timing). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).

## Part components, tracking and continuity

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#part-components-tracking-and-continuity). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).

## Final assembly, duration and narration continuity

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#final-assembly-duration-and-narration-continuity). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).

## Validation scope and efficient execution

The audio-first procedure is maintained in [Approach 1's workflow](approaches/01-audio-transcription/WORKFLOW.md#validation-scope-and-efficient-execution). For Approach 2 use [its workflow](approaches/02-verified-timeline/WORKFLOW.md).
