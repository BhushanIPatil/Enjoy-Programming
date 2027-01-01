# Blood Programming Course

Production approach: Approach 2 — verified timeline.

## Personal reference files

All filenames beginning with `manual-` are personal reference files in the course topic, format and part folders, including `manual-script.txt`, `manual-audio.mp3` and `manual-course-content.txt`. Follow the [course AGENTS.md](../AGENTS.md#personal-reference-files) and root [naming convention](../../../AGENTS.md#personal-reference-files--reserved-naming-convention). Exclude these files from all production purposes, including searches, continuity, technical content, planning and duration checks. Ordinary filenames remain available for production.

## Video information

- Format: long-form educational course, produced in consecutive parts for eventual assembly into a single video.
- Resolution: 1920 × 1080 (16:9).
- Frame rate: 30 FPS.
- Export format: MP4/H.264.
- Part order: 12 parts, `part-01` through `part-12`, in the order listed below.
- Primary on-screen language: English. Narration language, technical content and examples follow the supplied scripts. Use Hindi text where required.

## Course outline

| Part folder | Topic | Estimated duration |
| --- | --- | ---: |
| `part-01` | Introduction to Blood | 5 min |
| `part-02` | Why Blood was introduced | 8 min |
| `part-03` | Comparison with existing languages | 7 min |
| `part-04` | Architecture and compilation process | 5 min |
| `part-05` | Basic syntax and programming fundamentals | 12 min |
| `part-06` | Functions, collections, structs and enums | 10 min |
| `part-07` | Memory management and ownership | 12 min |
| `part-08` | Typed effects and error handling | 12 min |
| `part-09` | Concurrency and parallelism | 8 min |
| `part-10` | Testing and software verification | 8 min |
| `part-11` | Performance and benchmarking | 5 min |
| `part-12` | Real-world applications, limitations and future | 8 min |
| | **Total** | **100 min** |

These durations are planning estimates. Production timing will follow each part's user-verified narration timeline.

## Persistent visual direction

Use a clean, modern, professional light theme with blood-red accents, minimalist technical and educational motion graphics, generous whitespace and balanced layouts. Avoid unnecessary decoration, excessive gradients and heavy shadows. All 12 parts must look like sections of the same continuous course.

The shared [theme configuration](theme.ts) defines the source-of-truth palette, typography, safe margins, layout spacing, icon treatment and code syntax colors. Use it across all part implementations. Its type sizes, spacing and stroke widths are shared starting values, adjusted only where the content requires it while maintaining a consistent hierarchy and readability.

### Semantic palette

| Purpose | Color |
| --- | --- |
| Main background | `#F8FAFC` |
| Cards and surfaces | `#FFFFFF` |
| Primary accent – Blood Red | `#B91C1C` |
| Primary highlighted background | `#FEE2E2` |
| Primary text | `#111827` |
| Secondary text | `#64748B` |
| Technical information | `#2563EB` |
| Technical information background | `#DBEAFE` |
| Success and safety | `#16A34A` |
| Success background | `#DCFCE7` |
| Warnings | `#D97706` |
| Warning background | `#FEF3C7` |
| Advanced concepts | `#9333EA` |
| Advanced concepts background | `#F3E8FF` |
| Borders and connectors | `#E2E8F0` |

Preserve the semantic palette. For normal text on tinted surfaces and significant diagram connectors, use the corresponding higher-contrast colors defined in `theme.ts` as required by the shared contrast standards. Use semantic labels and icons alongside color for important state changes.

### Typography and on-screen content

| Element | Font |
| --- | --- |
| Main headings | Inter Bold (700) |
| Subheadings | Inter SemiBold (600) |
| General text | Inter Regular (400) |
| Code examples | JetBrains Mono |
| Hindi text when required | Noto Sans Devanagari |

Use concise English headings, standard programming terminology, short technical labels and clearly labeled diagrams and charts. Avoid repeating narration as on-screen paragraphs. Keep a consistent hierarchy and comfortable line spacing. Use the specified font stacks and verify actual font availability and glyph rendering during production; prefer the supplied or locally available requested fonts. Preserve consistent fallback families if necessary. Captions are off unless requested.

### Iconography and logos

Lucide React is the primary icon library. Use the shared [semantic icon registry](components/icons.ts) for consistent outlined icons, stroke widths, sizing and colors. Use official language, technology and organization logos where appropriate and permitted through supplied or authorized assets. Keep course branding consistent in intentional introductions and transitions. Custom course branding must never be presented as an official Blood logo.

The preferred icon for open source is `github`. The installed Lucide React version lacks that export, so the registry uses `git-fork` as an available semantic icon pending a permitted official GitHub logo asset. All other requested semantic icon mappings are provided directly in the registry.

### Technical visual language

- Keep architecture diagrams, flowcharts, animated code, memory allocation blocks, ownership and borrowing visuals, compiler flows, comparison tables, performance charts, state machines, concurrency and parallel execution diagrams, educational event timelines, feature cards, concept illustrations, chapter titles and section transitions stylistically consistent.
- Use consistent rounded corners, subtle borders, clear connectors and arrow styles, aligned layouts and shared spacing. Vary the composition to suit the concept and give technical illustrations priority.
- Use light-themed code blocks with JetBrains Mono and a shared syntax highlighting palette. Reveal lines progressively where useful, highlight the relevant code, and visualize execution, output, memory and data flows. Use technically accurate Blood syntax and clearly identify illustrative examples and verified execution results.
- Apply smooth, purposeful deterministic animations: consistent entrances and exits, progressive reveals, animated arrows and connectors, subtle active-state highlights, smooth transformations, comparisons and state changes. Motion should improve conceptual understanding and stay within the supplied timeline.
- Maintain clear hierarchy and consistent safe margins at 1920 × 1080 and 30 FPS. Apply the project's shared standards for top-left scene titles, balance, spacing, alignment, readability, contrast and collision prevention. Chapter introductions and section transitions use the same course identity and meaningful educational titles.
- Reuse the course's shared theme, semantic icon registry, permitted assets and reusable components across all parts, keeping component layouts, code blocks, animation patterns, branding and visual spacing consistent.

## Part organization and inputs

Each of the 12 numbered folders under `parts/` holds one independently developed portion of the course. For visual production, the user supplies:

- `production-brief.md` containing the user-verified scene durations, scene-relative timestamp intervals, exact spoken dialogue and animation guidance. The supplied verified timeline governs visual timing.

Use only the explicitly supplied Approach 2 production brief, verified timeline and authorized resources for visual production. Personal archives are excluded under the [personal reference files](#personal-reference-files) convention above.

Use the verified timeline alone for visual timing. Only treat ordinary audio files as production inputs if the user separately and explicitly designates them for narration.

Use the [Approach 2 production brief template](../../../approaches/02-verified-timeline/templates/production-brief.md) for the required timing fields. A timestamped narration script may serve as the brief when it contains the required information. Each part's brief starts at its own local time zero for production. Parts may contain multiple scenes.

The course-level `components/` directory is reserved for reusable course-specific React, SVG, CSS and Remotion components. `assets/` holds authorized course-wide resources; use part-local inputs for part-specific materials. `output/` holds explicitly requested, versioned rendered outputs for individual parts and eventual full-course assembly.

## Production settings

- Audio delivery: visuals-only by default. Files matching `manual-*` are personal archival material. If narration is explicitly designated for production in a future request, use the supplied clip or continuous-track mode under Approach 2.
- Audio transcription and speech analysis: disabled.
- Dialogue authority: exact user-supplied narration.
- Timing authority: user-verified scene durations and scene-relative beat intervals.
- Duration tolerance: 0.050 seconds per comparison, as defined by Approach 2.
- Validation: Approach 2 lightweight checks only.
- Resource permissions: independent course theme, Lucide React icons, SVG, React, CSS and course-specific programmatic visuals/components are permitted. Reuse compatible existing components and shared assets wherever appropriate and permitted for the course. Use supplied or authorized official logo assets. External asset downloads, image generation and new dependencies require explicit authorization. Shared component changes remain separately scoped.
- Audio: preserve original narration, including all samples, speed, pitch and voice. Use narration alone unless additional audio is supplied and authorized.
- Implementation: keep the existing root Remotion entry and composition registry; implement selected parts as independent components with local deterministic timelines.
- Scope: await the user's explicitly supplied visual production brief and verified timeline before producing visuals for any named part. Render individual parts or assemble/export the final course when explicitly requested.

Follow the [project workflow](../../../WORKFLOW.md), [shared production standards](../../../VIDEO_PRODUCTION_STANDARDS.md), and [Approach 2 instructions](../../../approaches/02-verified-timeline/instructions.md).
