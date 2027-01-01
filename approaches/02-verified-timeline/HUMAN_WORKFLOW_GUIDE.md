# Approach 2: you provide the checked timing

Use this approach when you want to listen to your narration yourself and tell Codex exactly when each scene and animation beat happens.

**Prepare the scene script → create audio externally → listen and note the timings → format the production brief → ask Codex to build and, if requested, export the video.**

Codex follows your supplied words and verified times. It does not transcribe the audio, guess word timings or ask you to verify the same timing again. Read the [overall guide](../../HUMAN_WORKFLOW_GUIDE.md) for common settings and folders.

## Who does what?

| You manually (with ChatGPT for writing and organizing text) | Codex automatically |
| --- | --- |
| Choose the topic, approach, theme, format and part structure | Uses the saved video setup and relevant part instructions |
| Finalize the raw narration script and generate text-to-speech audio externally | Uses your submitted production brief for visual content |
| Ask ChatGPT which sentences or phrases need timestamps, then listen to the audio and mark the real times | Converts the verified timing into deterministic animation frames and scene positions |
| Ask ChatGPT to combine the dialogue, verified timeline and visual directions into the final script | Designs, arranges and animates the required diagrams, code, text and other graphics |
| Submit the final script and ask for visuals; explicitly request MP4 export when needed | Builds the requested sources, performs applicable lightweight checks and exports when authorized |
| Combine narration with the visuals yourself if using visuals-only output, review matching SEO title, description, tags and thumbnail concept, then publish manually | Uses original narration only when explicitly designated, and prepares [upload metadata](../../content-prompts/YOUTUBE_METADATA_GUIDELINES.md) using the approved script and keyword plan; use the [thumbnail prompt](../../content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md) separately |

For the complete manual process from script writing to submission, see [the simple script-to-visuals guide](SCRIPT_TO_VISUALS_GUIDE.md).

### Two ways to receive the video

