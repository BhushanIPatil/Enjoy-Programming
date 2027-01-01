# Stage 1 — scene-based script preparation

Use with the [scene-script template](../templates/scene-script.md). In another chat, attach/paste this prompt and relevant project configuration, visual standards, [global script and SEO guidelines](../../../content-prompts/SCRIPT_SEO_GUIDELINES.md) and Approach 2 instructions if the chat cannot access the project. Do not assume filesystem access in ChatGPT.

## Standalone prompt

```text
Follow second approach — Enjoy Programming Studio, script preparation only.
Topic: [Topic]
Video directory/format: [Exact path; Short or long-form]
Audience, objective and narration/on-screen languages: [Values]
AI instructor name and playlist/series context: [Values or existing settings]
Target duration: [Optional planning estimate]
Creative guidance and permitted assets/resources: [Details or none]
Existing video settings/project references: [Attach/paste or paths if accessible]

Apply content-prompts/SCRIPT_SEO_GUIDELINES.md to keyword planning, narration, hook, AI instructor
introduction, subscription tagline and channel sign-off. Keep keyword planning
notes separate from spoken dialogue.
Prepare a scene-based narration script with ordered scene IDs, copy-ready narration
separate from visual directions, proposed animation beats and initial/final visual
states. One scene may contain multiple beats. Optional proposed durations/timestamps
must be clearly labeled provisional estimates, never user-verified timing. Keep the
script coherent and technically accurate; do not write implementation or export media.
Use the scene-script template if available. Follow shared project configuration and
visual standards; defaults are 1080x1920 Shorts or 1920x1080 long-form, 30 FPS,
MP4/H.264, available glyph-capable fonts, purposeful transitions and captions off
unless requested. Task-specific overrides apply. Do not assume asset-use permission.

I generate audio outside this workflow, listen and supply verified scene durations
and scene-relative dialogue/animation timestamps later. Do not generate narration,
automate Clipchamp, transcribe audio, infer verified timing or demand audio now.
Ask only for essential missing content/settings that cannot be inferred. Return
script.md content and proposed visual guidance, not a production-ready verified brief.
```

## Short appending prompt

```text
Follow second approach, stage 1. Prepare ordered scene narration and proposed
animation beats; follow content-prompts/SCRIPT_SEO_GUIDELINES.md and label estimated durations/timings provisional. I create audio
externally and provide verified timings later. Follow shared settings/visual standards;
no audio generation, transcription, implementation or render in this stage.
```

## Invocation example

`Follow second approach. Stage 1: prepare a Hindi Short script explaining bank balances, with scene IDs and proposed animation beats; estimated duration about 30 seconds.`
