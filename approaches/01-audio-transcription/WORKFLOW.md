# Approach 1: audio-first production workflow

For a simple explanation of what you provide and what Codex does, read the [human workflow guide](HUMAN_WORKFLOW_GUIDE.md).

Applies only to Approach 1. Read local [AGENTS.md](AGENTS.md), [prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md), [production standards](VIDEO_PRODUCTION_STANDARDS.md) and root [shared technical conventions](../../WORKFLOW.md). The sections below preserve the existing audio-first process.

## Future folder convention and input ownership

Use lowercase hyphenated topic names, format directories named exactly `short-video` and `long-form-video`, and ordered identifiers such as `part-01`, `part-02`. Create only the requested format and needed input directories. The following is a convention, not a folder migration to execute:

```text
videos/
  <topic-name>/
    short-video/                   # Only if needed
      instructions.md              # User: common video configuration/guidance
      script.md                    # User: full narration, divided into parts
      assets/                      # Optional, only for permitted provided assets
      parts/
        part-01/
          instructions.md          # User: this part's visual/technical guidance
          script.md                # User: this part's exact narration only
          voiceover.m4a            # User: original audio; retain real extension
          Part.tsx                 # Codex, when implementation is authorized
          timeline.json            # Codex, local cues when needed
          analysis/                # Codex, duration/cache/validation metadata
          transcription.json       # Codex, only if transcription is needed
        part-02/
          instructions.md
          script.md
          voiceover.m4a
      Video.tsx                    # Codex, final assembly when requested
      theme.ts                     # Codex, shared format-specific theme
      parts.json                   # Codex, lightweight status/order when useful
      output/                      # Codex: previews/optional part MP4/final MP4
    long-form-video/                # Only if needed; same input convention
      instructions.md
      script.md
      parts/
        part-01/
          instructions.md
          script.md
          voiceover.m4a
      ...                          # Independent implementation/theme/output
```

Both formats keep their scripts, audio, instructions, metadata and output separate even under one topic. Additional Shorts may use a descriptive directory such as `short-video/why-payments-pend/`; that directory then owns its own video-level files and parts. Always identify the exact video directory in the task.

Generated module names above are examples using the existing per-video TypeScript/React module pattern. Keep the shared root `src/index.ts` entry and `src/Root.tsx` composition registry. Do not create a second application, framework, package manifest or mandatory extra `src/` tree just to match an illustration. Existing chosen module organization takes precedence; register a new composition only during an authorized implementation/assembly task.

### Files the user prepares

| Input | Location relative to the chosen video directory | Required content |
| --- | --- | --- |
| Common instructions | instructions.md | Topic/objective/audience; format/settings; theme, palette, typography, animation/storytelling; technical accuracy; independent resource permissions; synchronization/render preferences and explicit exceptions |
| Complete script | script.md | Full approved narration with clearly identified part headings; continuity reference, not authorization to generate every part |
| Part guidance | parts/part-NN/instructions.md | ID/objective/dialogue reference; dialogue-wise visuals, icons, on-screen text, motion, permitted reuse/assets, initial/final visual state, transitions, technical accuracy and part-specific validation |
| Exact part narration | parts/part-NN/script.md | Only that part's spoken narration; no animation directions, estimated timestamps or implementation notes |
| Original part audio | parts/part-NN/voiceover.m4a (or real supported extension) | Manually generated from that exact narration in Clipchamp; original voice and file preserved |
| Optional format assets | assets/ | Only when provided/needed; permitted SVG/PNG, illustrations, backgrounds, screenshots, logos, objects/characters, supplied music or sound effects |
| Optional part-only assets | parts/part-NN/assets/ | Resources exclusive to that part, if needed and permitted |

M4A, MP3 and WAV are supported by the existing transcription utility. Other formats may be used when the actual local render/processing pipeline supports them; verify support rather than asking for manual conversion by default. A full-video voice-over is **not mandatory** for part-wise production.

