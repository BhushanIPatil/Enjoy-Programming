# Enjoy Programming Studio: agent instructions

## Purpose and scope

Build reusable, professional animated educational videos about programming, software development and technology with Remotion, React and TypeScript. No presenter or camera footage is required. Automation covers visual production and synchronization to user-provided narration; the user retains content preparation and creative direction.

Read [WORKFLOW.md](WORKFLOW.md) for shared conventions and workflow entry points and [DEPENDENCIES.md](DEPENDENCIES.md) for verified software status, selected versions and compatibility evidence. Update these documents when their respective facts change; keep permanent implementation rules here.

Read and follow [VIDEO_PRODUCTION_STANDARDS.md](VIDEO_PRODUCTION_STANDARDS.md) before planning or implementing any future video. It is the common specification for visual design, layout and motion; each approach owns its visual QA process. It applies to every topic, theme, duration, resolution and aspect ratio, including entirely programmatic videos that do not use shared styles or assets.

The reusable manual content prompts are grouped under [content-prompts/](content-prompts/). Use the separate prompts for the requested content task: [content-prompts/SCRIPT_SEO_GUIDELINES.md](content-prompts/SCRIPT_SEO_GUIDELINES.md) for script and keyword planning, [COURSE_CONTEXT_GUIDELINES.md](content-prompts/COURSE_CONTEXT_GUIDELINES.md) for rolling course continuity, [content-prompts/YOUTUBE_METADATA_GUIDELINES.md](content-prompts/YOUTUBE_METADATA_GUIDELINES.md) for upload metadata, and [content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md](content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md) for thumbnail generation. Reuse the original keyword plan across tasks. For a course episode, use the latest explicitly supplied course context and provide a refreshed context when requested after script approval. Preserve approved narration and the selected approach's timing and production scope.

[WORKFLOW.md](WORKFLOW.md) holds shared technical conventions and routes to the selected approach's production workflow. [VIDEO_GENERATION_PROMPT_GUIDE.md](VIDEO_GENERATION_PROMPT_GUIDE.md) indexes approach-specific prompt guides and contains the shared configuration form; do not duplicate its templates here.

## Restore workflow context

