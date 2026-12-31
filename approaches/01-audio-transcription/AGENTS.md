# Approach 1 agent instructions

Apply only when Approach 1 is selected, or no approach has been selected and the project default is used. This directory name does not make transcription mandatory.

Read [instructions.md](instructions.md), root [AGENTS.md](../../AGENTS.md), [WORKFLOW.md](WORKFLOW.md) and [production standards](VIDEO_PRODUCTION_STANDARDS.md), then the relevant video and part instructions. Do not import Approach 2's timing policy into this workflow.

Use supplied audio; measure duration or reuse valid metadata. Transcribe only when needed/permitted or explicitly required. Preserve the existing preview, proportional QA, review and explicit final-render approval boundaries. Preserve every original and historical project path.

## Responsibilities and approval gates

- The user manually prepares and approves scripts and scene guidance with ChatGPT, generates final narration in Microsoft Clipchamp, prepares external assets with Canva or suitable tools, and collects references.
- Codex analyzes approved inputs, plans timing, develops visuals and animations, composes scenes, synchronizes narration and prepares Remotion Studio previews.
- The user reviews previews and requests revisions. Render the final video only after explicit user approval of the final composition. The user publishes to YouTube manually.
- Do not integrate or automate external manual platforms, external asset generation services or publishing unless explicitly requested and approved. Additional libraries or technologies require a demonstrated need and user approval. Avoid unnecessary dependencies.


## Narration rules

- Use supplied original audio as narration. New videos default to separate manually generated audio for each logical part; a full-video voice-over is not mandatory. Measure only the selected part's actual duration, or reuse valid metadata, and use its audio start as local time zero. Full-audio legacy projects remain supported.
- Transcription is optional by default: use it only when synchronization needs it or video/part instructions explicitly require it. Otherwise use measured duration and appropriately labeled dialogue-based estimates. Reuse valid metadata/transcription keyed to the audio and relevant settings; transcribe only the necessary part. Do not repeatedly download the cached Whisper.cpp executable/model or reinstall dependencies. Do not claim exact phrase/word timing without verification. If transcription is disabled and requested accuracy cannot be achieved, report the conflict rather than silently transcribing.
- Validate the file and report missing, unreadable or invalid audio before video production. Ask for clarification if narration differs significantly from the approved script; do not silently rewrite either.
- Preserve original scripts, audio, assets and references. Never replace the original narration file.
- Analysis, transcription, timestamp extraction, conversion to a separate derived file and composition into video are permitted when required. Keep derived files distinguishable from originals.
- Never generate or replace narration, automate Clipchamp, integrate TTS services/APIs, or install TTS dependencies. Do not change narration speed, pitch, content or voice without explicit approval.


## Timing and delivery

Match durations to supplied audio, not planning estimates. A standalone part normally uses ceil(audioSeconds * fps); final assembly follows the local workflow cumulative policy. Preserve every spoken sample and document quantization/padding. Preview and revise before final composition approval. Final assembly/rendering remains a separate requested stage.
