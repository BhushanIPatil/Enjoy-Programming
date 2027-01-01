# Part 01 production status

Visual sources complete under Approach 2, using the final script supplied in the Part 01 request. The composition is BloodPart01 in the existing Remotion registry.

- Format: 1920 × 1080, 30 FPS.
- Timing: user-verified scene-relative beat intervals and cumulative scene boundaries in timeline.ts.
- Length: 280.686 seconds supplied; 8,421 frames (280.700 seconds). Final visual padding: 0.014 seconds.
- Audio mode: visuals-only. Archived narration and script were excluded.
- Visual resources: course theme and semantic icon registry, original SVG diagrams, React/CSS. Generic language name cards are used in the absence of permitted official logos. Windows Segoe UI and Consolas are available fallbacks for the preferred Inter and JetBrains Mono stacks.
- Within-beat reveals use ordinary deterministic animation staging across the supplied intervals. Exact word-level timing was neither inferred nor used. Brief gaps between spoken rows hold the current visual.
- TypeScript: passed. Composition discovery: passed. All 13 scenes and ordered beat intervals verified within their scene bounds; cumulative frame boundaries contiguous.

## Representative visual checks

Inspected reduced-size 1248 × 702 stills rendered from the 1920 × 1080 composition, including dense diagrams, the comparison state and the final transition hold.

| Frame | Still | Observation |
| ---: | --- | --- |
| 660 | qa/landscape.png | Three characteristics visible, readable and aligned. |
| 2900 | qa/compilation.png | Native and WebAssembly branches clear, directional arrows and endpoints visible. |
| 4950 | qa/signature.png | Function signature, required services, typed errors and test cases readable. |
| 5295 | qa/advanced.png | Four technical illustrations and long feature labels fit the grid. |
| 7860 | qa/roadmap.png | Roadmap and language comparison framework visible together. |
| 8420 | qa/final-title.png | Final title and Blood wordmark-style diagram visible through final frame. |

The earlier transition.png is a superseded draft still. Final title and course comparison were checked after refinement. These are representative visual checks; no continuous playback inspection or full MP4 export was performed. No external assets or dependencies were acquired.
