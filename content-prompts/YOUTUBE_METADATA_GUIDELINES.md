# YouTube upload metadata and SEO guidelines

## Copy-ready metadata generation prompt

After approving your narration script, copy this entire document into the same AI chat where the script and keyword plan were generated. In a new chat, supply the finalized script and its original keyword plan. Include the playlist/episode context and verified final timeline if available.

> Using my finalized Enjoy Programming video script and its original SEO keyword plan, generate the YouTube upload metadata only: an SEO-friendly title, description, relevant tags, up to three hashtags, playlist association, suggested pinned comment, next-episode recommendation, accurate chapters and verified SRT subtitles where timing evidence is available. Reuse the script's primary keyword, relevant supporting keywords and search intent. Match the actual topic, audience, language and educational content. Follow the rules below.

Return only the original keyword plan and upload metadata. The approved script is a source for this task. Thumbnail creation is a separate request using `YOUTUBE_THUMBNAIL_GUIDELINES.md`.

## Keyword alignment

- **Title:** Use the primary keyword naturally near the beginning whenever practical. Make the topic and learning outcome clear and appealing. Use supporting terms only where they strengthen the intended search intent.
- **Description:** Introduce the primary keyword and educational value in the opening sentences. Mention relevant supporting keywords naturally while summarizing concepts actually explained. Use the video's language and accurate technical terminology.
- **Tags:** Provide a copy-ready comma-separated list using the primary keyword, relevant supporting keywords and close synonyms or language variations matching the script. Avoid unrelated trending terms and repetitive variations.
- **Hashtags:** Use up to three relevant hashtags from the same topic and keyword plan.
- **Consistency:** Compare the title, description and tags with the finalized narration and original keyword plan. Choose relevant subsets and natural variations for each element. Maintain the same primary topic, search intent, audience promise and playlist context. Avoid keyword stuffing, misleading claims and unsupported search statistics.

## Upload metadata deliverables

For every completed publishable video, prepare the upload metadata from the approved script, actual topic and relevant playlist context. Save text metadata as `youtube-metadata.md` and verified subtitles as `subtitles.srt` in the corresponding video or separately published episode folder. An internal part-only production request does not imply full-video completion.

Include the original primary keyword, 5–10 supporting keywords and target search intent, followed by:

1. SEO-friendly video title.
2. Video description.
3. Relevant video tags (comma-separated).
4. Up to three relevant hashtags.
5. Accurate video chapters based on the final timeline, where applicable.
6. Playlist title or association.
7. Verified SRT subtitles using exact approved dialogue and verified cue intervals.
8. Suggested pinned comment.
9. Relevant next-episode recommendation.

Chapter starts and subtitle intervals must use verified timing evidence permitted by the selected production approach. For Approach 2, use the user-supplied verified scene/beat dialogue and timestamps, with cumulative offsets for the completed video. Do not transcribe or inspect speech to obtain missing times. Where accurate chapter or SRT timing is unavailable, identify missing verified inputs and leave the affected item pending. Apply the same evidence requirement to Approach 1 within its existing analysis permissions. The SRT sidecar is separate from burned-in captions, which remain video-specific.

The user publishes manually. Generate the thumbnail separately using the finalized script, original keyword plan and selected YouTube title.
