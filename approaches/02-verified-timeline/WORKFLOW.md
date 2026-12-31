# Approach 2: verified-timeline production workflow

For a simple explanation of what you provide and what Codex does, read the [human workflow guide](HUMAN_WORKFLOW_GUIDE.md).

Invoke with **Follow second approach**. Aliases: **Approach 2**, **verified timeline approach**. Read [AGENTS.md](AGENTS.md), the local [prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md), local [production standards](VIDEO_PRODUCTION_STANDARDS.md) and root shared instructions. This is a three-stage workflow; invoke only the stage currently requested.

## Stages and files

| Stage | Inputs and result | Prompt | Template |
| --- | --- | --- | --- |
| 1. Script preparation | Topic, audience, format and creative guidance → scene-based narration and proposed animation beats; durations are provisional. User generates audio externally. | [Script prompt, appender and example](prompts/01-script-preparation.md) | [Scene script](templates/scene-script.md) |
| 2. Timeline preparation | User listens to their audio and supplies verified scene/beat timings → complete production brief preserving dialogue and timings. Codex/ChatGPT only formats and calculates cumulative starts. | [Brief prompt, appender and example](prompts/02-timeline-preparation.md) | [Production brief](templates/production-brief.md) |
| 3. Video production | Original audio, verified brief and permitted resources → scoped Remotion sources and explicitly requested export. No speech analysis or extra review cycle. | [Production prompt, appender and example](prompts/03-video-production.md) | [Illustrative Hindi brief](templates/example-production-brief.md) |

Use the existing `videos/<topic>/<short-video|long-form-video>/` directory. Save `script.md`, `instructions.md` (including `Production approach: Approach 2`) and `production-brief.md` there. For a part-only task the brief can instead live beside that part's existing inputs. Keep originals at their supplied paths; scenes may be implemented within logical parts. Do not migrate older projects or equate scene IDs, parts and table rows. One scene may contain many beats. Generated local timelines and lightweight metadata may follow existing part conventions.

## Final-script visual-production entry point

The user's short request `This is the final script and proceed with visuals generation with this script` authorizes Stage 3 visual production when accompanied by their final dialogue, verified timestamps and corresponding visual instructions. Use the final script directly as the production brief; a separate document or restated prompt is unnecessary.

1. Identify the requested video/part from the supplied brief, request or unambiguous current context. Read the selected video instructions, shared visual standards and applicable part instructions.
2. Use the supplied narration text, verified intervals, visual actions and scene order as authoritative. If the supplied timestamps use a full-part clock, calculate scene-relative intervals and scene positions from those values. Keep source times, video positions and derived frames distinct; do not invent timings or request a second confirmation. Check only essential timing fields, interval order and bounds. Use the supplied final timestamp or duration to establish the visual length.
3. Translate visual directions into clear narration-led Remotion scenes, selecting suitable layouts, diagrams, code and motion within the stored video-specific design guidelines. Reuse permitted assets and existing components. Keep the visuals synchronized to the exact supplied timeline using the shared frame quantization policy.
4. Implement the requested visual sources in the existing project architecture. Preserve other parts and original inputs. Perform the applicable lightweight visual and technical checks, reusing evidence and fixing only observed defects. No transcription, speech analysis or extra review cycle.
5. Render a visuals-only MP4 when explicitly requested; otherwise deliver the visual sources. Report the completed target and specific limitations, if any.

This entry point is visuals-only. Audio source filenames, stream metadata, source ranges and audio duration comparisons are applicable only when the user explicitly designates original narration for production. Archived audio and script files are excluded. The audio-related fields and checks in the ordinary timeline contract and export rules apply when producing a composition with narration.

## Timeline contract

