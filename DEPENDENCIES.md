# Dependency inventory

Updated on 2026-12-09 (Asia/Calcutta) during authorized Google Pay video production. The user installed the initial packages, Lucide React and the Remotion Whisper.cpp integration. `npm ls --depth=0` verifies all nine direct packages below. A real npm-generated package-lock.json is present. Remotion's version checker reports matching 4.0.549 versions throughout its package family.

Documentation policy update (2026-12-10): these installed-version observations remain the recorded inventory, not a new installation check. New videos follow the part-wise process in [WORKFLOW.md](WORKFLOW.md); Whisper is optional unless synchronization needs it or the specific instructions require it. Duration-only inspection does not require transcription. No dependencies, binaries or models were installed/downloaded for this documentation update.

Status meanings: **Installed** means verified by a command; **Not Installed** means absent from the local dependency tree or unavailable through the stated executable check; **Unverified** means no usable version/status evidence. PATH checks cannot rule out software stored elsewhere. Versions below concern direct dependencies; exact transitive versions will be recorded by a real npm-generated lockfile after approval.

## 1. System requirements

| Software | Purpose/category | Required or recommended version | Actual version | Status | Mandatory? | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| Node.js | JavaScript runtime/system | Project baseline 22.x, >=22.16.0 | 22.16.0 | Installed | Yes | `node --version` |
| npm | Package and script management/system | 10.x; selected 10.9.2 | 10.9.2 | Installed | Yes | `npm --version` |
| Windows host | Local production environment/system | Windows supported by selected Remotion release | Microsoft Windows 10.0.26300 | Verified using PowerShell | Yes, or another supported OS | `$PSVersionTable.OS` |
| Remotion-compatible browser | Scene preview and browser-based rendering/runtime | Remotion-managed Chrome Headless Shell | 158.0.8127.2-remotion-v3 | Installed; QA frames and complete final render passed | Yes for preview/render | `node -e 'require("@remotion/renderer").ensureBrowser().then(console.log)'` |

Remotion documents Node >=16; this project targets the detected Node 22/npm 10 environment. The stricter engines range is a project baseline. Browser/native tools require execution outside this environment's sandbox; bundled FFprobe successfully inspected the supplied AAC/M4A and bundled FFmpeg created the separate transcription WAV.

## 2. Core npm dependencies

| Package | Purpose/category | Selected exact version | Actual installed version | Status | Mandatory? | Verification after installation |
| --- | --- | --- | --- | --- | --- | --- |
| remotion | Composition primitives and deterministic animation/core | 4.0.549 | 4.0.549 | Installed | Yes | `npm ls remotion --depth=0` |
| react | Declarative visual components/core | 19.3.1 | 19.3.1 | Installed | Yes | `npm ls react --depth=0` |
| react-dom | React DOM rendering/core | 19.3.1 | 19.3.1 | Installed | Yes | `npm ls react-dom --depth=0` |
| lucide-react | Programmatic outline icons/core visuals | Manifest ^1.89.0; lockfile resolves 1.89.0 | 1.89.0 | Installed; referenced exports checked | Required by existing Google Pay implementation; future videos use it when selected | `npm ls lucide-react --depth=0` |
| @remotion/install-whisper-cpp | Reusable local transcription integration/audio analysis | 4.0.549 | 4.0.549 | Installed | Optional for future parts; use only when necessary/permitted or explicitly required | `npm ls @remotion/install-whisper-cpp --depth=0` |

## 3. Development dependencies

| Package | Purpose/category | Selected exact version | Actual installed version | Status | Mandatory? | Verification after installation |
| --- | --- | --- | --- | --- | --- | --- |
| @remotion/cli | Studio, composition discovery and local rendering/development tooling | 4.0.549 | 4.0.549 | Installed | Yes for this CLI workflow | `npm ls @remotion/cli --depth=0` |
| typescript | Static type checking/development | 5.9.3 | 5.9.3 | Installed | Yes | `npm ls typescript --depth=0` |
| @types/react | React TypeScript declarations/development | 19.3.3 | 19.3.3 | Installed | Yes | `npm ls @types/react --depth=0` |
| @types/react-dom | React DOM TypeScript declarations/development | 19.3.0 | 19.3.0 | Installed | Yes | `npm ls @types/react-dom --depth=0` |

