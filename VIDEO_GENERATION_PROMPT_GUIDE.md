# Shared configuration and prompt-guide index

This root guide owns common video identity, creative settings and resource permissions. Approach-specific inputs, timing/audio policy, validation, review and export prompts live in the selected approach.

- [Approach 1 prompt guide](approaches/01-audio-transcription/VIDEO_GENERATION_PROMPT_GUIDE.md) — existing audio-first preparation and production.
- [Approach 2 prompt guide](approaches/02-verified-timeline/VIDEO_GENERATION_PROMPT_GUIDE.md) — script, verified brief and direct production.

Use the shared form below together with the selected approach's settings; do not combine both approaches. Prompt text does not run automatically. Root [AGENTS.md](AGENTS.md) selects the approach; root [WORKFLOW.md](WORKFLOW.md) owns common technical conventions.

Use the prompts in [content-prompts/](content-prompts/) individually for their corresponding tasks:

- [Course context and episode continuity](content-prompts/COURSE_CONTEXT_GUIDELINES.md) — initialize from the course syllabus or refresh after an approved episode; append the latest context to the next script request.
- [Script and keyword plan](content-prompts/SCRIPT_SEO_GUIDELINES.md) — copy the entire file, replace `{topic}` and `{language}`, and append the course context for a course episode.
- [YouTube upload metadata](content-prompts/YOUTUBE_METADATA_GUIDELINES.md) — use the finalized script and original keyword plan.
- [YouTube thumbnail](content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md) — use the same keyword plan and selected video title.

For approach-specific production tasks in another chat without repository access, attach the relevant prompt and shared settings as needed.

## 3. Reusable Video-Specific Additional Instructions

Copy this block into the chosen video's instructions.md or append it to a generation request. The stored file defines common choices; the current execution prompt still determines which parts and operations are authorized. Availability does not imply permission. Leave optional fields as None/Not Applicable, not ambiguous blanks.

```text
Video-Specific Additional Instructions

VIDEO INFORMATION
Production approach: [Approach 1 / Approach 2; default Approach 1 unless already selected]
Video topic: [Topic]
Topic directory: videos/[topic-name]/
Video format: [short-video / long-form-video]
Exact video directory: videos/[topic-name]/[format]/[optional-short-variant/]
Video objective: [Objective]
Target audience: [Audience]
AI instructor name: [Name or existing video/course setting]
Playlist or series association: [Title/next episode if known]
Narration language: [Language]
On-screen text language: [Language]
Resolution: [Format default or width x height]
Aspect ratio: [Format default or ratio]
Frame rate: [30 or explicit FPS]
Number of parts / expected ordered IDs: [Count and part-01, part-02, ...]
Technical depth and accuracy requirements: [Requirements]

VISUAL THEME AND DESIGN
Theme: [Dark / Light / Custom]
Background color: [Color or choose an appropriate consistent default]
Primary color: [Color or appropriate default]
Secondary color: [Color or appropriate default]
Accent color: [Color or appropriate default]
Primary/secondary/muted text colors: [Colors or readable theme defaults]
Typography: [Available fonts or follow production standards]
Visual/graphic design style: [Modern cinematic 3D technology by default; explicit creative override]
Animation style and complexity: [Restrained, narration-led motion and lighting; CSS-based depth by default]
Transitions: [Existing video convention or purposeful transitions within the timing budget]
Captions: [Off unless requested; timing follows the selected approach]
Overall visual storytelling approach: [Approach]
Reference video/style and permitted use: [Path/link and inspiration only, or None]
Additional visual requirements: [Requirements or None]

VIDEO-SPECIFIC ASSETS
Video-specific assets provided: [Yes / No]
Use video-specific assets: [Yes / No]
Assets directory: [Actual path or Not Applicable]
Required assets: [List or None]
Allowed optional assets: [List or None]
Restricted assets: [List or None]
Asset usage instructions: [Instructions or None]

SHARED STYLING REFERENCES AND IMPLEMENTATION
Shared styling references available: [Yes / No]
Use shared styling references: [Yes / No]
Use existing shared styling implementation: [Yes by default for registered theme configurations / No if restricted]
Shared styles directory/reference path: [Existing path or Not Applicable]
Specific styles to reuse: [List or None]
Styling restrictions: [Restrictions or None]
Create independent video-specific theme: [Yes / No]

SHARED STYLING ASSETS (SEPARATE FROM REFERENCES/CODE)
Shared styling assets available: [Yes / No]
Use shared styling assets: [Yes / No]
Shared styling assets directory: [Existing styles/, branding/ or designated path, or Not Applicable]
Allowed shared assets: [List and permitted embedding, or None]
Restricted shared assets: [List or None]

COMPONENT AND MOTION GRAPHICS REUSE
Reuse existing motion graphics components: [Yes by default for registered visuals / No if restricted]
Reuse existing programmatic visual components: [Yes by default for registered visuals / No if restricted]
Reuse components from previous videos: [Yes / No]
Permitted component paths/names: [List or None]
Create new video-specific components when required: [Yes / No]
Allow changes to shared components: [No unless explicitly scoped]
Store newly created reusable visuals in the global library and update its registry: [Yes by default / explicit restriction]

PROGRAMMATIC VISUALS
Use Lucide React icons: [Yes / No]
Use custom SVG components: [Yes / No]
Use React and CSS-based graphics: [Yes / No]
Use programmatic motion graphics: [Yes / No]
Allow externally downloaded visual assets: No [change only with explicit authorization and scope]
Allow external image generation: No [change only with explicit authorization and scope]

AUDIO AND SYNCHRONIZATION
Audio generation: Manual using Microsoft Clipchamp
Use supplied original audio: Yes
Automatically generate text-to-speech/narration: No
Modify supplied narration, speed, pitch or voice: No
Background music provided: [Yes / No]
Use background music: [Yes / No]
Music path and instructions: [Path/details or Not Applicable]
Sound effects provided: [Yes / No]
Use sound effects: [Yes / No]
SFX paths and instructions: [Paths/details or Not Applicable]
If music/SFX are absent and their acquisition is not explicitly authorized, use narration alone.

TASK SCOPE AND OUTPUT
Requested operation and targets: [Explicit current task]
Reuse completed implementation: Yes
Regenerate completed work: No
Output path if export is requested: [Versioned path under this video's output/]
Additional requirements: [Requirements or None]

Follow AGENTS.md, WORKFLOW.md and VIDEO_PRODUCTION_STANDARDS.md.
Consult styles/shared/visuals/VISUAL_REGISTRY.md using the shared reuse-first workflow.
Preserve top-left scene titles and all established readability, contrast, spacing,
alignment, safe-area and collision-prevention requirements. The current request
controls execution scope; a saved rendering preference is not automatic permission
to render during a single-part task. Do not generate unrelated parts or migrate old videos.
```


