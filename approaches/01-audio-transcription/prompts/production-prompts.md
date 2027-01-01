# Approach 1: existing production prompts

These are the preserved audio-first prompts. Select `Follow first approach` before using them. Root filenames inside copied prompts refer to the Enjoy Programming Studio project root. Read [instructions](../instructions.md) and use the [shared configuration](../../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions).

## 5. ChatGPT prompt: prepare content and part-wise files

Use this manually in ChatGPT; it prepares text and creative guidance. Include the [global script and SEO guidelines](../../../content-prompts/SCRIPT_SEO_GUIDELINES.md) when the chat cannot access the workspace.

```text
Follow first approach.
Prepare content for an Enjoy Programming educational video.

Topic: [Topic]
Format: [Short / long-form]
Target duration: [Estimate; defaults about 30–60 seconds / 5–8 minutes]
Target audience: [Audience]
AI instructor name and playlist/series context: [Values or existing settings]
Narration language: [Language]
On-screen text language: [Language]
Desired technical depth: [Depth]
Visual theme/style: [Theme/style]
Available external assets and permission to use them: [Details or None/No]
Shared style references/implementation/assets permissions: [Separate choices or all No]
Component reuse preferences: [Preferences]
Animation complexity: [Simple / moderate / complex]
Programmatic graphics only: [Yes / No]
Exact future video directory: videos/[topic-name]/[short-video|long-form-video]/
Additional video-specific configuration: [Paste filled configuration or describe choices]

Apply content-prompts/SCRIPT_SEO_GUIDELINES.md for keyword planning, instructor introduction,
subscription tagline, retention and channel sign-off. Keep the keyword plan
separate from copy-ready narration.
Create accurate, engaging narration with a strong hook, a focused explanation,
relatable examples and a conclusion/CTA. Divide it into logical sentence/paragraph
parts, normally about 5–15 seconds for Shorts or 10–30 seconds for long-form,
without forcing equal durations or fragmenting a continuous explanation. A chapter
may contain several parts. Keep a coherent educational narrative and visual identity.

Output:
1. Suggested YouTube title and engaging opening hook.
2. Complete video script.md with ordered, clearly identified parts.
3. Separate copy-ready parts/part-NN/script.md narration for every part, suitable
   for manually pasting into Clipchamp, without animation notes or timestamps.
4. Each part's objective, dialogue-wise visual representation/animation sequence,
   required icons, on-screen text and programmatic motion graphics.
5. External asset needs only when necessary and explicitly permitted, with an
   optional preparation checklist; suggest programmatic alternatives otherwise.
6. Permitted reusable component opportunities; each part's initial/final visual
   state, transitions and continuity with its neighbors.
7. Common and part-specific technical accuracy requirements and realistic
   estimated narration durations, explicitly labeled as estimates.
8. Complete video-level instructions.md and separate part-level instructions.md
   contents, with each file clearly labeled by its destination path.

Use React/SVG/CSS/Lucide-style programmatic visual guidance where permitted.
Preserve top-left scene titles, readable typography/contrast, safe areas and
collision-free composition. No persistent footer, playback timeline or internal
chapter labels by default. Do not duplicate entire reusable project rules.
Do not generate audio, automate Clipchamp, create implementation code, or produce
one massive undivided implementation prompt. Actual supplied audio will determine
durations and synchronization later; no estimated timing should be called verified.
```

## 6. Codex prompt: generate a specific video part

```text
Follow first approach.
Implement only this Enjoy Programming video part.

Topic directory: videos/[topic-name]/
Video format: [short-video / long-form-video]
Exact video directory: [Path]
Target part: part-[NN]
Validation level: [Minimal targeted / Standard / Detailed]
Render individual part MP4: [No / Yes, with output path]

Follow root AGENTS.md and its referenced workflow/production standards. Read this
video's instructions.md and the selected part's instructions.md and exact script.md.
Use only that part's supplied original narration. Use the full script or adjacent
state summaries only as brief relevant continuity context. Determine actual part
duration or reuse valid cached metadata; transcribe only if needed/permitted or
explicitly required. Reuse the installed transcription infrastructure and valid results.

Implement the selected part component and local deterministic cue timeline using
permitted existing components/resources and the established video theme. Maintain
the planned initial/final state and adjacent visual continuity. Apply professional
alignment, typography, contrast and proportional targeted visual validation.
Update lightweight generated part status if needed and give a concise summary.

Do not implement unrelated parts, regenerate completed parts, repeat full project
analysis, reinstall dependencies, generate TTS or change original audio. Do not
render the full video. A part MP4 is allowed only if Yes above; otherwise use only
necessary preview frames. Do not modify shared components without authorization.
```

## 7. Codex prompt: generate selected parts

