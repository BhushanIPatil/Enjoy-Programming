# Shared project conventions and workflow index

For a simple explanation of what you provide and what Codex does, read the [human workflow guide](HUMAN_WORKFLOW_GUIDE.md).

This root file contains only common conventions. Production phases, timing decisions, validation and approval rules belong to the selected approach.

| Approach | Workflow | Prompts | Production standards |
| --- | --- | --- | --- |
| 1 — default audio first | [Workflow](approaches/01-audio-transcription/WORKFLOW.md) | [Guide](approaches/01-audio-transcription/VIDEO_GENERATION_PROMPT_GUIDE.md) | [Standards](approaches/01-audio-transcription/VIDEO_PRODUCTION_STANDARDS.md) |
| 2 — verified timeline | [Workflow](approaches/02-verified-timeline/WORKFLOW.md) | [Guide](approaches/02-verified-timeline/VIDEO_GENERATION_PROMPT_GUIDE.md) | [Standards](approaches/02-verified-timeline/VIDEO_PRODUCTION_STANDARDS.md) |

Read root [AGENTS.md](AGENTS.md) for approach selection and scope, [shared design standards](VIDEO_PRODUCTION_STANDARDS.md), [common configuration](VIDEO_GENERATION_PROMPT_GUIDE.md) and [dependency inventory](DEPENDENCIES.md). Do not apply the unselected approach.

## Personal reference file naming

Follow the `manual-` filename prefix defined in [AGENTS.md](AGENTS.md#personal-reference-files--reserved-naming-convention). Codex excludes all `manual-*` files from production searches and inputs, including in topic, format and part folders. Ordinary filenames remain available for production and generated files. Explicitly designated production narration follows the selected approach's audio rules; production scripts and briefs use the approach's documented input names.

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


## Script and upload preparation

Use four separate copy-ready prompts in [content-prompts/](content-prompts/) for course continuity, content and publication preparation. For a course, use [COURSE_CONTEXT_GUIDELINES.md](content-prompts/COURSE_CONTEXT_GUIDELINES.md) with the syllabus and latest approved episode to create or update the rolling course context. Append that latest context to the next episode's script request; update it again after the script is approved. Copy [content-prompts/SCRIPT_SEO_GUIDELINES.md](content-prompts/SCRIPT_SEO_GUIDELINES.md) into an AI chat and replace `{topic}` and `{language}` to produce narration and its keyword plan. After script approval, use [content-prompts/YOUTUBE_METADATA_GUIDELINES.md](content-prompts/YOUTUBE_METADATA_GUIDELINES.md) with the approved script and original keyword plan to prepare upload metadata. Then use [content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md](content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md) separately with the same plan and selected title to prepare the thumbnail. The selected approach owns audio/timing verification and render authorization; the user publishes manually. See the [quick workflow recap](HUMAN_WORKFLOW_GUIDE.md#quick-workflow-recap) when resuming in a new chat.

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
- New video-specific components; modifications to existing shared components; any restrictions on storing new reusable visuals in the global library.
- Lucide React, custom SVG, React/CSS graphics and programmatic motion.
- Supplied music and sound effects.

Use the existing `styles/`, `branding/` and `components/` directories or explicitly identified existing paths. The global programmatic library lives within `styles/shared/visuals/`. Permission to reference an animation does not authorize embedding its footage or importing a previous video's theme. Only embed explicitly designated/permitted reusable materials. Existing shared component modifications and historical promotions require scoped authorization and consideration of affected consumers; creating new reusable library entries during authorized visual implementation follows the default below.

Absent authorization, external image downloads, image generation, paid asset platforms and extra dependency installation are disabled. Asset and reference usage requires affirmative permission; registered programmatic visual and theme imports are permitted by default, subject to explicit video-specific restrictions. If all usable visual methods are disabled or a required asset is missing, identify the concrete conflict instead of silently acquiring assets. If music/SFX are not supplied and generation/download is not authorized, use narration alone.

Read instructions in this inheritance order: root AGENTS, selected approach AGENTS/instructions, reusable standards/workflow, video-level instructions, selected part instructions, then the current execution request. This describes configuration layering, not a rule that places file content above a direct user instruction. The current request controls which parts and operations are authorized. Parts refine individual dialogue without accidentally changing the common identity. Follow explicit user-authorized exceptions to ordinary defaults; identify genuine unresolved conflicts rather than silently choosing a major change.


## Global visual library and reuse-first workflow

The [visual registry](styles/shared/visuals/VISUAL_REGISTRY.md) is the lightweight discovery index for the shared library. Its category structure and entry format are defined there. Existing registered programmatic visuals and theme configurations may be imported by default during authorized visual production, subject to explicit video/part permissions. Newly created reusable programmatic visuals belong in this library as part of the same authorized implementation. Explicit restrictions on shared imports or storage remain applicable.

1. Before creating a visual, identify the concept, required motion, theme, layout and configurable properties. Search the registry by category, description and keywords, rather than scanning every source file or earlier video.
2. Directly import a compatible registered component or configuration by its documented path/export and pass the required properties. Consult only the selected component's source or types if its documented API is insufficient. Combine registered components where useful.
3. Create a new reusable component only when the existing library cannot meet the requirement through configuration or composition. Save it in the appropriate library category with a descriptive name, typed configurable properties, theme-aware defaults, deterministic frame-based motion and no video-specific script, narration, timeline or composition registration. Keep scene orchestration, exact content and one-off storytelling layouts in the video module.
4. Add or update the registry entry in the same change as a reusable component's addition, modification, removal or API/path change. Preserve existing consumers and paths. Scoped authorization is required to modify/remove existing shared components or migrate historical implementations. Keep registry descriptions concise and accurate.
5. Validate the new or reused visual within the selected approach's existing checks. Inspect relevant lighting, readability, clipping and depth effects in representative frames. Reuse valid evidence and avoid adding a separate render or review cycle.

The library is part of the existing React/TypeScript/Remotion architecture. Import it directly from video modules. It does not introduce a separate entry point, framework, renderer or package.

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