### Compatibility evidence and selection

Read-only official npm registry metadata verified all selected releases and these constraints:

- remotion and @remotion/cli 4.0.549 accept react/react-dom >=16.8.0. All Remotion packages must resolve to matching exact versions.
- react-dom 19.3.1 requires react ^19.3.1; both are pinned to 19.3.1.
- @types/react-dom 19.3.0 requires @types/react ^19.3.0, satisfied by 19.3.3. @types/react 19.3.3 declares TypeScript 5.6 as its type baseline.
- TypeScript 5.9.3 requires Node >=14.17, satisfied by 22.16.0. It is deliberately selected over registry latest 7.0.2: Remotion's official example also uses 5.9.3, avoiding a premature compiler major upgrade.
- @remotion/cli includes Studio, bundler, renderer and media utilities transitively. No separate direct renderer/player dependency is needed for the initial CLI workflow. Its Whisper WebGPU peer is optional and is not declared here.
- Installed versions and package alignment are verified. Video compilation, representative frame checks and final media validation are recorded in the video's analysis directory during production.

Official sources:

- [Remotion system requirements](https://www.remotion.dev/docs/)
- [Remotion React 19 support](https://www.remotion.dev/docs/react-19)
- [Remotion version matching](https://www.remotion.dev/docs/version-mismatch)
- [Remotion official example manifest](https://github.com/remotion-dev/remotion/blob/main/packages/example/package.json)
- [remotion 4.0.549 metadata](https://registry.npmjs.org/remotion/4.0.549), [CLI metadata](https://registry.npmjs.org/@remotion/cli/4.0.549)
- [React metadata](https://registry.npmjs.org/react/19.3.1), [React DOM metadata](https://registry.npmjs.org/react-dom/19.3.1)
- [TypeScript metadata](https://registry.npmjs.org/typescript/5.9.3), [React types metadata](https://registry.npmjs.org/@types/react/19.3.3), [React DOM types metadata](https://registry.npmjs.org/@types/react-dom/19.3.0)

## 4. Optional external tools

| Tool | Purpose/category | Recommended version | Actual installed version | Status | Mandatory? | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| FFmpeg | Separate conversion and media processing/external | Select a compatible stable version only if needed | Unavailable | Not Installed on PATH | Optional standalone tool | `ffmpeg -version` |
| FFprobe | Detailed media duration/stream inspection/external | Match the selected FFmpeg distribution | Unavailable | Not Installed on PATH | Optional standalone tool | `ffprobe -version` |
| Python | Local analysis or Python-based transcription/external | Select after choosing an analysis/transcription implementation | No runtime found | Not Installed; `py` launcher exists but reports no installed Python | Optional | `python --version`; `py -0p` |
| Whisper.cpp | Transcription and timestamp extraction/external | 1.5.5 Windows binary through Remotion integration; multilingual small model | 1.5.5; small model 487,601,967 bytes | Configured under tools/whisper and tools/models | Optional for future parts; the legacy Google Pay instructions required it | `tools/whisper/main.exe --help`; `npm run audio:transcribe -- <audio-path>` |
| ChatGPT | Manual script and guidance preparation/external platform | Hosted; no local package required | Unverified | Account/access Unverified | Manual workflow platform | User verifies access |
| Microsoft Clipchamp | Manual final TTS creation/external platform | User-selected available version | Unverified | Access Unverified | Manual workflow platform | User verifies access and supplies exported audio |
| Canva or suitable alternative | Manual external asset preparation/external platform | User-selected available version | Unverified | Access Unverified | Optional platform choice | User verifies access |

Remotion 4 provides working FFmpeg/FFprobe binaries through @remotion/compositor-win32-x64-msvc 4.0.549. Standalone PATH installations remain absent and are unnecessary for this video. See [Remotion renderer binary handling](https://www.remotion.dev/docs/renderer/render-frames). Python is not needed by the selected Whisper.cpp workflow. Tools/models, executables, temporary WAVs and caches are excluded from Git.

The project-local binaries report **FFmpeg n7.1** and **FFprobe n7.1**, verified with `-version` after the final render. Their installation status is Installed (bundled native tools, not standalone PATH tools). They are required by the implemented conversion/validation utilities. Commands: `./node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe -version` and the corresponding `ffprobe.exe -version`. The bundled build disables the default null-output video encoder, so the decode check explicitly selects rawvideo and PCM output codecs; it successfully decoded the complete final MP4.

## 5. Future dependencies, if required

No additional future package is currently needed. Add further packages only for a concrete need after user approval. TTS integrations are prohibited. CSS/SVG and Node-based utility scripts require no added libraries. No npm dependency was added by Codex during this production run; the user had already installed Lucide and the Whisper integration.

For a fresh checkout after approval, use `npm ci` with the existing lockfile. Use an approved `npm install` when dependency declarations must change. Verify `npm ls --depth=0` and the local Remotion version checker. Never hand-author lockfiles or use npx as a missing-package check.

## Approach selection and dependency scope

Documentation update (2026-12-14): [the approach registry](approaches/README.md) preserves audio-first Approach 1 and adds user-verified-timeline Approach 2. No dependencies, binaries, models or executable scripts were added or changed, and installed-version observations above were not reverified for this documentation-only task. Approach 2 must not invoke Whisper, `audio:transcribe`, or the Google Pay-specific analysis/validation pipeline. It uses cached duration metadata or bundled FFprobe and scoped render/media checks only, as specified in [its instructions](approaches/02-verified-timeline/instructions.md). Existing tooling limitations below remain unchanged; new compositions still require scoped implementation through the root registry.

## Existing scripts and part-wise workflow limitations

package.json defines `studio`, `compositions`, `typecheck` and generic `render`, plus `audio:transcribe`, `video:prepare`, `video:timeline`, `video:qa`, `video:render` and `video:validate`. The authorized development phase adds tsconfig.json, src/index.ts, composition registration and remotion.config.ts. The latter serves only staged audio from .cache/public, preserving original video inputs and avoiding recursive copying of output folders.

The video-prefixed commands and renderer's targeted/final-v2 modes currently target Google Pay. The root registry currently contains its composition. No generic part orchestrator, new part composition IDs or assembly command is implemented by the documentation update. Future scoped implementation must reuse the installed stack and existing root registry rather than assuming nonexistent commands or adding another framework.

Use bundled FFprobe or valid cached metadata for duration-only work. The current transcription script accepts M4A/MP3/WAV and couples duration probing, cached Whisper setup, conversion and transcription; it must not be called merely to measure a simple part. Reuse the cached executable/model and matching input-hash metadata. If setup is missing, obtain required installation/download approval before invoking an auto-setup path. Other audio formats require verification of actual pipeline support, not an unnecessary manual conversion requirement.

After final composition approval, a future render invocation is `npm run render -- <CompositionId> videos/<video-id>/output/<filename>.mp4`. Replace placeholders and quote paths if needed. The script selects H.264; frame rate, dimensions and audio-derived duration belong to the composition's per-video settings.

The initial four-file setup is complete. Existing production records remain under videos/how-google-pay-transfers-money-in-seconds/. Future topic/format/part conventions and cache/assembly rules are documented in WORKFLOW.md, and copy-ready requests are in [VIDEO_GENERATION_PROMPT_GUIDE.md](VIDEO_GENERATION_PROMPT_GUIDE.md). Existing videos and their complete-audio workflow do not require migration.
