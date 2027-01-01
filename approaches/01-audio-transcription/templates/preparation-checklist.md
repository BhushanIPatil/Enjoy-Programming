# Approach 1: preparation and checklist

Select Approach 1 before using this template. Shared configuration stays in [the root prompt guide](../../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions).

## 1. Prepare a video in six steps

1. Choose a topic and either `short-video` or `long-form-video`. Defaults are one daily 30–60-second, 1080 x 1920 Short and one weekly 5–8-minute, 1920 x 1080 long-form video, both at 30 FPS. These are preferences; a topic can have one format or both. No scheduled automation is implied.
2. Use the ChatGPT template below to prepare the full narration, logical part division and dialogue-wise visual guidance. Review and approve the text yourself. Split at sentence/paragraph boundaries; plan roughly 5–15-second Short parts or 10–30-second long-form parts, with flexibility for the explanation.
3. Create the topic/format input files described below. Create only the required format. If both formats exist, give each separate scripts, instructions, parts/audio and output. Additional Shorts can use a descriptive subdirectory under `short-video/`; use that exact video directory in prompts.
4. Generate each requested part's exact narration manually in Clipchamp. Keep voice/language/speed/pitch/volume consistent and review pronunciation and unnecessary leading/trailing silence. Save the original with its real extension. Do not place animation notes in the narration copied to Clipchamp.
5. Fill the video-specific configuration, including independent resource permissions and task scope. Skip external asset preparation for programmatic-only videos. An existing asset or style folder is not permission to use it.
6. Request one part or selected parts in Codex, review/refine as needed, and request final assembly separately when all expected parts are complete. By default, part implementation produces reusable source and necessary preview frames, not a part MP4 or full render.

### What you create manually

Set `VIDEO_DIR = videos/<topic>/<short-video|long-form-video>/` (or the exact additional-Short directory).

| File | What to put in it |
| --- | --- |
| VIDEO_DIR/instructions.md | Filled video-specific configuration below plus common technical accuracy/storytelling instructions; no copy of the entire root rules |
| VIDEO_DIR/script.md | Complete approved narration with `Part 01 – ...`, `Part 02 – ...` headings; overall context only |
| VIDEO_DIR/parts/part-NN/instructions.md | Part ID/objective, dialogue reference, dialogue-wise visual/animation sequence, icons/text/motion, permitted components/assets, initial/final visual state, transition, technical accuracy and validation needs |
| VIDEO_DIR/parts/part-NN/script.md | Only this part's exact narration; no estimated timestamps, implementation notes or animation instructions |
| VIDEO_DIR/parts/part-NN/voiceover.m4a | Manually generated original narration for this part; M4A/MP3/WAV supported by current tooling, retain the actual filename/extension |
| VIDEO_DIR/assets/ or a part's assets/ | Optional supplied visuals/music/SFX, only when needed and permitted |

For a single-part request, prepare that part's required inputs first; unrelated future part audio need not be ready yet. Final assembly requires every expected part. A full-video voice-over is not required. Do not convert supported audio manually just to satisfy an extension example; Codex determines actual audio duration and handles a separate transcription conversion only if needed.

You do **not** prepare React/TypeScript, Remotion compositions, timelines, duration metadata, transcripts, cues, theme code, generated SVGs, previews, MP4s, implementation summaries or complex tracking files. Codex generates these when the authorized task needs them. Actual audio durations supersede planning estimates.

## 2. Pre-generation checklist

### Required for the current part-generation request

- [ ] Topic, exact video directory and format selected; only required input directories created.
- [ ] Complete narration script prepared and divided into logical, ordered parts.
- [ ] Video-level instructions.md and script.md saved.
- [ ] Target part identifiers and generation mode selected.
- [ ] Each requested part has instructions.md, exact script.md and its original manually generated audio.
- [ ] Requested part audio matches its script; voice settings are consistent across available parts.
- [ ] Theme and programmatic visual preferences selected; unspecified non-permission design details may follow consistent project defaults.
- [ ] Asset availability **and** usage permission specified, including No/Not Applicable when absent.
- [ ] Shared style reference availability/use, shared implementation reuse and shared styling asset use specified separately.
- [ ] Shared/previous-video component reuse, shared modifications and any restrictions on global library storage specified separately.
- [ ] Background music and SFX availability/use specified; narration alone is sufficient.
- [ ] Transcription policy, validation level and part/full rendering preferences selected.
- [ ] Additional instructions completed and an appropriate scoped Codex prompt selected.

### Conditional

- [ ] If external assets are needed and permitted: prepare them, list paths, required/optional/restricted items and usage permission. Otherwise skip assets/ entirely.
- [ ] If shared references/assets/components are permitted: identify the actual existing paths and allowed resources. Do not invent a shared asset directory.
- [ ] If exact phrase/word synchronization is required: select Required transcription or describe how accuracy will be verified; do not call estimated timings exact.
- [ ] If a part render is wanted: explicitly request it and name the output path. Otherwise no part MP4 is needed.
- [ ] Before final assembly: all expected part IDs/order, implementations, original audio and valid completion/validation metadata are available; identify any unapproved parts.
- [ ] Before final rendering: approve the final composition/render scope and give a versioned output path; retain existing outputs.
