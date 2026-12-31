# Your guide to making a video

Start here. This guide explains the project in everyday language. You do not need to write code or repeat the project's rules in every prompt.

## How the video is made

**Choose the topic → prepare the script → create narration audio → use your chosen approach → get the finished MP4 → publish it yourself.**

You decide what the video says and how you want it to feel. You create the narration outside Codex using your chosen tool, such as Clipchamp or ElevenLabs. Codex builds animated graphics using Remotion, the tool that turns animation code into a video file. Approach 1 uses the supplied narration audio. Approach 2 supports visuals-only production or an explicitly requested composition containing the supplied original narration. No camera or presenter recording is needed.

The difference between the two approaches is **who supplies the animation timings**.

| Question | Approach 1: audio first | Approach 2: verified timeline |
| --- | --- | --- |
| What do I provide? | Approved script, original audio and visual guidance | Final dialogue, visual instructions and timings I checked myself; audio only when designated for a narrated composition |
| Who works out the timing? | Codex uses the audio and permitted analysis | You listen and supply the scene and animation timings |
| Is transcription used? | Only when needed and permitted, or explicitly required | Never |
| Is audio used to generate the visuals? | Yes, to determine duration and synchronization as needed | Visual timing comes entirely from your verified brief. Audio is unnecessary for visuals-only production |
| How does checking work? | Preview, appropriate visual checks and your final approval | A few necessary technical checks and representative frames; no added review cycle |
| When is the MP4 made? | After you approve the final composition and request rendering | When you explicitly request production and export from the verified brief |
| Short selection command | Follow first approach | Follow second approach |

Read the guide for the approach you want:

- [Approach 1: what you do and what Codex does](approaches/01-audio-transcription/HUMAN_WORKFLOW_GUIDE.md).
- [Approach 2: what you do and what Codex does](approaches/02-verified-timeline/HUMAN_WORKFLOW_GUIDE.md).

Choose Approach 1 when you want Codex to work out the timing using your recording. Choose Approach 2 when you want to control the visual timing yourself and provide the completed timed script. Approach 1 is the default when no approach has been selected or recognized. A saved video choice continues to apply in later sessions, and the Approach 2 final-script request also selects that approach automatically. Saying an approach name alone does not identify a new video or request an export.

## Starting a new video or a new chat

You do not need to keep the old chat. The project files hold the instructions that Codex needs, provided you open the same workspace in the new chat and the files still exist. Your previous chat may hold details that were never saved, so record important video-specific decisions in the video's `instructions.md`.

For a new video, set up its folder and video-specific choices once. For example:

> Create a new long-form video folder for my topic. Use Approach 2, a light theme, my chosen accent colors and typography, and the following part list. Save these choices in the video's instructions. For now, only prepare the folders and configuration.

During setup, provide the topic, format, design direction, language, resolution/FPS if different from the defaults, part names if applicable, resource permissions, selected approach and whether the output uses narration or visuals only. Codex can organize those choices into the existing project structure. You can keep different design choices for different videos.

For an existing video, open its project workspace, identify the video or part and give Codex the required inputs. Approach 1 needs the approved script, visual guidance and actual narration audio. For Approach 2, provide the final script with verified timestamps, dialogue and visual actions, and say:

> This is the final script and proceed with visuals generation with this script.

This automatically selects Approach 2 and starts visual-source production under the saved video settings. If the target video or part is not identifiable from the document or request, specify its name. Add an explicit export instruction when you want an MP4. For Approach 1, the separate final-composition approval remains part of the process.

You only need to provide video-specific decisions or new production inputs. Common layout, animation, audio, quality and workflow instructions live in the project files and apply automatically. If a new chat cannot access this workspace, those files need to be made available to it.

## What you prepare for either approach

1. **Topic and purpose:** What should viewers understand? Who is the audience?
2. **Format:** A vertical Short or a horizontal long-form video.
3. **Script and visual ideas:** The exact spoken words, divided into manageable sections, and what you want the viewer to see. ChatGPT or Codex can help prepare this text; you approve it.
4. **Original narration:** Generate and save the audio yourself. For Approach 1, supply the audio to Codex. For Approach 2 visuals-only work, use the recording yourself to measure the timestamps and supply only the final brief; provide original audio explicitly if requesting a narrated composition.
5. **Design choices and resources:** Tell Codex about any desired style, text language, captions and files it may use. External pictures, music and logos are optional. Say whether shared project assets/components may be reused. If you supply no external assets, permitted programmatic shapes and diagrams can explain the topic.

Approach 2 also needs your verified timing notes. Its guide explains them.

You can describe your choices in normal language and ask Codex to organize them into the relevant template. Answer only the missing essentials. You do not need to maintain code, generated timing files or technical tracking records yourself.

## Where your files go

New videos normally use:

```text
videos/<topic>/short-video/
```

or:

```text
videos/<topic>/long-form-video/
```

Inside that video folder:

| File or folder | Meaning |
| --- | --- |
| instructions.md | Your video choices, selected approach, creative guidance and resource permissions |
| script.md | Your narration script when used as a production input; personal archives can be excluded in the video's instructions |
| parts/ | Separate logical sections and their inputs, when used |
| production-brief.md | Approach 2's complete scene, timing and animation instructions |
| assets/ | Optional provided resources that you allow Codex to use |
| output/ | Preview files and explicitly requested finished MP4s |

