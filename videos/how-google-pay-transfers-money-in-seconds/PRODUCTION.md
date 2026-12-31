# Google Pay explainer: production notes

## Inputs and authorization

The user requested the complete implementation, quality checks and final MP4 rendering for this video. That request authorizes this production phase and final rendering, superseding the initial setup-only stop and preview approval gate for this run. It does not authorize publishing.

Actual input locations are `assets/instructions.md`, `assets/script.md` and `voiceover.m4a`. The first two are instruction/text sources only; no visual assets from assets/, branding/ or styles/ are imported. No external visual or font resources are used.

Original narration: AAC stereo, 48 kHz, 441.395 seconds. SHA-256:

`98321bf3def2d9dedbcf5cf1e96de67f73ae7c365fa860ba889049b9ad6f8c34`

The composition uses the original M4A through a byte-identical local serving copy in `.cache/public/google-pay/`. A separate 16-bit PCM, 16 kHz mono WAV under analysis/ exists only for transcription. Narration content, speed, pitch and voice are unchanged. No additional audio is generated.

## Reusable transcription setup

`scripts/transcribe.mjs` accepts an existing M4A, MP3 or WAV path. It uses the installed @remotion/install-whisper-cpp 4.0.549 integration, Whisper.cpp 1.5.5 Windows binaries and the multilingual small model. Translation is disabled; language is Hindi. Greedy phrase decoding uses one beam/best-of-one and eight CPU threads. The initial beam-search run was stopped because of slow CPU processing; the final transcription uses the faster configuration.

Executables are cached under tools/whisper, the 487,601,967-byte model under tools/models. No Python runtime is needed. Native processing/browser execution requires an unsandboxed approved tool invocation on this machine. Git ignores model files, executables, generated WAVs, caches and output.

```powershell
npm run audio:transcribe -- videos/how-google-pay-transfers-money-in-seconds/voiceover.m4a
npm run video:timeline
npm run video:prepare
npm run typecheck
npm run studio
npm run video:qa
# Final render is authorized for this video by the user's full-production request.
npm run video:render
npm run video:validate
```

The video-prefixed scripts target this video. The audio utility supports other video directories. Existing transcription is reused only for the same source hash. Final rendering refuses to overwrite an existing MP4.

## Synchronization approach and precision

Whisper's actual timestamped speech segments are matched monotonically to the complete approved script using phonetic-normalized character alignment. This handles Devanagari, Romanized Hindi and English technical terms. The original script remains authoritative for content and values; raw ASR includes recognition errors in numbers and terms such as idempotency. It is not treated as an alternative narration script.

`transcription.json` preserves the model output. `timeline.json` records every scene, narration paragraph, named concept cue, frame range and transition. `analysis/alignment-review.txt` makes the paragraph boundaries readable; reviewed adjustments are preserved in `analysis/alignment-overrides.json` when necessary.

Timing is approximate at phrase level, not independently verified word-level forced alignment. Concept cues inherit the timestamp of the actual ASR phrase containing the aligned concept. Scene frames round narration boundaries at 30 FPS. Total duration rounds up to 13,242 frames / 441.4 seconds, adding only 0.005 seconds to the source duration.

## Visual implementation

All eleven scenes use the supplied navy fintech palette, system sans-serif/monospace fonts, Lucide outline icons and programmatic UI/SVG/CSS. Video-specific theme, graphics, animation primitives and scenes live in this directory. No shared styles are imported.

Reusable primitives include spring card entrances, text/term reveals, masked PINs, animated currency counters, semantic status badges, progress indicators, pulsing nodes, directional connectors/data packets, checklists, short scene fades and camera transforms. Higher-level visuals include mobile payment screens, banking/network/database nodes, transaction data, routing architecture, ledgers, duplicate transaction handling, pending/status/reversal outcomes, netting, server load distribution and a typography-based outro.

