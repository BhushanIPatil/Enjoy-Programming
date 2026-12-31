# Approach 2 — From Script to Animated Visuals

This guide explains how to prepare narration, manually find the correct timestamps and give Codex everything it needs to create synchronized visuals. Follow the same process for each video or each part of a longer video.

## Step 1 — Generate the script in ChatGPT

Ask ChatGPT to write the narration script for your video topic. Review the script, make any necessary changes and finalize the exact words you want the narrator to speak.

## Step 2 — Generate the narration audio

Use your finalized narration script to generate text-to-speech audio in ElevenLabs or your preferred tool. Keep this recording for your own timing reference.

## Step 3 — Ask ChatGPT which sentences to time

Give ChatGPT the finalized script. Ask it to identify the sentences or short groups of sentences where the visual should begin, change or highlight a new concept.

You can use this prompt:

> Here is my finalized narration script. Identify the exact sentences or phrases where I should check the timestamps in my generated audio so that an educational animation can follow the narration. Keep the original wording and sequence. Group related sentences together when they can share a visual. Provide a simple numbered list of timing reference points for me to fill in manually. Do not estimate timestamps.

ChatGPT gives you a list of narration points to locate in the audio. You only need to time the meaningful visual changes, rather than every individual word.

## Step 4 — Manually check the actual timestamps

Listen to your generated audio and locate each sentence or phrase identified by ChatGPT. Write down the actual start timestamps, plus the ending timestamp of the final segment. Record any intentional pauses and additional boundaries needed for changes within a segment.

For example, your notes might look like this:

| Narration reference | Actual start |
| --- | --- |
| First sentence | 00:00.000 |
| Second concept begins | 00:06.200 |
| Third concept begins | 00:13.500 |
| End of narration | 00:20.000 |

These numbers are only an example. Your own timestamps must come from your actual audio. For a recording made separately for one video part, start the timing at zero for that part.

## Step 5 — Ask ChatGPT to prepare the final visual instructions

Provide ChatGPT with the finalized narration script and the timestamps you manually recorded. Ask it to prepare a complete visual production brief containing the exact dialogue, the verified timing and what should appear or animate during each interval.

You can use this prompt:

> Using my finalized narration script and manually verified audio timestamps, prepare a production brief for Codex using Approach 2. Organize it into scenes and animation beats. For each beat, provide the exact spoken dialogue, its verified start and end times, and clear instructions for the visuals and animations. Preserve my original narration and timestamps. Indicate any intentional pauses and the complete duration. Use scene-relative timing in the final beat tables, with each scene's position in the video recorded separately. Follow the visual style I provide. Do not invent missing timings.

The final brief should contain a table like this for each scene:

| Time within scene | Exact spoken dialogue | Visual and animation instructions |
| --- | --- | --- |
| 00:00.000–00:06.200 | First supplied sentence | Show the main concept and reveal its label. |
| 00:06.200–00:13.500 | Second supplied sentence or group | Introduce the next diagram and animate its relationships. |
| 00:13.500–00:20.000 | Third supplied sentence or group | Highlight the final concept and hold the result. |

This is an illustrative single-scene example. A real brief can contain several scenes. Each scene needs its duration, scene-relative beat intervals and its position in the video or part. Use the [production brief template](templates/production-brief.md) for the complete format. If narration will be included in a requested export, also provide the appropriate original audio reference and source range or clip information.

## Step 6 — Provide the final brief to Codex

Save or provide the completed brief to Codex, along with the target video or part if it is not clear from the current conversation or brief. Send this short request:

```text
This is the final script and proceed with visuals generation with this script.
```

Codex has persistent instructions for processing this request in the [Approach 2 workflow](WORKFLOW.md#final-script-visual-production-entry-point). It treats your final script as the production brief, follows the stored visual guidelines, implements the requested visuals, and uses your verified timestamps for synchronization. If you also want Codex to export an MP4, add `Export the visuals-only MP4` to your request.

### Do I need to mention the approach every time?

No. The project's root `AGENTS.md` recognizes this short request when it accompanies your final script containing verified timestamps, dialogue and visual instructions. It selects Approach 2 automatically, even for a new video. The Blood programming course also has its own `AGENTS.md` explicitly selecting Approach 2 for all 12 parts.

Codex uses the supplied dialogue, verified timestamps and visual instructions to build the animation. You can explicitly request a visual-only video export when needed. The narration audio can be combined with the visuals in your own editing workflow, or supplied as an explicitly authorized production input if you request an export containing narration.

Codex follows the existing Approach 2 rules. Your manually verified times are authoritative. Audio transcription, speech analysis, inferred timing and repetitive visual review cycles are unnecessary. The existing lightweight checks still apply.

## Quick reference

1. Generate and finalize the narration script in ChatGPT.
2. Generate text-to-speech audio.
3. Ask ChatGPT which narration points to time.
4. Listen to the audio and manually record the actual timestamps.
5. Ask ChatGPT to combine the exact dialogue, verified timestamps and visual instructions into the final production brief.
6. Give the completed brief to Codex to create the synchronized visuals.

This is a manual reference for the preparation process. The [existing Approach 2 workflow](WORKFLOW.md) provides the technical production rules.