- **Visuals-only.** Keep your audio for personal timing or tracking. Supply the final verified script to Codex; no audio is needed for visual generation. Codex ignores all your `manual-*` personal reference files under the [root naming convention](../../AGENTS.md#personal-reference-files--reserved-naming-convention). Ask for an MP4 when you want the visual-only render.
- **Visuals with narration.** Explicitly supply the original audio as a production input and request a composition containing it. Codex uses the verified timeline and checks only the necessary media information, preserving the original recording. No transcription or listening-based speech analysis is performed.

## Stage 1: prepare the scene script

Copy the entire [content-prompts/SCRIPT_SEO_GUIDELINES.md](../../content-prompts/SCRIPT_SEO_GUIDELINES.md) into your preferred AI chat, replace `{topic}` and `{language}` and generate the narration. For a course, append the latest course context from the [course context prompt](../../content-prompts/COURSE_CONTEXT_GUIDELINES.md) and refresh it after script approval. Approve the exact words before creating audio. Ask ChatGPT or Codex to divide the script into scenes with suggested visuals. A scene is one section of the explanation; it may contain several animation beats. A beat is one visual action within that scene, such as highlighting a number or moving a payment to another bank.

```text
Follow second approach. Stage 1: prepare a Hindi Short script about bank balances,
divided into scenes, with proposed animation beats. Aim for about 30 seconds.
```

Any durations suggested here are estimates. They are not verified timing. Review and approve the narration, then generate the audio yourself in Clipchamp or your chosen external workflow. Codex does not create the narration.

Use the [script prompt](prompts/01-script-preparation.md) and [scene-script template](templates/scene-script.md) for more guidance.

## Stage 2: listen, note the timing and prepare the brief

Listen to your actual audio. For each scene, provide:

- A scene ID, such as scene-01.
- The total scene duration.
- Scene-relative time intervals, the exact dialogue and the animation for each beat.
- Any intentional pauses, silent intervals or overlapping animations.

When explicitly requesting a narrated composition, also provide the original audio filename, whether the recording is a separate scene clip or part of a continuous track, and the source start/end positions for continuous audio. These audio details are unnecessary for the visuals-only route.

You do not need word-by-word timings unless your requested animation needs that precision. Each row can cover a meaningful phrase and its visual action.

### How to read the timing table

This is an **illustrative example only**, not verified against a real audio file:

Scene ID: scene-01  
Audio: voiceover.m4a — placeholder scene clip  
Scene duration: 7 seconds  
Audio mode: Separate scene clip  
Source-track start/end: Not applicable

| Time within scene | Spoken dialogue | Animation |
| --- | --- | --- |
| 00:00–00:03 | बैंक बैलेंस सिर्फ अंक नहीं है। | Show a bank balance and highlight its digits. |
| 00:03–00:07 | यह पैसे निकालने और खर्च करने का अधिकार है। | Transition to cash withdrawal and shopping visuals. |

This is **one scene with two beats**. It is not two scenes.

The clock in each scene's table starts at zero. If scene-01 lasts seven seconds, scene-02 starts at 00:07 in the complete video, but scene-02's own table starts at 00:00 again. Codex calculates the complete-video positions for you.

If scene-01 instead uses 00:20–00:27 from a continuous recording, you supply those source positions separately. Its beat table still starts at 00:00. Source-recording positions, scene-local times and complete-video positions are different things.

When a pause is intentional, explicitly write a timed row with “No speech — intentional pause” and the desired visual hold/action. Do not leave Codex to guess what an unexplained gap means.

### Turn your notes into the production brief

You can give rough written notes to ChatGPT or Codex; you do not have to format the table yourself:

```text
Follow second approach. Stage 2: format my supplied verified timing notes,
exact dialogue and animation instructions into production-brief.md for
videos/my-topic/short-video/. Preserve my timings and scene order.
```

The production brief is the complete instruction sheet Codex uses to make the video. Codex preserves your timings and calculates overall scene starts. It asks only about essential missing or inconsistent information. It does not invent missing timing or make you confirm verified timings again.

Use the [brief template](templates/production-brief.md), [timing prompt](prompts/02-timeline-preparation.md) and [complete illustrative Hindi brief](templates/example-production-brief.md). Mark your real notes as user-verified; do not use the example's illustrative status as real timing evidence.

## Stage 3: generate the video

Keep your final brief and video-specific settings available in the project. For guidance, combine the [shared choices](../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions) with [Approach 2 settings](templates/approach-settings.md).

For normal visuals-only production, provide your final script with verified timestamps, dialogue and visual actions. Identify the video and part if the target is not already clear. Say:

```text
This is the final script and proceed with visuals generation with this script.
```

The project recognizes this request and follows Approach 2 automatically. Codex builds the visuals using the submitted script as the brief, applies the saved design settings and uses the existing lightweight checks. Add `Export the visuals-only MP4` when you want a video file.

The following examples are for the other supported mode, a composition that uses the original narration audio as an explicitly designated production input.

To create the animation source without exporting an MP4 yet:

```text
Follow second approach. Produce the animation sources for
videos/my-topic/short-video/ using production-brief.md and its supplied audio.
No MP4 export yet.
```

To build and export directly from the complete verified brief:

```text
Follow second approach. Produce and export the verified composition in
videos/my-topic/short-video/production-brief.md using its supplied audio.
Save videos/my-topic/short-video/output/my-topic-v1.mp4.
```

For a narrated composition, Codex builds the animated visuals and uses your original narration. An explicit export request authorizes the scoped render without an additional review cycle or second timing confirmation. You can still request changes whenever you choose.

### What Codex checks

Codex checks that required inputs exist and that time intervals are ordered, fit the scene durations, and do not overlap accidentally. It uses the supplied verified timeline to establish the visual length. For a composition with audio, it also reads duration/stream metadata and checks the supplied audio duration or selected ranges. The default allowed duration difference is 0.050 seconds, or 50 milliseconds. This small allowance handles minor duration-reporting differences; it never permits removing spoken audio.

If there is a material mismatch, Codex reports the exact scene/file and difference. It does not fix it by trimming, speeding up or stretching your narration. It asks only for the necessary correction or explanation.

Codex follows the [shared visual quality rules](../../HUMAN_WORKFLOW_GUIDE.md#the-visual-quality-rules-shared-by-both-approaches), including consistent top-left scene titles, readable fonts, sufficient contrast, balanced layouts, safe margins, and preventing unintended collisions of text, cards, code, diagram labels and connectors throughout the motion. It inspects a small representative set of rendered frames for obvious rendering, readability, clipping or layout problems and rechecks only affected frames after a fix. If you request an export, it checks that the file opens and has the intended dimensions, FPS and duration, plus the supplied narration route if included. It does not manually audit speech synchronization or repeat full-video reviews after necessary checks pass.

The MP4 is saved to your requested output path. You publish it manually. Use the [Approach 2 prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md) for reusable prompts and the [technical workflow](WORKFLOW.md) for the detailed rules.

## Saved instructions and production tools

The rules are stored on disk. In a new chat with the same project workspace, the short final-script request still works. The video folder's saved instructions keep its theme, approach and visual preferences consistent. You only need to identify the target and supply the final verified script.

| Capability or instruction | Where to understand or change it |
| --- | --- |
| Dialogue and timing authority, short request, no transcription | [Approach 2 AGENTS.md](AGENTS.md) |
| Final-script processing, timing intervals, visuals-only mode and export | [Approach 2 WORKFLOW.md](WORKFLOW.md) |
| Lightweight checks and representative frame inspection | [Approach 2 VIDEO_PRODUCTION_STANDARDS.md](VIDEO_PRODUCTION_STANDARDS.md) |
| Manual script preparation through animation submission | [Script-to-visuals guide](SCRIPT_TO_VISUALS_GUIDE.md) |
| Brief examples and reusable prompts | [Approach 2 prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md) |
| Shared animation tools and optional metadata probe for supplied production audio | [Project dependency inventory](../../DEPENDENCIES.md) |

This guide is a human-readable reference. The linked project instruction files define production behavior.