The user does not manually prepare React/TypeScript components, Remotion registrations, timelines, duration metadata, transcription, cues, theme implementation, generated SVGs, preview frames, MP4s or implementation summaries. Codex creates these only as required by the authorized stage. Generated tracking is lightweight, not a complex manual project-management requirement.


## Responsibilities and nine production phases

| Phase / activity | Responsible party | Tool/platform | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| 1. Topic selection and research | User, manually with AI assistance | ChatGPT/external research | Topic/audience goals | Topic, format and technical focus |
| 2. Complete script, logical parts and visual planning | User, manually with AI assistance | ChatGPT/editor | Research and goals | Approved full script; exact part scripts; common/part instructions, icons/visual plan |
| 3. Narration preparation | User, manual | Microsoft Clipchamp | Each exact part script | Separate reviewed original audio for each requested part |
| 4. Optional external assets and reference selection | User, manual | Canva or suitable tools | Creative requirements | Assets/reference paths and explicit permissions; skip for programmatic-only videos |
| 5. Configuration and input organization | User, manual with AI assistance | Editor/filesystem/prompt guide | Approved text/audio and choices | Topic/format/part inputs, completed configuration, selected mode/targets/validation/render permissions |
| 6. Selected part implementation | Codex, automated local work | Existing duration tools; optional Whisper.cpp; Lucide React/React/TypeScript/SVG/CSS/Remotion | Only requested parts and relevant continuity/configuration | Part source, local cues, cached metadata and proportional QA evidence |
| 7. Focused review and targeted refinement | User reviews; Codex applies authorized changes | Part preview, relevant source and Remotion | Specific issues/timestamps/screenshots | Minimal fixes to affected parts; rechecked affected states |
| 8. Final assembly and approved rendering | Codex, automated local work | Existing source components and Remotion | Expected completed parts, valid timing/status and render approval | Ordered final composition, integrated audio, necessary join checks and one final MP4 |
| 9. Final review and publishing | User, manual | Media player/Remotion Studio/YouTube | Finished video and concise validation report | Review of sync/accuracy/visual quality; publishing title/description/thumbnail and manual upload |

Publishing, external content preparation and Clipchamp TTS are not automated integrations. Codex must not generate narration, replace originals or add TTS dependencies in this workflow. Any future change to that boundary requires a separate explicit request, not a part-generation prompt.

```mermaid
flowchart TD
    A[User selects topic and format] --> B[User prepares full script and logical part guidance]
    B --> C[User manually generates separate part audio in Clipchamp]
    B --> D[User optionally prepares assets and selects references]
    C --> E[User organizes inputs and explicit configuration]
    D --> E
    E --> F[Request one part or selected incomplete parts]
    F --> G[Codex measures only necessary audio and implements selected parts]
    G --> H[Proportional part validation and user review]
    H --> I{Corrections needed?}
    I -->|Yes| J[Targeted fixes and affected-state checks]
    J --> H
    I -->|No| K[Record completed part and valid evidence]
    K --> L{All expected parts complete?}
    L -->|No| F
    L -->|Yes| M[User separately requests final assembly and rendering]
    M --> N[Codex reuses completed sources and checks joins]
    N --> O{Approved and integration checks satisfied?}
    O -->|No| H
    O -->|Yes| P[Render once and verify final media]
    P --> Q[User reviews and publishes manually]
```


## Logical script and audio parts

Divide at natural sentence/paragraph boundaries, not fixed-duration cuts or the middle of sentences. Each part should explain a manageable concept and establish its initial/final visual state. Use shorter parts for complex motion and longer parts for a continuous explanation; avoid fragmentation that costs more than it saves. A chapter may span several parts without showing internal chapter identifiers on screen.

An illustrative 60-second Short could allocate 8 seconds to a hook, 12 to the problem, 15 to an explanation, 15 to working and 10 to a conclusion/CTA. These numbers are estimates only. A long-form video may use multiple parts for hook, problem, concepts, architecture, examples, failures, optimization, conclusion and CTA. Never force equal part durations.

