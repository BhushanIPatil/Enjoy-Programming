# Approach 1: production standards and QA

Use root [shared visual design standards](../../VIDEO_PRODUCTION_STANDARDS.md) for layout, typography, contrast, titles, safe areas and motion. This file owns the audio-first visual QA process and checklist. Follow [the local workflow](WORKFLOW.md) and final-composition approval gate.

## 8. Mandatory visual QA and evidence

Successful TypeScript compilation, completed rendering, valid media properties or matching audio duration do **not** establish visual production quality. Automated checks supplement, rather than replace, visual inspection.

Apply the following process within the authorized part(s) and selected validation level in [WORKFLOW.md](WORKFLOW.md). Part-wise production changes the scope and amount of repeated evidence, not the quality standards. Reuse valid evidence for unchanged approved parts. Targeted maintenance checks affected states; final assembly checks integration points. Neither requires a new exhaustive whole-video review.

1. Before implementation, define per-video content bounds, spacing, typography roles, semantic colors, title decisions and purposeful visual states using this document. Do not copy presentation chrome from an older implementation.
2. Build a proportional preview-frame plan for new/changed scenes in the selected parts: relevant beginnings, middles and ends; new cards/statuses/labels; text and numeric changes; and critical entrance, exit, transition, camera and simultaneous-motion states. Standard validation covers every new scene's beginning/middle/end and critical states. Minimal targeted validation samples the relevant affected states; do not repeat unchanged approved scenes or render excessive near-identical frames. Include motion overshoot when it matters; detailed validation may use adjacent frames or a short sequence for complex motion.
3. Render and inspect actual preview output at the intended aspect ratio. Use native final-output resolution to assess sharpness, glyphs and geometry. Also inspect reduced/mobile-sized views to assess important text, hierarchy and contrast.
4. Where practical, check actual component boundaries, centering error, equal gaps, safe-area containment, overflow and pairwise bounding-box collisions. Measure after fonts load and at the relevant animation frames, including transforms. Document intentional layering relationships so checks do not confuse them with unintended collisions.
5. Review the checklist below. Record scene IDs, sampled frames/times, inspected viewing sizes, findings, applicable exceptions and checks unavailable or not applicable. Keep internal identifiers in the evidence, not automatically on screen.
6. Fix identified issues in the implementation during an authorized video-production task. Render **affected preview frames again**, including neighboring/transition states impacted by changed dimensions, and verify the corrections. Previous previews do not validate a later changed revision.
7. Complete visual QA before final rendering, in addition to obtaining the required user approval. Approval to render does not waive visual quality checks. If visual inspection is unavailable, clearly disclose which checks were not performed; do not claim all checks passed or silently treat compilation as a substitute.
8. Only when rendering is authorized, render the approved, visually checked part or final composition. For final assembly, inspect necessary joins/integration and a small relevant encoded sample to confirm framing/readability survived encoding, alongside media/audio checks. Do not render every part as a separate MP4 by default, or exhaustively revalidate unchanged approved parts. Record remaining limitations accurately.

Incomplete visual QA is an unresolved requirement, not a pass. Report unavailable checks and their limitations accurately; a request to render does not itself establish that the visual quality requirements are satisfied. Preserve the approval boundaries and never treat this document itself as authorization to render or edit an existing video.

### Production-quality checklist

**Alignment, spacing and safe areas**

- [ ] Centered elements are precisely centered within their actual designated content areas.
- [ ] Symmetrical layouts have balanced gaps; intermediate components have balanced spacing between measured neighbors.
- [ ] Related components align consistently; cards have sufficient internal padding and connector labels have room.
- [ ] Important content remains within aspect-ratio-appropriate safe areas throughout relevant motion.
- [ ] No accidental empty regions remain from unused title/header/footer containers; whitespace is intentional.

**Typography and readability**

- [ ] Fonts are professional, consistent, fully loaded and support every required character/symbol.
- [ ] Text is sharp and smooth at native resolution; important labels and annotations are readable at mobile viewing sizes.
- [ ] Equivalent roles use consistent sizes, weights, line heights and letter spacing.
- [ ] No unintended wrapping, text overflow, clipped glyphs or excessive transformed scaling occurs.

**Theme and contrast**

- [ ] Normal/large text and meaningful graphics meet the stated contrast targets against their actual rendered backgrounds.
- [ ] Dark and light themes retain readable primary, secondary and muted text on all relevant surfaces.
- [ ] Icons, borders, connectors and arrows remain distinguishable; semantic colors are consistent.
- [ ] Important states have labels/icons or other meaning beyond color alone; opacity does not undermine readability.

**Titles and presentation chrome**

- [ ] No default persistent playback/chapter progress bar, elapsed time, remaining time or duration indicator is displayed.
- [ ] No default persistent channel footer/branding, copyright-style strip, repeated disclaimer or footer separator is displayed.
- [ ] No unnecessary internal scene/chapter numbers or production labels are visible.
- [ ] Necessary illustrative qualifications are contextual, readable and near the relevant visual.
- [ ] All visible scene titles are positioned at the top-left with consistent top and left margins; every line of a multiline title is left-aligned.
- [ ] Scene titles use consistent typography, font size, font weight and spacing, have no chapter numbers/scene identifiers/unnecessary labels above them, and maintain sufficient clearance from main graphics.
- [ ] No unused title area is reserved; other graphical elements retain their established alignment and visual balance.
- [ ] Any explicitly requested presentation exception is documented and still satisfies fundamental quality requirements.

**Collisions, clipping and dynamic states**

- [ ] Cards, icons, text, descriptions, captions, tables and code blocks do not unintentionally overlap or clip.
- [ ] Status/callout cards do not cover architecture nodes or explanatory text; connectors do not obscure important content.
- [ ] All relevant dynamic labels and number widths fit their layout regions.
- [ ] Entrances, exits, transitions, camera moves, scaling and simultaneous animations introduce no unintended collisions or off-screen content.
- [ ] Intentional layering serves a clear visual purpose without unexpected loss of readability.

**Overall production quality and verification**

- [ ] Every scene has a clear focal point and graphics that explain the corresponding narration.
- [ ] Motion is smooth, meaningful and deterministic; layouts vary appropriately instead of resembling a cluttered dashboard or repetitive slide deck.
- [ ] Actual previews appropriate to the selected scope/validation level were inspected at native and reduced viewing sizes; valid evidence for unchanged approved parts was reused, with critical changed states and assembly joins covered.
- [ ] Automated measurements, where practical, supplement visual inspection and distinguish intentional layering.
- [ ] Identified issues were fixed and affected frames re-rendered/reinspected before final rendering.
- [ ] Final encoded extracts and existing media/audio checks were reviewed; evidence, exceptions and remaining limitations are recorded honestly.
- [ ] User approval requirements were satisfied; no unavailable or unperformed check is reported as passed.