When audio is a production input, keep it at its supplied location and tell Codex its exact filename. The selected approach determines whether you use section/scene clips or one continuous recording. You can also keep personal script or audio archives in the video folders and mark them as excluded from production in the video instructions. Existing older videos keep their current folders.

## Which rules apply automatically?

You do **not** need to say “follow global standards.” Within this project, selecting an approach automatically brings in the shared rules, that approach's rules and your video's instructions.

| Document | What it means for you |
| --- | --- |
| Root AGENTS.md | Tells Codex which approach to follow and what it may change |
| Root WORKFLOW.md | Keeps the shared folder and technical conventions |
| Root VIDEO_GENERATION_PROMPT_GUIDE.md | Holds common video/design choices and links to prompts |
| Root VIDEO_PRODUCTION_STANDARDS.md | Keeps text readable, layouts balanced and graphics clear |
| The same filenames inside your approach folder | Explain that approach's production steps, timing rules, prompts and checks |

You normally read these human guides and use the short prompts. Codex reads the technical instructions. In another chat without project access, attach or paste the relevant rules/templates as well as your inputs.

## The visual quality rules shared by both approaches

Both approaches use the same visual design requirements from [the shared production standards](VIDEO_PRODUCTION_STANDARDS.md). These apply regardless of the video's theme or length.

| Area | What Codex follows |
| --- | --- |
| Layout | Use measured component boundaries, balanced spacing and alignment. Keep cards, text and icons inside the intended layout and safe margins. |
| Titles | Put visible scene titles at the top-left, with consistent margins and left-alignment even when titles wrap. Show titles when useful. |
| Text | Use consistent, legible fonts with the correct language and code glyphs. Keep labels concise and readable at the final size and on mobile. |
| Colors | Apply the video's semantic colors and maintain contrast. Aim for 4.5:1 for normal text and 3:1 for large text and meaningful graphics. |
| Overlap and clipping | Prevent unintended collisions, hidden text, overlapping cards, clipped labels or off-screen graphics, including during movement. Route arrows without obscuring content. |
| Animation | Use meaningful progressive reveals, clear focal points and smooth deterministic motion synchronized to narration or verified timing. Reflow or stage content when space is limited. |
| Presentation | Avoid persistent playback counters, progress bars, branding strips, footers and internal scene numbers by default. Use contextual explanations when needed. |
| Reuse | Reuse permitted components and assets. Keep the video-specific theme consistent across parts and preserve previously completed work. |

The two approaches differ in the amount and type of checking, as explained in their own guides. These are shared requirements for the output, including visuals-only video.

## Tools and where to change the rules later

The project uses its installed Remotion, React, TypeScript, CSS and SVG stack to build and render animations. Permitted Lucide icons and reusable components can be used. Local FFprobe reads media information when audio is an authorized input, and optional Whisper transcription belongs to Approach 1 only. The user manages script preparation, narration generation, external resources and publishing manually. Read [DEPENDENCIES.md](DEPENDENCIES.md) for the actual installed software.

If you want to update the project's behavior later, use this map to find the instruction that owns it. These human-readable guides describe those rules for reference.

| What you want to change | Where the production rule belongs |
| --- | --- |
| A common rule for all videos or approach selection | [AGENTS.md](AGENTS.md) |
| Folder organization and shared technical workflow | [WORKFLOW.md](WORKFLOW.md) |
| Common title placement, readability, overlap, spacing or animation standards | [VIDEO_PRODUCTION_STANDARDS.md](VIDEO_PRODUCTION_STANDARDS.md) |
| Default shared settings and prompt configuration | [VIDEO_GENERATION_PROMPT_GUIDE.md](VIDEO_GENERATION_PROMPT_GUIDE.md) |
| Approach 1 timing, audio, previews and approval | [Approach 1 instructions and workflow](approaches/01-audio-transcription/AGENTS.md), [workflow](approaches/01-audio-transcription/WORKFLOW.md) |
| Approach 2 timing, final-script processing, audio and approvals | [Approach 2 instructions and workflow](approaches/02-verified-timeline/AGENTS.md), [workflow](approaches/02-verified-timeline/WORKFLOW.md) |
| Amount and type of visual checks in one approach | [Approach 1 standards](approaches/01-audio-transcription/VIDEO_PRODUCTION_STANDARDS.md) or [Approach 2 standards](approaches/02-verified-timeline/VIDEO_PRODUCTION_STANDARDS.md) |
| Theme, typography, accent colors or other choices for one video | That video's `instructions.md`, optional local `AGENTS.md` and shared theme configuration |
| The actual software versions used | [DEPENDENCIES.md](DEPENDENCIES.md) |

Make changes to the operational instructions only when you intend to change production behavior. Editing a human-readable guide is a documentation change.

## Defaults and finished output

Shorts default to 1080 × 1920. Long-form defaults to 1920 × 1080. Both default to 30 frames per second and MP4/H.264. You can request different settings. The script and selected approach determine the real duration; planning estimates are not fixed limits.

Codex preserves your original narration and existing work. You explicitly request the export, and Codex saves it to a named, versioned path in the video's output folder. You upload the finished video to YouTube manually.

This guide explains the existing rules. The root and selected approach's agent/workflow documents remain the operational instructions.