```text
Follow first approach.
Implement only the following parts of this Enjoy Programming video.

Topic directory: videos/[topic-name]/
Video format: [short-video / long-form-video]
Exact video directory: [Path]
Target parts: [part-02, part-03, part-04]
Validation level: [Minimal targeted / Standard / Detailed]
Render individual parts: [No / Yes, name IDs and output paths]

Follow AGENTS.md and its referenced workflow/production standards plus the common
video instructions. Process only these IDs, using each part's own instructions,
exact script and original audio. Reuse valid metadata, transcription, local timelines
and permitted components. Maintain consistent styling and visual handoffs; inspect
only relevant continuity context. Perform transcription only when necessary and
permitted or explicitly required. Validate the new/changed parts proportionally.

Preserve completed and unrelated parts, update lightweight status and summarize
what changed. Avoid repeated setup, repository analysis, successful checks and
unnecessary full-video previews. Do not generate TTS, modify narration, reinstall
dependencies or render the complete video. Render a part only if explicitly listed
above. Report missing requested inputs rather than silently widening the task.
```

## 8. Codex prompt: implement all remaining incomplete parts

```text
Follow first approach.
Implement the remaining incomplete parts for this Enjoy Programming video.

Topic directory: videos/[topic-name]/
Video format: [short-video / long-form-video]
Exact video directory: [Path]
Expected ordered parts: [IDs, or use the existing full-script headings/parts status]
Validation level: [Minimal targeted / Standard / Detailed]
Render individual parts: No
Render complete video: No

Follow AGENTS.md and its referenced workflow/standards and the common video
instructions. Use existing lightweight status and expected order to identify only
missing/incomplete parts; preserve completed parts and their valid validation data.
Use each remaining part's own instructions, exact script and supplied original audio.
Reuse valid duration/transcription/cues and permitted components; transcribe only
when necessary/permitted or required. Maintain theme and continuity and perform
proportional part QA. Record completion and report any missing inputs or ambiguous
expected IDs. Do not reimplement completed parts, repeat global setup/analysis,
generate narration, install dependencies or assemble/render a complete final video.
Final assembly will be requested separately.
```

## 9. Codex prompt: targeted part corrections

```text
Follow first approach.
Make targeted corrections only to this existing Enjoy Programming part.

Topic directory: videos/[topic-name]/
Video format: [short-video / long-form-video]
Exact video directory: [Path]
Target part: [part-NN]
Issues to fix: [Specific corrections]
Reference timestamps: [Local-to-part timestamps; if master timestamps, identify that]
Reference screenshots: [Attached/referenced screenshots or None]
Render corrected part: [No / Yes, with a new/versioned output path]
Render complete video: No

Follow AGENTS.md and the applicable workflow/visual standards. Reuse the selected
part's existing implementation, audio metadata and cue timeline. Inspect only relevant
sources and make the smallest necessary source/component fixes. Preserve original
narration, timing, duration, technical content and working animation/storytelling.
Keep the video identity and permitted resource choices unchanged.

Use minimal targeted preview validation at the affected states/timestamps; repeat
only checks needed after an actual fix/failure. Do not transcribe audio again, download
models, install dependencies, redesign the part, regenerate unaffected parts or
repeat exhaustive project analysis. Do not render a full video. A corrected part
MP4 is allowed only if explicitly requested above; preserve existing outputs.
Do not update permanent reusable documentation unless separately requested.
Summarize modified files, corrections, checks, output if any and remaining issues.
```

## 10. Codex prompt: final assembly and rendering

Use this after the expected parts are implemented and reviewed. It explicitly requests one final render; it does not authorize filling in missing parts or redesigning them.

```text
Follow first approach.
Assemble and render the final Enjoy Programming video from completed parts.

Topic directory: videos/[topic-name]/
Video format: [short-video / long-form-video]
Exact video directory: [Path]
Expected ordered parts: [IDs or existing parts manifest]
Final composition approval/reference: [Approved part/preview revision or explicit authorization]
Final output path: [Exact video directory]/output/[video-name-or-version].mp4

Follow AGENTS.md and its referenced workflow/production standards and the common
video instructions. Identify completed parts in order and report specific missing
or incomplete parts; do not silently generate them. Reuse completed source components,
local animation cues, valid audio duration metadata, original audio and existing theme.
Do not reimplement parts or reanalyze/transcribe unchanged scripts/audio.

Assemble through the existing root Remotion architecture. Calculate final timing
from the actual ordered audio durations using the cumulative boundary policy in
WORKFLOW.md; preserve complete narration without unintended gaps, duplicated audio,
overlapping dialogue, clipping or cumulative rounding drift. Maintain visual handoffs.
If a separate derived narration assembly is needed for sample-accurate continuity,
preserve every original part file and ensure only one narration route is played.

Run compilation validation once, inspect only necessary transitions/integration
points and reuse valid QA evidence for unchanged approved parts. Do not repeat
exhaustive per-part visual reviews or render each part to MP4 first. After required
approval and integration checks, render the complete final video once, reusing valid
caches where supported. Preserve earlier MP4s and use the specified output path.
Verify resolution, FPS, complete audio, duration and necessary final encoded samples.
Report the output path, checks and any remaining limitations concisely.
Do not install dependencies, generate TTS, migrate legacy videos or widen scope.
```

