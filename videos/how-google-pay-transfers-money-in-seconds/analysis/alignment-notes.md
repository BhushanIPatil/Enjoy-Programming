# Alignment review

The full-file multilingual small transcription is the timing evidence used for the final timeline. All 77 approved script paragraphs are matched in order. Raw recognition sometimes outputs Romanized Hindi, mistranscribes amounts and drops words. The approved script supplies all visible text/concepts and financial values.

Paragraph 40 was moved to 225.4 seconds, the full-file ASR phrase introducing the updated balances. The character matcher had attached its short Hindi prefix to the preceding credit phrase at 223.4 seconds. This correction also leaves the receiver credit animation time to complete before the final balance comparison.

Opening amount, button, PIN, processing and success cues were separated using the initial higher-beam pass's short timestamped phrases. The amount cue was incorrectly matched to the paragraph start because Hindi number words differed from model recognition. UPI introduction and transaction-field cues use reviewed approximate positions within their recognized phrases so they reveal sequentially rather than simultaneously. These subphrase estimates are not claimed as forced word alignment.

Two cropped higher-beam checks were attempted for the balance and settlement passages. They produced inconsistent recognition, zero-length segments, hallucinated phrases or timestamps exceeding the crop duration. Those local rechecks are retained as diagnostic evidence, but are rejected as timing sources. They are not used to overwrite the global transcript or approved narration.

This is approximate phrase-level synchronization, not forced word alignment or a verified word-accurate transcript. Recognition-related phrase timing uncertainty remains, especially in the later banking/settlement explanation, and can be several seconds. The total audio duration and complete narration inclusion are verified separately. A future human listening pass can refine individual cues in timeline.json / alignment overrides without changing the original audio or rebuilding visual components.
