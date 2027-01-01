# Global script, SEO and content discoverability guidelines

## Copy-ready script generation prompt

**Give me the complete video narration script on {topic} in {language}, following all the Enjoy Programming script, SEO, retention and channel identity instructions in this document.**

Copy this entire Markdown file into your preferred AI chat and replace only `{topic}` and `{language}` in the request above. Treat the substituted topic and language as the requested video content and spoken language. Optional details (format, target duration, audience, instructor name or playlist context) may be supplied when available. Otherwise infer a sensible audience and level from the topic, use a long-form educational script of approximately 5–8 minutes unless the topic or supplied context indicates another format, and allow suitable course/episode length when applicable. Any duration is a planning estimate.

If this is a course episode and a course context block is appended, use it as background for the requested topic. Preserve course order, approved prior coverage, technical terminology, instructor, language and examples. Build naturally on prior lessons, give a brief recap only where needed, avoid repeating entire explanations, and bridge to the following planned episode when known. The context guides the script and is never spoken narration. Follow the new episode's topic and search intent. After approval, refresh the course context separately using `COURSE_CONTEXT_GUIDELINES.md`.

Return only a concise keyword plan (primary keyword, 5–10 supporting keywords and search intent) followed by a complete, copy-ready narration script in the requested language, with the AI instructor introduction, points preview, subscription tagline and closing sign-off described below. Keep the planning notes and headings separate from the spoken text. If an instructor name is unavailable, retain the name placeholder in the draft so the user can fill it during review without delaying script generation. Keep the spoken narration natural and suitable for external text-to-speech. Generate the script even when no other project context is available. The keyword plan and narration are the complete deliverables for this script-generation request.

These guidelines apply to future Enjoy Programming scripts for Shorts, long-form videos and course episodes under either production approach. Apply them during script preparation, before the user approves the script and generates narration. Follow the video's language, creative direction and selected approach. Preserve finalized dialogue, original audio and verified timings during visual production. SEO changes to an already approved script require a separate script revision request.

## Keyword planning

- Identify one primary keyword for each video.
- Identify 5–10 relevant supporting keywords and the target audience's primary search intent.
- Maintain topical consistency across the playlist or course, while giving each episode a clear search intent.
- Keep the keyword plan with the script's planning notes, separate from copy-ready narration. Record the primary keyword, supporting keywords and search intent together. Reuse this exact plan when preparing the title, description, tags and thumbnail. Base it on the topic and audience; use actual search data when available and do not invent keyword-volume or ranking claims.

## Narration optimization

- Naturally introduce the primary keyword within the first 5–15 seconds whenever appropriate.
- Include relevant supporting keywords throughout the explanation, using natural phrasing.
- Clearly pronounce important English technical terms. For Hindi videos, use natural Hindi narration with English technical terminology; honor a different explicitly requested narration language.
- Avoid keyword stuffing and unnecessary repetition. Prioritize educational value, clarity and technical accuracy.

## Scene-ready narration for SubStamper

- Write each sentence as one clear, self-contained visual beat that can be illustrated with a relevant scene or animation. Keep sentences concise and natural, with one main concept, action or explanation per sentence.
- Split long sentences containing multiple ideas, examples, actions or unrelated clauses into separate complete sentences. Preserve natural narration flow and avoid fragments or unnecessary repetition.
- Place each complete spoken sentence on its own line with natural sentence-ending punctuation. Keep the narration copy-ready for manual audio generation and subsequent sentence-level timestamping in SubStamper. The same sentences will later be paired with verified SRT timestamps and visual guidance. Do not include scene labels, timestamps or animation directions within the narration.

## Audience retention and channel identity

- Begin with an engaging hook, question or problem and establish the video's purpose early.
- Introduce the AI instructor by name near the beginning, briefly preview the points covered and include the channel's subscription tagline in the same introduction. Use the configured instructor name; keep the placeholder in a draft if the name is unavailable and resolve it before finalizing the spoken script.
- Suggested opening pattern (adapt surrounding phrasing to the narration language and format):

  > Hii, I am {instructor name}, an AI instructor. Today in this video, we will discuss {brief list of points}. Subscribe to the Enjoy Programming channel to learn and grow.

- Avoid lengthy generic introductions. Keep the hook, instructor introduction, preview and subscription message concise, especially in Shorts.
- Maintain a logical progression between concepts. Use practical examples and visual explanations.
- For an episode in a series, naturally transition to the next relevant episode. For a standalone video, recommend a relevant next topic where available.
- End the completed video's script with the channel sign-off:

  > Thanks for watching the video. Subscribe the Enjoy Programming channel to learn and grow. And let's meet in the next video, b bye.

Include the opening and closing in the spoken narration before approval and external audio generation. When a single video is produced in internal parts, place them at the beginning and end of the complete video; separately published episodes each receive their own opening and closing.
