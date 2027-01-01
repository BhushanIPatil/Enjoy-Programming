# Approach 1: your audio comes first

Use this approach when you want to provide the script and narration and let Codex work out the animation timing from the audio. You do not need to prepare a verified timestamp table.

**You prepare script and audio → Codex builds timed animations → you review the preview → you approve the final composition → Codex exports the MP4.**

Read the [overall guide](../../HUMAN_WORKFLOW_GUIDE.md) for common settings and folders.

## Who does what?

| You manually | Codex automatically |
| --- | --- |
| Choose the topic, theme and approach and approve the narration script | Reads the saved video configuration and relevant part instructions |
| Generate the original narration audio externally and supply it | Measures its duration using media metadata, reuses saved timing evidence, and transcribes only when needed and permitted, or explicitly required |
| Supply visual ideas and any authorized resources | Plans the timing and builds animated diagrams, code, text and other visual elements |
| Watch previews and request specific corrections | Checks the requested visuals, fixes reported defects and reuses completed parts |
| Approve the final composition and request export | Assembles the requested completed parts, renders and checks the MP4 |
| Review matching SEO title, description, tags and thumbnail concept, then publish the finished video manually | Saves the requested output and [upload metadata](../../content-prompts/YOUTUBE_METADATA_GUIDELINES.md) aligned with the approved script and keyword plan; use the [thumbnail prompt](../../content-prompts/YOUTUBE_THUMBNAIL_GUIDELINES.md) separately |

Use this approach if you prefer Codex to work out synchronization from the recording. You can disable transcription where appropriate, but some precisely synchronized visual actions may need additional timing information. The recording is a production input for this audio-first workflow.

## Step 1: prepare and approve the content

Choose the topic, audience, format and language. Copy the entire [content-prompts/SCRIPT_SEO_GUIDELINES.md](../../content-prompts/SCRIPT_SEO_GUIDELINES.md) into ChatGPT or your preferred AI chat and replace `{topic}` and `{language}` to generate the SEO-optimized narration. For a course, append the latest context from the [course context prompt](../../content-prompts/COURSE_CONTEXT_GUIDELINES.md), then refresh it after the script is approved. Ask ChatGPT or Codex to divide it into logical parts. Include simple visual guidance for each part, such as “show a request going from the app to the server.” Review and approve the words yourself.

Use the [preparation checklist](templates/preparation-checklist.md), [shared choices](../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions) and [Approach 1 settings](templates/approach-settings.md) if you want a form. You can also describe the choices in normal language and have Codex format them.

## Step 2: create the narration outside Codex

Generate each part's audio manually in Clipchamp and check that it says the approved words. Keep voice settings consistent. Save the original audio alongside that part's script and instructions, using the actual file extension.

For example, part-01 normally contains instructions.md, script.md and voiceover.m4a. Existing projects that use one complete recording are still supported; they do not need to be reorganized.

You only need inputs for the parts you are requesting now. Other parts can be prepared later.

## Step 3: ask Codex to build a part

Replace the example folder with your real one:

```text
Follow first approach. Implement part-01 in videos/my-topic/short-video/
using its script, instructions and supplied audio. No MP4 export yet.
```

Codex reads the part's audio duration, or reuses valid saved information. It builds the visuals and decides when they appear. It transcribes only when needed and permitted, or explicitly required. Simple timing can use clearly identified estimates; estimates are not exact verified word timings. If you disable transcription and the requested precision cannot be achieved, Codex reports the conflict.

Codex creates the animation source and necessary preview frames. Building a part does not automatically produce a separate part MP4.

## Step 4: review and request specific changes

Review the preview. Mention the affected part, what looks wrong and an approximate time if useful:

```text
Follow first approach. In part-01, make the bank-balance digits easier to read.
Keep the narration and timing unchanged. Update the preview only.
```

Codex fixes the affected visuals and checks those changes. It reuses completed work. Request the next part, selected parts or remaining incomplete parts when their inputs are ready.

## Step 5: approve the final composition and request export

Once all required parts are implemented and reviewed, approve the final composition and request assembly/rendering. This is a separate stage:

```text
Follow first approach. I approve the final composition for
videos/my-topic/short-video/. Assemble the completed parts in order and render
the final MP4 to videos/my-topic/short-video/output/my-topic-v1.mp4.
```

Codex reports any missing required part instead of inventing it. It reuses the completed animations, checks their joins, preserves the full narration and exports the authorized file. It verifies the output's basic media properties and necessary samples.

You watch the finished file and publish it yourself. If you want a later correction, request that correction explicitly.

## What you supply

- The exact video folder and requested part IDs.
- Approved narration script and visual guidance.
- Original audio for each requested part, or the existing full-track inputs.
- Design preferences and permission to use any supplied/shared resources.
- Final-composition approval and an output path when you want the final export.

For copy-ready task prompts, use the [Approach 1 prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md). The [technical workflow](WORKFLOW.md) remains the detailed production reference.

## Visual quality and checking

All visuals follow the [shared visual quality rules](../../HUMAN_WORKFLOW_GUIDE.md#the-visual-quality-rules-shared-by-both-approaches). This includes top-left scene titles, readable text and code, consistent spacing, contrast, meaningful motion and preventing unintended overlapping cards or text, clipping and off-screen content.

Approach 1 has a preview and approval process. For new scenes, standard checks inspect representative beginning, middle, ending and critical animation states. Simpler edits receive targeted checks, while complicated scenes can require closer inspection. Codex reuses valid evidence and rechecks affected states after fixes. Final assembly checks the joins and original audio continuity. Export follows your explicit approval of the final composition and completed necessary checks.

## Saved instructions and production tools

The rules are stored on disk, so a new chat with the same project workspace can continue the saved approach and video design. Identify the video and part you want to work on and provide its required script/audio inputs. You do not need to explain the whole process again.

| Capability or instruction | Where to understand or change it |
| --- | --- |
| Responsibilities, use of original audio, optional transcription | [Approach 1 AGENTS.md](AGENTS.md) |
| Part-wise inputs, timing, previews, assembly and approval | [Approach 1 WORKFLOW.md](WORKFLOW.md) |
| Checks for overlap, contrast, rendered frames and transitions | [Approach 1 VIDEO_PRODUCTION_STANDARDS.md](VIDEO_PRODUCTION_STANDARDS.md) |
| Reusable preparation and production requests | [Approach 1 prompt guide](VIDEO_GENERATION_PROMPT_GUIDE.md) |
| Shared Remotion/React/TypeScript tools, FFprobe and optional Whisper status | [Project dependency inventory](../../DEPENDENCIES.md) |

This guide is a human-readable reference. The linked project instruction files define production behavior.
