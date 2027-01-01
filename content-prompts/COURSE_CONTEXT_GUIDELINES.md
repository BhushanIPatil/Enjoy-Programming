# Course continuity and next-episode context guidelines

## Copy-ready course context prompt

Copy this entire document into the AI chat used to plan the course or finalize the current episode. Supply the course name, syllabus or ordered topic list, and the approved script for the current episode if available. If an earlier course-context block exists, include it with the current script. In an ongoing chat the AI can use the context already supplied.

> Create or update a concise, self-contained course context block for my Enjoy Programming course. Preserve the course's overall learning goals, episode order, audience, narration language, instructor and teaching style. Summarize the concepts covered in approved episodes using their actual scripts, identify what the audience already knows, and clearly identify the next episode and its learning goals. Keep useful terminology, code conventions, examples, ongoing projects and prerequisite decisions consistent. Return one copy-ready Markdown context block that I can append to the script-generation prompt when I give it the next topic, even in a completely new AI chat. Follow the rules below.

## How to use

1. Before the first episode, provide the course syllabus or topic list if available. Generate an initial context block with the planned sequence, first episode and course-wide preferences. Label it as planned; no episodes have been completed yet unless you supply evidence.
2. Generate the current episode using the separate [script prompt](SCRIPT_SEO_GUIDELINES.md). Append the latest course context beneath the script prompt and replace its topic and language with the requested episode's topic and language.
3. Review and approve the episode script. Then use this course-context prompt in the same chat (or provide the previous context and approved script). Create an updated context reflecting the actual approved coverage and the upcoming episode.
4. Save the new context as `course-context.md` in the course/topic folder or keep a personal copy for manually pasting. Reuse only the latest context block and the next topic for subsequent script generation. If storing a purely personal file under the `manual-` naming convention, paste its contents yourself when needed.

## Course continuity rules

- Maintain the course title, purpose, target audience, assumed prior knowledge, instructor name, narration language, preferred technical vocabulary and teaching style.
- Maintain the ordered course outline, including episode numbers/titles and status. Preserve planned topics and identify changes only when supported by the user's instructions.
- Compactly summarize what approved episodes actually covered, including key definitions, examples, code patterns or decisions required later. Distinguish approved scripts from planned material and published status. Do not claim that a planned episode has been produced or published.
- Identify the requested next episode, its exact topic, learning objectives, dependencies on previous episodes, expected scope, and the following episode if known. Specify a short natural bridge from previous coverage and which concepts should receive only a recap, further explanation or be deferred.
- Keep course-wide terminology, visual/teaching identity, SEO topic and playlist continuity. Where helpful preserve the prior episode's primary SEO keyword and supporting topic themes, while allowing each new episode its own keyword plan and search intent.
- Keep the block concise and cumulative. Carry forward earlier information only as needed for upcoming episodes. Do not reproduce entire scripts, regenerate scripts, or create upload metadata or thumbnails in this task.
- Use only supplied course plans and approved script facts. Mark unknown values or future topics as pending. Do not invent past events, examples, user decisions or verified timing. Keep the latest block self-contained enough to work without chat history.

## Required copy-ready output

Return a single Markdown context block, with the following fields filled from the available information. This is planning context for the next script and is never part of spoken narration.

```markdown
## Course context — append to next script request

- Course / playlist:
- Course objective:
- Audience and prerequisites:
- Narration language:
- AI instructor name:
- Teaching style, technical terminology and recurring examples:
- Course-wide SEO topic and playlist focus:

### Ordered course outline
| Episode | Topic | Status |
| --- | --- | --- |
| [Number] | [Topic] | [Planned / Script approved / Produced / Published, if supplied] |

### Coverage so far
- [Approved episode, concepts covered, useful examples/definitions and relevant decisions]

### Next episode
- Episode number and topic:
- Learning objectives:
- Previous concepts to build on:
- Brief recap or transition:
- New concepts and examples to introduce:
- Topics to defer or avoid repeating:
- Next episode after this (if known):

### Additional confirmed continuity notes
- [Pending questions or important course decisions, if any]
```

Use this block with the script prompt for the next episode. After approving that episode, update the block again using this same file.