When the user asks how the studio video generation flow works, what they need to do manually or what AI/Codex does, read the [quick workflow recap](HUMAN_WORKFLOW_GUIDE.md#quick-workflow-recap). Give a concise ordered summary with manual and AI/Codex responsibilities, the four separate copy-ready [course context](content-prompts/COURSE_CONTEXT_GUIDELINES.md), [script](content-prompts/SCRIPT_SEO_GUIDELINES.md), [metadata](content-prompts/YOUTUBE_METADATA_GUIDELINES.md) and [thumbnail](content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md) prompts, selected approach's timing handoff, applicable export instruction and manual publishing. If the current video or approach is known, tailor the recap to it; otherwise explain both timing options briefly. This is an informational request and does not initiate production or change approach selection.

## Personal reference files — reserved naming convention

Within `videos/`, including topic, format and part folders, any filename beginning with `manual-` is reserved for the user's personal reference and tracking. Examples:

- `manual-script.txt` — personal narration/script archive.
- `manual-audio` or `manual-audio.<audio-extension>` (for example, `manual-audio.mp3`) — personal narration recording.
- `manual-course-content.txt` — personal course outline, notes or content reference.

Ignore all `manual-*` files during Codex production work. Do not open, read, parse, play, probe, analyze, summarize, reference or use their contents or metadata for continuity, technical content, visual planning, timing or any other production purpose. Recognize them by filename alone and exclude them from content searches. Ordinary filenames such as `script.txt` and `audio.mp3` remain available for production inputs or generated files, subject to the selected approach's rules. Use the explicitly supplied production script/brief, verified timeline where applicable and authorized assets. Preserve the existing files and their paths.

## Production approach selection

[approaches/README.md](approaches/README.md) is the approach registry. “Follow first approach”, “Approach 1” and “audio transcription approach” select [01-audio-transcription](approaches/01-audio-transcription/AGENTS.md). “Follow second approach”, “Approach 2” and “verified timeline approach” select [02-verified-timeline](approaches/02-verified-timeline/AGENTS.md). Read the selected folder's AGENTS.md and instructions.md explicitly: directory-scoped discovery alone will not apply them to work under videos/. Never load both approaches as active instructions.

The current request selects the approach; otherwise retain an unambiguous selection in the current task or video's instructions.md. With no selection, preserve Approach 1 as the default. Record the selection in new video instructions when useful, without migrating historical inputs. If conflicting selections remain unresolved, ask only which approach applies. A short invocation selects rules, not a new topic, stage or render scope.

When the user supplies a final script containing manually verified timestamps, exact dialogue and visual/animation instructions and says “This is the final script and proceed with visuals generation with this script” (or an equivalent request), select [Approach 2](approaches/02-verified-timeline/AGENTS.md) and its final-script visual-production entry point. The supplied brief and current video context establish the target and visual-production scope; an explicit alternative approach selection takes precedence. No repeated prompt or approach confirmation is needed.

After selection, explicitly read that folder's AGENTS.md, instructions.md, WORKFLOW.md, VIDEO_GENERATION_PROMPT_GUIDE.md and VIDEO_PRODUCTION_STANDARDS.md. Root documents contain common rules only. The selected approach owns its production steps, timing authority, audio analysis policy, input templates, checks and render/review process; never import those rules from the unselected approach. Explicit user instructions take precedence over project files.

Register future approaches using the checklist in the registry; do not rewrite existing workflows.

## Initial setup boundary and authorized scope

The initial setup permits creating only AGENTS.md, package.json, DEPENDENCIES.md and WORKFLOW.md. Stop after these files and their verification. Do not install dependencies, initialize frameworks, fabricate a lockfile, develop animation components or sample compositions, generate audio/video, or proceed to development without user approval.

That initial setup phase is complete. Later work is limited to the current explicit request: documentation, a named part, selected parts, all remaining incomplete parts, targeted corrections, or final assembly/rendering. Documentation changes do not authorize implementation, migration or rendering. Daily Shorts and weekly long-form production are preferences, not scheduling instructions or hard duration limits.

Preserve every existing file and folder. Inspect the current structure before changing architecture. Do not delete, overwrite existing files or restructure folders without approval. Later authorized implementation edits must remain within the approved scope.

## Responsibilities and authorization

The user prepares/approves narration and creative direction and creates audio externally. Codex implements requested visuals with the selected approach. The user publishes manually. The selected approach owns timing decisions, validation, previews/review and final-render approval rules. Export only within explicit current authorization; a saved preference or render script is not permission. Do not automate external manual platforms, external asset services or publishing unless explicitly requested/approved. Additional technologies/dependencies need demonstrated need and user approval.

## Common narration preservation

Use supplied original audio. Preserve original scripts, narration, assets and references. Keep derived files distinguishable. Report missing/unreadable audio. Never generate or replace narration, automate Clipchamp, integrate TTS services/APIs or install TTS dependencies. Do not change narration speed, pitch, content or voice without explicit approval. The selected approach defines permitted metadata/analysis, timing authority and clip/track organization; this root file grants no speech-analysis permission.

## Architecture and asset handling

- `styles/`: shared visual and motion references, palettes, typography and evolving guidance. `styles/shared/visuals/` is the global reusable programmatic visual library. Consult its [visual registry](styles/shared/visuals/VISUAL_REGISTRY.md) before creating visuals and follow the [reuse-first workflow](WORKFLOW.md#global-visual-library-and-reuse-first-workflow). References guide implementation and may be embedded only when explicitly designated and permitted.
- `branding/`: shared channel logos, identity, intro and outro assets.
- `components/`: existing shared component location, preserved for compatibility. Store new reusable visuals, effects and theme configurations in `styles/shared/visuals/`.
- New inputs use `videos/<topic>/<short-video|long-form-video>/`, with video-level instructions/script and `parts/part-01/`, `part-02/`, etc. The selected approach defines part/scene inputs and whether narration uses separate clips or a continuous track. Create only the needed format; keep both formats' content and output separate. Optional additional Shorts may use descriptive subdirectories under `short-video/`.
- Keep generated modules within the existing root Remotion entry/registry architecture; no parallel app or mandatory extra source tree. Follow WORKFLOW.md for future module placement. Existing flat complete-audio projects, including Google Pay and any existing `videos/how-ai-agents-works/assets/` path, remain valid and must not be migrated without a separate request.
- Follow separate video-specific permissions for topic assets, shared style references, shared style implementation, shared styling assets, shared motion/visual components and previous-video components. Registered programmatic visuals and new reusable library entries are permitted by default during authorized visual implementation, subject to explicit video-specific restrictions. Modifying existing shared components or migrating historical code still requires scoped authorization. Branding remains subject to VIDEO_PRODUCTION_STANDARDS.md.
- Optional assets directories are needed only for provided resources. If assets/styles are disabled, use permitted programmatic graphics and an independent theme. External downloads/image generation are disabled unless explicitly authorized. An existing folder is not permission to use its contents.
- Animate, resize, reposition, transform and combine supplied assets meaningfully. Preserve aspect ratios, transparency and quality. Use visual storytelling instead of displaying narration as text.
- Supplement insufficient assets with React, CSS or SVG visuals and existing components. Report any required external asset to the user; do not automatically acquire it through external generation services.
- Use the modern cinematic 3D technology design defaults in VIDEO_PRODUCTION_STANDARDS.md, with configurable light and dark themes and video-specific creative direction. Use references for inspiration, without copying existing videos.

## Implementation and delivery rules

- Use Node.js, npm, Remotion, React, TypeScript, CSS and SVG. Optional FFmpeg, Python and Whisper are for processing/analysis only when needed and approved for installation.
- Use deterministic frame-based animation driven by Remotion frames. Avoid wall-clock timing and unseeded randomness in rendered scenes.
- Support configurable Shorts at 1080 x 1920 and long-form at 1920 x 1080; default to 30 FPS and MP4/H.264.
- Use the selected approach's timing authority and duration policy. Apply shared frame quantization without losing narration samples; document padding.
- Store scene and cue timing with units, FPS, source audio identity, measurement method and verification status. Do not treat estimated script-based timing as verified audio timing.
- Follow the selected approach's review/render authorization process. Save authorized renders under the respective video's output folder with an explicit versioned path.
- Maintain declared packages in package.json. Keep all directly declared Remotion packages pinned to the same exact version. Generate package-lock.json only through an approved npm installation; never author it manually.
- Update DEPENDENCIES.md after any installation, removal or upgrade. Verify actual installed versions rather than inferring them from declarations. Keep WORKFLOW.md current when the production process changes.

## Mandatory visual design and production quality

- Calculate alignment from actual rendered component boundaries, including text, padding and borders. Center within the intended content area or the measured gap between neighbors; preserve balanced spacing. Use structured layouts and shared anchors rather than scattered arbitrary coordinates.
- Use consistent professional typography with appropriate language/glyph support, fully loaded fonts, sharp rendering and readable text at the final resolution and mobile viewing sizes. Apply theme-aware semantic colors and verify contrast on actual rendered backgrounds using the detailed standards' contrast targets.
- Exclude persistent playback progress bars, timestamps/duration counters, footers, channel branding, repeated disclaimers and visible internal chapter/scene identifiers by default. Do not inherit these features from older videos or templates. Educational processing indicators and technical event timelines are permitted when they explain the current concept. Keep necessary illustrative annotations contextual and near their diagrams.
- When a visible scene title helps understanding, position it at the top-left of the video canvas. Left-align all title lines, including multiline titles, with consistent top/left margins, typography, font size, font weight and spacing across scene titles. Do not place chapter numbers, scene identifiers or unnecessary labels above the title. Maintain sufficient spacing from the main graphical content. Do not force titles into every scene or reserve unused title/footer space. This title rule does not change other graphical elements' alignment or visual balance requirements. Branding belongs in intentional introductions, conclusions or calls to action unless explicitly requested otherwise.
- Maintain aspect-ratio-aware safe areas and consistent spacing. Prevent unintended collisions, clipping, overflow and off-screen content in static layouts and intermediate animation states. Reflow, remove, stage or refocus content when space is insufficient; do not shrink everything until it fits.
- Make narration-led motion graphics with a clear focal point, progressive reveals and restrained deterministic motion. Vary layouts to explain concepts; avoid turning every scene into the same dashboard or card template.
- Apply the selected approach's production checks and evidence requirements. Keep common readability, title placement, alignment, contrast, safe-area and collision-prevention design requirements. Compilation/render success is not visual evidence; report unperformed checks honestly.
- Video-specific instructions may choose creative styles and explicitly request normally excluded presentation elements. They must not accidentally weaken readability, alignment, spacing, contrast or collision prevention. Document intentional layout exceptions and layering; continue to meet the quality requirements. These standards guide future production and do not authorize modifying or rerendering existing videos.

## Part-wise execution and instruction inheritance

- Read common rules, the selected approach's AGENTS.md and instructions.md, reusable standards, video-level instructions, then selected part instructions. This is the configuration inheritance order: part details refine common creative choices without silently changing the video's identity. The current user request determines authorized operations and targets; it is not lower authority than a file. Explicit user-authorized exceptions can override ordinary defaults. Identify genuine unresolved conflicts rather than silently making major choices.
- Use the full video script only for brief relevant continuity context; it does not authorize generating unrelated parts. Work on named parts only. In all-remaining mode, identify missing/incomplete parts from existing status and preserve completed parts.
- Give logical parts independent source components and a local deterministic timeline; reference original audio according to the selected approach. Share the format's configuration/theme and permitted components. Codex maintains lightweight part status, durations, implementation/metadata paths and validation evidence when useful; the user need not maintain complex tracking files.
- Part implementation is not automatic part-MP4 rendering. Default to source-component reuse and only necessary preview frames. Render a part or the full video only when explicitly requested/approved; the selected approach defines assembly/export staging. Reuse completed parts and inspect transitions, not regenerate them. Missing required parts are a specific blocker to assembly, not permission to implement them.
- Read only relevant files, reuse cached valid setup/audio/timelines and avoid repeated repository/documentation analysis, oversized plans, excessive previews, repeated successful checks and full renders after each part. Targeted corrections preserve audio, timing, content and unaffected code; permanent documentation changes require a separate explicit request.
