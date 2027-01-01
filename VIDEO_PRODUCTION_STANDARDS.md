# Reusable video production standards

## Scope, ownership and applicability

These are the default mandatory visual production standards for all future Enjoy Programming Studio videos. Read them before storyboarding, layout planning or implementation, together with [AGENTS.md](AGENTS.md), the selected approach's production standards/workflow and applicable video-specific instructions.

They apply to Shorts and long-form videos, any topic, duration, resolution, aspect ratio or light/dark/custom theme. They apply equally to supplied assets and entirely programmatic React, SVG, CSS, Lucide React and Remotion visuals. Compliance does not depend on importing `styles/`, using a shared template or adding a dependency.

This root document owns common visual design requirements. Each approach owns its production checks, evidence volume and approval process in its own VIDEO_PRODUCTION_STANDARDS.md and WORKFLOW.md. AGENTS.md routes to those files. Keep those references current rather than maintaining competing copies of this specification.

Video-specific instructions may select palettes, fonts, animation language, composition and graphical representations. Different videos need not share one fixed style. Creative choices must still satisfy readability, alignment, spacing, contrast and collision prevention. Normally excluded presentation elements may be used only when explicitly requested for that video, or when an internal identifier is itself necessary to explain the educational concept. Record the reason and scope of any intentional presentation/layout exception. An old implementation or template is not an instruction to repeat its presentation choices.

These standards are prospective. They do not authorize editing existing video-specific instructions, implementation, scripts, narration, timelines, assets or output, and do not authorize rendering, installations or publishing. Follow the user's authorized task scope and existing approval requirements.

## Default visual identity and implementation

Adopt a modern cinematic 3D technology design for future videos. Use layered depth, controlled neon accents, nuanced gradients, realistic directional shadows, subtle glass surfaces and purposeful dynamic lighting to make technical concepts visually engaging. Apply these selectively to support the current educational focal point; a simple code example or diagram may need only a restrained subset of the effects.