## 4. Completed configuration example: programmatic educational Short

The audio-first example is maintained in [Approach 1](approaches/01-audio-transcription/templates/configuration-example.md). Approach 2 has [its own example brief](approaches/02-verified-timeline/templates/example-production-brief.md).

## 1. Prepare a video in six steps

Approach 1 content is now maintained in [preparation and checklist](approaches/01-audio-transcription/templates/preparation-checklist.md#1-prepare-a-video-in-six-steps). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 2. Pre-generation checklist

Approach 1 content is now maintained in [preparation and checklist](approaches/01-audio-transcription/templates/preparation-checklist.md#2-pre-generation-checklist). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 5. ChatGPT prompt: prepare content and part-wise files

Approach 1 content is now maintained in [audio-first prompts](approaches/01-audio-transcription/prompts/production-prompts.md#5-chatgpt-prompt-prepare-content-and-part-wise-files). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 6. Codex prompt: generate a specific video part

Approach 1 content is now maintained in [audio-first prompts](approaches/01-audio-transcription/prompts/production-prompts.md#6-codex-prompt-generate-a-specific-video-part). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 7. Codex prompt: generate selected parts

Approach 1 content is now maintained in [audio-first prompts](approaches/01-audio-transcription/prompts/production-prompts.md#7-codex-prompt-generate-selected-parts). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 8. Codex prompt: implement all remaining incomplete parts

Approach 1 content is now maintained in [audio-first prompts](approaches/01-audio-transcription/prompts/production-prompts.md#8-codex-prompt-implement-all-remaining-incomplete-parts). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 9. Codex prompt: targeted part corrections

Approach 1 content is now maintained in [audio-first prompts](approaches/01-audio-transcription/prompts/production-prompts.md#9-codex-prompt-targeted-part-corrections). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).


## 10. Codex prompt: final assembly and rendering

Approach 1 content is now maintained in [audio-first prompts](approaches/01-audio-transcription/prompts/production-prompts.md#10-codex-prompt-final-assembly-and-rendering). For Approach 2 use [its stage prompts and templates](approaches/02-verified-timeline/instructions.md).