For every part, the user copies the exact narration into Clipchamp, generates/reviews audio manually, keeps voice/language/speed/pitch/volume consistent, avoids unnecessary leading/trailing silence and saves the original alongside the part script/instructions. Each file's actual audio duration is authoritative. Codex reports script/audio discrepancies or disruptive silence rather than silently editing the narration or normalizing its characteristics.


## Audio metadata, optional transcription and local timing

1. Inspect only the selected part's original audio, or reuse valid cached duration/stream metadata. Record source path/hash, duration seconds, FPS/settings and measurement method in generated analysis metadata.
2. Use the part's audio beginning as local time zero. Local cues describe the corresponding dialogue; the full script is only a relevant continuity reference.
3. For simple parts, measured duration plus reasonable dialogue-based cue estimates can suffice. Label timing precision honestly.
4. Use Whisper only when necessary for phrase/word-sensitive animation, several tightly synchronized events, complex dialogue timing, or an explicit `Required` setting. If `Disabled`, do not invoke it; report an accuracy conflict if one cannot otherwise be resolved. ASR does not by itself prove exact word alignment.
5. Transcribe only the required current part. Reuse valid transcription tied to unchanged audio and compatible settings. Reuse the project-level Whisper.cpp executable and multilingual small model. Do not repeat model downloads/setup or reinstall dependencies.
6. If conversion is required for transcription, create a separate compatible 16-bit PCM, 16 kHz mono WAV. Preserve the original file/extension and use its narration in the video.
7. Changed audio, scripts, FPS or relevant configuration invalidate only the affected cached evidence. Mark stale results explicitly, preserve originals and regenerate only what is necessary within scope. Do not silently reuse another part's data.

### Existing tooling: capabilities versus future implementation

The root Remotion entry/registry and package scripts exist; this documentation does not implement the new part orchestrator or register new compositions.

- For **duration only**, reuse a verified existing metadata file or invoke the existing local FFprobe binary. Do not invoke transcription just to obtain duration. On this Windows installation a future authorized measurement can use:
```powershell
& "./node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe" -v error -show_entries format=duration -show_entries stream=codec_type,duration,sample_rate -of json "videos/<topic>/<format>/parts/part-01/voiceover.m4a"
```
- `npm run audio:transcribe -- <audio-path>` accepts M4A/MP3/WAV and writes metadata under that audio's `analysis/` and transcription beside it. It currently couples probing, cached Whisper setup, WAV conversion and transcription. Use only when transcription is permitted/needed. Confirm the installed cached executable/model first; if they are missing, installation/download approval is required before invoking an auto-setup path.
- The helper refuses stale source-hash reuse; preserve/version incompatible prior analysis before an authorized refresh rather than overwriting originals or repeatedly retrying unchanged failures.
- `video:prepare`, `video:timeline`, `video:qa`, `video:render`, `video:validate` and the renderer's v2/targeted modes are currently tied to the legacy Google Pay project. They are not generic part commands. Do not run them for another topic or claim that they already implement this convention.
- `npm run studio`, `compositions`, `typecheck` and generic `render` use the root entry. New part/final composition IDs and audio serving need scoped implementation in a future authorized task. There is no documented-but-nonexistent `part:generate` or `video:assemble` command to run.
- The existing public directory is `.cache/public`. A future authorized implementation may stage byte-identical supplied audio there and reference it with the existing Remotion serving convention. Do not change render configuration merely to update documentation.


## Part components, tracking and continuity

A part is primarily an independently implementable React/Remotion component with local frame timing and its corresponding narration, not a mandatory separately encoded MP4. Use a shared format-specific theme/settings module and permitted reusable components. Avoid unnecessary global frame dependencies: parent assembly offsets should not require rewriting child animations.

Codex may maintain a lightweight `parts.json` in the chosen video directory. This is generated tracking, not a user-authored schema requirement. Record expected IDs/order; source audio path/hash/duration; FPS/settings and local duration/cue path; component location; implementation/validation/approval status; valid transcription location if any; optional preview/MP4 paths; and initial/final state or transition notes. Use existing conventions if equivalent metadata already exists.