- Establish coherent depth through perspective, layered surfaces, highlights, occlusion and contact shadows. Keep lighting direction and shadow softness consistent across related objects. Use translucent glass panels with crisp edges and readable backing surfaces where they help communicate structure.
- In dark themes, use luminous accents with controlled bloom and distinguishable surfaces. In light themes, use more restrained glow, sufficiently saturated accents, subtle directional shadows and defined borders. Prevent glow from washing out text, icons, connectors or adjacent objects in either theme.
- Prefer lightweight React components, CSS transforms (`perspective`, `rotateX`, `rotateY`, `translateZ`), gradients, SVG, shadows and existing deterministic Remotion animation capabilities. Use true 3D rendering only for a visual that needs geometry, depth interaction or camera movement that these methods cannot adequately express. Additional dependencies still require approval.
- Animate lighting, camera-like movement, depth and transitions when they reinforce the narration. Limit overlapping glows, blur/filter layers, elaborate particle fields and constant background motion. Keep important text sharp and stable, maintain clear silhouettes and avoid excessive render cost.
- Use the [global visual registry](styles/shared/visuals/VISUAL_REGISTRY.md) and [reuse-first workflow](WORKFLOW.md#global-visual-library-and-reuse-first-workflow) for reusable components and theme configurations. Apply these design requirements even when a video explicitly disables shared imports.

## 1. Layout, alignment and visual balance

Design the frame around the current narration and its visual focal point. Use whitespace intentionally; avoid both crowded compositions and accidental empty regions. Intentional asymmetry is allowed for storytelling or hierarchy, but accidental misalignment is not.

- Prefer Flexbox, CSS Grid and reusable layout containers for cards, comparisons and text groups. Use absolute positioning for diagrams, motion paths or intentional compositions where it is needed.
- Derive absolute positions from shared canvas/content dimensions, anchors and component measurements. Avoid scattered coordinates that drift when content changes.
- Align cards, icons, text, diagrams and connectors to their intended reference points. Related components need consistent vertical alignment, baselines and spacing; symmetrical layouts need equal left/right spacing.
- Measure actual rendered outer dimensions, including padding, borders, wrapped text and the selected font. Account for dynamic content and transformations; declared width alone may not describe the visible boundaries. Use a consistent box-sizing convention.
- Center a component within its designated container or available content area, not approximately within the full canvas. Centering an element's left edge is not centering the element.
- For horizontal bounds `L` and `R` and measured component width `w`, the centered left position is `(L + R - w) / 2`. Apply the equivalent calculation vertically using actual top/bottom bounds and height.
- Between two neighbors, use `L = leftNeighbor.right` and `R = rightNeighbor.left`. The intermediate component's center belongs at `(L + R) / 2`; its left edge must account for half its own width. Preserve minimum gaps on both sides and reflow if it cannot fit. Apply the same principle to vertically stacked components.
- A status card between two bank cards, for example, must have balanced gaps from their actual boundaries unless asymmetry is intentional.
- Recalculate the layout when content, numeric widths, fonts or visible components change. Define a coherent spacing system for each video, including card padding, icon/label gaps, title/description spacing, node gaps and connector-label clearance.

Measurements used by an implementation must settle after fonts load and produce deterministic layouts for rendering. Do not introduce unstable wall-clock layout changes to solve alignment.

## 2. Typography and text rendering

Select a professional primary font family suitable for the topic. Prefer locally available Inter, Poppins, Manrope, Roboto or another appropriate clean sans-serif. Use a compatible monospace family for code, JSON, structured data and technical identifiers, plus appropriate language/glyph fallbacks. Do not assume a preferred font is installed or add unnecessary font dependencies.

- Verify support for every required writing system and symbol, including Hindi/Devanagari, English technical terms and currency symbols when used. Test the actual mixed-language text and numerals, not only a Latin sample.
- Keep the primary family consistent within the video. Avoid unrelated font mixtures; code fonts and language fallbacks have defined roles rather than becoming arbitrary stylistic changes.
- Define a typography hierarchy with consistent font sizes, weights, line heights and letter spacing for equivalent titles, labels, descriptions, annotations and technical data.
- Avoid excessive boldness, condensed/decorative lettering, very thin weights and excessive letter spacing for normal body text. Use weight and scale to establish hierarchy without sacrificing readability.
- Use suitable native font sizes at the target output resolution. Avoid enlarging small text through excessive transforms, unnecessary rasterization or other techniques that blur glyphs.
- Wait for the selected fonts to load fully before measuring layout or capturing/rendering frames. Verify the same font selection and fallback behavior in preview and the final render.
- Inspect text at native output resolution for sharp, smooth rendering and at reduced viewing sizes for mobile readability. Verify glyphs, kerning/spacing, line height, symbols and numeric changes.
- Prefer concise meaningful labels over narration paragraphs. Provide adequate internal padding and line spacing. Prevent unintended wrapping, clipping, overflow and text extending underneath unrelated elements.
- When content does not fit, simplify or redesign its presentation before shrinking important text. Do not use tiny muted text as a substitute for a readable explanation.

## 3. Theme-aware color and contrast

Define semantic colors for primary/secondary/muted text, backgrounds, cards, borders, icons, connectors and status indicators. Keep meanings consistent within the video while allowing different palettes across videos.

- In dark themes, use sufficiently bright text on both the main background and component backgrounds. Avoid dark blue, gray, green or other colors that disappear into the background. Secondary and muted text must remain readable.
- In light themes, use sufficiently dark text, distinguishable borders/icons and clearly readable secondary text. Avoid light text on light surfaces.
- Aim for at least **4.5:1 contrast for normal text** and **3:1 for large text and meaningful graphical indicators**. Do not classify small labels as large text merely because the canvas is high resolution.
- Evaluate contrast against the actual rendered surface, including gradients, translucent cards, composited colors and animation opacity. Check the weakest relevant background region, not only a theme token's nominal color. Add a suitable backing surface or change colors when necessary.
- Do not assume a defined theme color is readable. Verify headings, descriptions, labels, captions, technical data, muted text, icons, borders, arrows and connectors individually where their foreground/background combinations differ.
- Do not leave important content at an opacity that makes it hard to read. Assess partially faded/scaled animation states as well as fully visible holds.
- Pair status colors with meaningful labels, icons, shapes or state changes. Color alone must not carry essential meaning.

These contrast values are project design targets; token calculations supplement inspection of the actual video at intended viewing sizes.

## 4. Audience-facing presentation defaults

### Playback indicators and internal metadata

Exclude persistent video playback progress bars, chapter progress bars, elapsed/current time, remaining time, total-duration counters and decorative lines representing overall video progress. The hosting player already provides playback controls; the composition should use its canvas for educational visuals.

Keep scene/chapter numbers and internal production labels in code, timelines, storyboards, component names, documentation and debugging tools. Do not automatically display labels such as `CHAPTER 01 / OPENING HOOK`, `SCENE 05`, `SECTION 03`, `ANIMATION SEQUENCE` or `FINAL REVEAL` in the audience-facing video. They require an explicit video-specific request or a genuine educational purpose.

These restrictions do not prohibit a payment spinner, file upload/download progress, algorithm execution progress, loading/request status or a technical event timeline when that indicator explains the current concept. Such indicators must have a defined educational role rather than impersonating persistent video controls. Internal synchronization timelines remain required production data and are not on-screen playback indicators.

### Footers, branding and contextual annotations

- Do not add a persistent footer, channel-name strip, copyright-style text, branding strip, footer separator or unrelated repeated informational label by default.
- Do not continuously display Enjoy Programming branding or a repeated `Simplified Educational Representation` disclaimer at the bottom of every scene. Availability of branding assets does not imply continuous placement.
- Branding may appear in an intentional introduction, conclusion or subscribe call-to-action. Continuous branding requires an explicit video-specific request and must still preserve visual quality.
- When an illustrative diagram/API/architecture needs qualification, put a short readable contextual annotation near that visual, only while needed. Do not hide a necessary qualification or make a simplified example appear to be a verified proprietary implementation.
- Remove unused footer containers and reserved height. Use the reclaimed space to enlarge, center and rebalance educational graphics rather than leaving an empty strip.

### Scene titles

- Show a title only when it introduces a concept or improves understanding. Titles may enter and exit as needed; every scene does not need one.
- Position all visible scene titles at the **top-left of the video canvas**, within its safe area. Maintain consistent top and left margins throughout the video.
- Left-align the text of every scene title, including every line of a multiline title. Do not center scene titles or their individual lines.
- Use the defined title hierarchy and strong contrast. Maintain consistent typography, font family, font size, font weight, line height and spacing across scene titles. Avoid unnecessarily long headings.
- Do not put chapter numbers, scene identifiers or unnecessary labels above the title or reserve a secondary heading strip for metadata.
- Maintain sufficient spacing between the title's actual rendered bounds and the main graphical content, including when multiline text wraps or the title/graphics animate.
- Do not reserve title height when no title is visible. Allow graphics to use the available canvas and rebalance as titles/components enter or leave.
- This top-left requirement applies only to scene titles. All other graphical elements retain their existing alignment, centering and visual balance requirements.

## 5. Collision, overflow and clipping prevention

Unintended overlap, clipping and off-screen content are production defects. Validate titles/subtitles, cards, icons, labels/descriptions, architecture/database nodes, arrows/connectors/data packets, status indicators, tooltips/callouts, tables, code blocks, captions, annotations and all other motion graphics.

- Reserve sufficient layout regions using actual dimensions, padding and borders. Maintain separation between adjacent components and enough clearance for connector labels and moving packets.
- Route connectors around important text and components. Connect to meaningful anchors rather than arbitrary points that obscure labels or enter the wrong node.
- Do not float status/callout cards over important architecture nodes, text or captions. Descriptions must not extend underneath unrelated content.
- Plan a region for dynamically appearing cards, notifications and labels. Reflow or rearrange existing content as the scene changes instead of layering every new element onto a fixed full layout.
- A status-lookup card below a banking diagram, for example, must not cover the receiver node or the diagram's explanatory text. Measure the combined occupied regions before placing it.
- If space is insufficient, reposition or rearrange, remove unnecessary text, transition earlier elements out, use a dedicated focus layout or split the explanation into another visual sequence. Do not simply reduce every component's size until it fits.
- Check entrance/exit paths, overshoot, spring motion, scale changes, translations, camera pan/zoom, expanding text, changing numbers, temporary status states and simultaneous animations. Respect appropriate screen boundaries throughout the motion, not only in the final pose.
- Assess long labels, multiline content, widest expected currency/number strings and each relevant dynamic state. A valid final static layout is not proof that the animation is collision-free.

Intentional layering is allowed for a clear visual purpose: a modal with a properly dimmed background, designed layered cards, packets on connectors, highlight overlays, controlled morphs or depth-based composition. Record that intent. It must not unexpectedly obscure important information or make content unreadable. Any automated collision check must distinguish these designed relationships from defects rather than ignoring all intersections.

## 6. Safe areas and spacing

Define configurable canvas safe areas, content bounds and a consistent spacing system for each video's resolution/aspect ratio. Keep important text and graphics within the visible safe area and away from screen edges throughout relevant animation states.

For 1920 x 1080, approximately **80–100 pixels of horizontal safe margin** is a useful starting point, adjusted to the composition. Choose appropriate vertical margins too. Scale/adapt the layout for other resolutions and portrait Shorts; do not blindly reuse landscape coordinates, percentages or pixel margins.

For 9:16 Shorts, compose for the vertical canvas, often with vertically organized diagrams. Do not shrink a landscape layout into portrait. Keep important text and graphics away from potentially obscured bottom and right-side YouTube Shorts UI regions; adapt safe areas for the intended viewing surface without hardcoding assumptions about every player. Preserve mobile readability and avoid overcrowding.

Maintain consistent card gaps/padding, icon-to-label gaps, title-to-description spacing, node spacing and connector clearance. Do not overcrowd the frame, but do not strand small standalone components in excessive empty space. Rebalance when elements enter/leave. Use space recovered from omitted footers, chapter labels and unused titles to improve graphic size and visual balance.

## 7. Narration-led motion graphics

Use meaningful technical diagrams and illustrations and display important script keywords as readable contextual labels where they aid understanding. Synchronize visuals to the selected approach's authoritative timing. Keep labels concise and relevant.

- Give each scene a clear focal point. Make the component currently discussed prominent; supporting elements should not compete with it.
- Reveal concepts progressively with the narration, remove/minimize elements no longer relevant and transition smoothly between related explanations. Do not keep unnecessary interface elements permanently visible.
- Use purposeful movement: packets follow routes, records update, values change, states transition and relationships become visible. Avoid decorative motion added merely to keep the screen busy.
- Use controlled easing and springs where appropriate. Maintain coherent motion for similar components and natural entrances/exits. Avoid excessive bounce, unnecessary scaling, distracting effects or continuous motion that competes with narration. Abrupt motion needs a deliberate storytelling reason.
- Use varied compositions appropriate to the concept, not the same card/dashboard template for every scene. Preserve a consistent visual identity while allowing diagrams, comparisons, focus views and other layouts to differ.
- Keep all animation deterministic and frame-based for Remotion rendering. Maintain existing audio preservation and timing rules in AGENTS.md and WORKFLOW.md.

## 8. Mandatory visual QA and evidence

The selected approach defines validation, evidence and approval requirements:

- [Approach 1: proportional visual QA and checklist](approaches/01-audio-transcription/VIDEO_PRODUCTION_STANDARDS.md).
- [Approach 2: lightweight representative checks](approaches/02-verified-timeline/VIDEO_PRODUCTION_STANDARDS.md).

Compilation/render success alone does not prove visual quality. Report unperformed checks honestly. Do not apply the other approach's checklist or add its review cycle.

### Production-quality checklist

Approach-specific checklists live at the links above; design requirements in sections 1–7 remain common.