Hypothetical failure scenarios reset balances and are identified separately. The duplicate request keeps TXN_001 and applies one ₹500 financial effect. Netting uses ₹1,00,000 − ₹70,000 = ₹30,000. Pending does not assert a known failure or guarantee an immediate reversal. Security visuals never expose actual PIN digits or show plaintext credentials.

## Technical references

- [NPCI UPI product information and FAQ](https://www.npci.org.in/product/upi?sort=date_desc): UPI payment context and bank participation.
- [Google Pay sending money](https://support.google.com/pay/india/answer/7296045?hl=en-IN): linked bank account, recipient identification and UPI PIN authorization.
- [Google Pay receiving money](https://support.google.com/pay/india/answer/7296412): receiving into the selected linked account.
- [NPCI settlement process](https://www.npci.org.in/uploads/UPI_Settlement_Process_256f73e1df.pdf): clearing/settlement responsibilities and member settlement accounts.
- [Remotion Whisper installation](https://www.remotion.dev/docs/install-whisper-cpp/install-whisper-cpp) and [transcription](https://www.remotion.dev/docs/install-whisper-cpp/transcribe): compatible Windows setup and input format.

All API data, routing, netting, idempotency and scaling illustrations are simplified educational examples; they do not disclose Google's or NPCI's internal implementation. No fixed reversal timeline or fabricated performance statistic is asserted.

## Validation artifacts

Production checks are saved in analysis/: source audio metadata, composition metadata, alignment review, QA frame manifest and validation.json. Dialogue-level still previews are saved in output/qa. Final media validation checks the original source hash, continuous timeline coverage, all 77 script paragraphs, H.264 video at 1920 x 1080 / 30 FPS, narration track, duration and full-file decoding.

The final MP4 path is `output/how-google-pay-transfers-money-in-seconds.mp4`.

## Completed delivery and checks

Final rendering and verification completed on 2026-12-09 (Asia/Calcutta).

| Property | Verified result |
| --- | --- |
| Video duration | 441.400 seconds / 7:21.4 |
| Container duration | 441.408 seconds, including AAC frame padding |
| Resolution / frame rate | 1920 x 1080 / 30 FPS |
| Video codec / frames | H.264, yuv420p / 13,242 frames |
| Audio | AAC, 48 kHz, stereo; 441.408 seconds |
| File size | 41,153,487 bytes (about 41.2 MB) |
| Scenes / cues | 11 scenes / 99 animation cues covering all 77 script paragraphs |
| Original narration | SHA-256 unchanged |
| TypeScript | Passed `npm run typecheck` |
| Preview checks | 77 dialogue-level frames, targeted revised frames and four frames extracted from the final MP4 inspected |
| Full decoding | Complete final MP4 decoded without FFmpeg errors |
| Audio correspondence | Source/rendered waveform correlation above 0.99999 at 0.5, 220 and 440 seconds; zero detected lag in those sampled windows |
| Source reproducibility | Frozen visual-source hashes and render settings recorded in analysis/render-settings.json and verified unchanged |
| External visuals/shared styles/TTS | None used |

The validation record is `analysis/validation.json`; final encoded preview frames are `output/final-preview-*.png`. The implementation uses Remotion/CLI/Whisper integration 4.0.549, React/React DOM 19.3.1, Lucide React 1.89.0 and TypeScript 5.9.3. Project-local media tools report FFmpeg/FFprobe n7.1.

The final quality pass corrected ledger/caption overlap, compacted server cards, separated the status-lookup panel from banking nodes, progressively revealed the two-bank hook and settlement explanation, and added moving packets to the address analogy. An earlier incomplete render was stopped; the delivered MP4 comes from the corrected composition. No existing final MP4 was overwritten.

Remaining limitation: synchronization is approximate at phrase level, with recognition-related uncertainty of several seconds in some later banking/settlement passages. It is not a human-verified, word-accurate alignment. See analysis/alignment-notes.md for accepted adjustments and rejected cropped ASR checks. A local Studio server was compiled, but interactive browser access could not be verified from the available browser surface; composition review used rendered frames and final MP4 extracts. No publishing was performed.