- Every scene identifies its ID, original audio filename/reference, duration, and audio mode: separate scene clip or range of a continuous track. Continuous scenes require exact source-track start and end positions; their difference must agree with scene duration within the tolerance below. A clip starts at its local zero and is preserved in full.
- Use `MM:SS.mmm` or `HH:MM:SS.mmm` as needed; plain `00:03` means three seconds. Declare units. Every scene includes `Time within scene | Spoken dialogue | Animation`. These intervals are scene-relative, never complete-video or source-track times.
- Preserve the user's words and numeric timestamps. Do not infer timings from text length or audio. A row is a beat, not a scene. If animation subevents need precise starts, the user must supply them; use the supplied row interval for ordinary animation within that beat without claiming word alignment.
- Use half-open intervals `[start, end)`; adjacent rows sharing an endpoint do not overlap. Rows must be ordered, nonnegative and within scene duration. Explicitly document intended simultaneous beats/overlaps. Cover intended silence/pauses with explicit rows, e.g. `[No speech — intentional pause]`; ask about unexplained gaps rather than inserting dialogue or assumed silence.
- Compute video scene starts from cumulative verified durations: `videoStart(i) = sum(duration of prior scenes)`, `videoEnd = start + duration`. Source-track positions remain distinct. Scene 1 lasting seven seconds makes scene 2 start at `00:07`, independent of its source file offset. Do not reorder scenes by source timestamps.
- For continuous audio, play each intended source range exactly once. An uninterrupted track should remain a single original audio route; explicit pauses remain included in the scene durations/ranges. Noncontiguous source ranges, unused source lead/tail or overlapping source ranges must be intentional and specified by the user. Ask about unexplained omissions/duplication; do not silently trim or duplicate narration.
- Retain a timing provenance/status per scene, such as `User-verified; provided in <notes reference>`. Missing timings remain `MISSING`; conflicting ones remain flagged. Estimates from stage 1 and the example brief never qualify as verified. A complete brief can be production-ready without another timing confirmation. Partial notes may be formatted while asking only for the blocking fields.

## Lightweight checks

Only perform the following necessary checks, reusing valid metadata/evidence:

1. Confirm required original audio and permitted assets exist and are readable.
2. Read audio duration/stream metadata only, using valid cached metadata or bundled FFprobe as documented in [WORKFLOW.md](../../WORKFLOW.md#existing-tooling-capabilities-versus-future-implementation). Never invoke transcription to probe duration. For continuous tracks check that source ranges fit the file and match scene lengths; compare the complete track duration only when the brief uses the complete track.
3. Validate ordered intervals, bounds, explicit pauses and intentional overlaps. Compare each clip duration with its verified scene duration, or each continuous range with that scene duration. Default tolerance is **0.050 seconds (50 ms)**, absolute, per comparison; document this or a task-specific override. Do not accumulate that tolerance or use it as permission to remove speech. Report the exact file/scene, expected/observed values and difference when exceeded; ask only for the correction/clarification needed. Do not silently change the verified brief.
4. Preserve exact verified seconds and source ranges. Derive visual frames with the root WORKFLOW.md common frame quantization policy using verified scene durations; record FPS, original values, derived boundaries and final padding (less than one frame). Metadata within tolerance does not replace verified times. Preserve all supplied audio samples; if even a small discrepancy makes full-audio preservation impossible within the brief, report it instead of trimming/retiming. Do not use tolerance to conceal such a conflict.
5. Inspect a small representative set of rendered frames, normally 3–5 for a short piece or a comparably small purposeful set for a longer one, including a dense text/glyph state and a critical transition when present. Look for obvious render failures, clipping, collisions, unreadable text/contrast and misplaced titles. Fix observed defects; recheck affected frames only. Do not mandate every scene's beginning/middle/end, a manual speech-sync audit or repeated full-video reviews.
6. If export is explicitly requested, confirm the file opens/decodes, has intended dimensions/FPS/duration and contains the supplied narration route. Check audio stream presence, source routing and metadata rather than speech or waveform alignment. Use standalone bundled media tooling as needed; do not call the Google Pay-specific `video:validate` or other legacy pipeline scripts. Report checks not performed honestly.

No new obligatory review/revision cycle follows successful checks. A direct request to generate and export from this verified brief authorizes that scoped export; a saved setting or approach invocation alone does not. Preserve existing outputs with a new versioned path. Report specific blockers without widening the task.

## Shared settings and overrides

Use the [root configuration](../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions) for video identity, permissions and creative choices. In this approach set transcription to `Disabled`, timing to `User-verified scene/beat timeline`, audio delivery to the supplied clip/track mode, validation to `Lightweight checks only`, and rendering to the current requested scope. Use the local approach-settings template; audio-first configuration fields are not part of this workflow.

Defaults remain 1080 × 1920 Shorts or 1920 × 1080 long-form, 30 FPS, MP4/H.264, existing root registry and `<video-directory>/output/<name-or-version>.mp4`. Follow the video's existing style/fonts/transitions; absent a fixed style use an appropriate consistent theme and locally available fonts with the required glyph support under the shared visual standards. There is no globally fixed palette/font/transition to invent. Captions are off unless requested; use supplied timed text only, without word-time inference. Transitions must fit existing beat/scene budgets without shifting audio. Ask for settings only when essential and uninferable. Resource-use permissions and no-external-acquisition defaults remain common.