Distinguish missing, incomplete, implemented, validated and user-approved states. A completed implementation does not imply rendering permission or user approval. A separate part MP4 is not required for completion. Reuse valid evidence only for the matching input/source/settings revision.

When asked for one part, read its common instructions and selected part files; inspect adjacent state summaries or relevant full-script excerpts only as needed. Selected-parts mode processes only the named IDs. All-remaining mode processes only missing/incomplete IDs and reports ambiguity in the expected list instead of regenerating completed work.


## Final assembly, duration and narration continuity

Final assembly is separately requested. Verify the expected ordered IDs from the full-script headings and existing status; identify any missing/incomplete part specifically. Do not silently implement missing content or reimplement completed parts.

Reuse source components, local cues, valid audio metadata and the established theme. Check visual handoff between each relevant initial/final state. Preserve narration order, complete speech, intended pauses and volume; do not add gaps, duplicate audio, clip speech or overlap adjacent dialogue. Visual transitions must fit the audio budget and must not shorten spoken content.

Avoid adding one rounded-up pause per part. A cumulative policy for audio durations `d_i` and common FPS `f` is:
- Exact cumulative audio boundary: `T_i = sum(d_1 ... d_i)`.
- Internal visual boundary: `B_i = round(f * T_i)`; start at `B_0 = 0`.
- Final boundary: `B_N = ceil(f * T_N)`; assembled visual span of part i: `B_i - B_(i-1)`.

Thus only the final frame quantization adds total tail padding, normally less than one frame. A standalone part preview may use `ceil(d_i * f)`; do not blindly sum those individually rounded lengths for the master video. Record original seconds, boundary frames and padding. Handle pathological sub-frame parts explicitly rather than losing a zero-frame sequence.

Audio must remain continuous at the original sample timing. Use sample-accurate source sequencing where available; if frame-only audio starts would introduce gaps/overlap, create a **separate derived concatenated soundtrack** from the supplied parts for final assembly, keeping every original unchanged. Do not mix that soundtrack with the same parts' audio again. Part previews can use their own originals, while assembly uses one narration route and cumulative visual boundaries. Do not infer exact sample precision from frame-only placement. Verify total narration duration, boundary continuity and the final audio track.

Render the complete source composition once after approval and successful proportional integration checks. Reuse valid rendering caches where supported; preserve prior MP4s until a corrected output succeeds and choose a versioned output path. Separate part MP4s/previews are optional only when explicitly requested (for example a complex animation review); do not encode every part merely to concatenate videos later.


## Validation scope and efficient execution

All visual quality rules remain mandatory. The validation level determines evidence volume, not permission to accept unreadable or colliding content.

| Level | Appropriate scope and evidence |
| --- | --- |
| Minimal targeted validation | A simple requested part or focused maintenance: relevant critical states/changed frames and affected transitions; reuse valid existing evidence, no unrelated scene review |
| Standard validation | New parts by default: each new scene's beginning/middle/end and critical reveals, text/number changes and motion states; native/reduced viewing checks |
| Detailed visual validation | Complex or high-risk visuals: standard checks plus necessary adjacent intermediate states, measured bounds/contrast and closer transition review |

Render only the frames needed to establish the relevant checks, not an excessive near-identical sequence. Fix an identified issue and repeat only affected checks. For a new part selected as Minimal, still cover its unvalidated critical states and disclose limitations; the label cannot waive readability, top-left titles, contrast, safe areas or collision prevention.

Compilation is normally performed once after a coherent change; repeat it for actual fixes/failures or newly affected code, not simply because it already passed. During final assembly, reuse valid approval/QA of unchanged parts and inspect necessary joins, audio routing/order, total duration and integrated settings. Do not repeat exhaustive part QA. Verify final output resolution, FPS, duration and audio; inspect a small necessary encoded sample. Unavailable inspection is reported as incomplete, not passed.

For targeted corrections, preserve script/audio/timing/content and unaffected animations, read only affected sources, make minimal edits and validate only affected states. Do not rerun transcription, repeat full repository analysis, regenerate unaffected parts or rerender the full video unless explicitly requested. A general reusable production improvement is a separate documentation request.
