# Global reusable visual registry

Search this index before creating programmatic visuals for any future video. The [shared workflow](../../../WORKFLOW.md#global-visual-library-and-reuse-first-workflow) defines reuse, creation and maintenance rules. The [shared production standards](../../../VIDEO_PRODUCTION_STANDARDS.md) define the cinematic technology style, accessibility and motion requirements.

## Library categories

All paths below are relative to `styles/shared/visuals/`. Create source files only as needed for authorized production.

| Directory | Purpose |
| --- | --- |
| `components/` | General React elements such as glass panels, badges, labels and adaptable layouts |
| `objects-3d/` | CSS/SVG depth objects and true 3D objects when necessary |
| `diagrams/` | Technical diagrams, nodes, connectors and data-flow graphics |
| `animation-effects/` | Reusable deterministic motion, reveals, highlights and state changes |
| `lighting-effects/` | Glow, gradients, shadows, reflections and dynamic lighting |
| `transitions/` | Reusable scene and element transitions |
| `themes/` | Shared light/dark theme configurations and semantic colors |

Use descriptive PascalCase filenames for React components and camelCase filenames for non-component TypeScript utilities or theme configurations. Keep exports consistent with their documented names. Prefer typed props for color, dimensions, content, timing, intensity and theme when relevant; use safe defaults and avoid dependencies on individual video timelines.

## Registered visuals

No reusable programmatic visual or theme implementation currently exists in the shared library. Register actual implementations as they are created. Historical video sources remain at their existing paths.

| Visual name / export | Category | Description and intended use | Component file path | Supported themes | Configurable properties (including defaults where important) | Search keywords |
| --- | --- | --- | --- | --- | --- | --- |

Maintain one row per public reusable visual or configuration. Link the real file path relative to this registry and identify the named or default export. List only supported themes and actual props/options. Update the row whenever the implementation changes and remove it when an authorized removal occurs. Do not list planned or unimplemented visuals as available. Use the registry to select imports; open only matching sources if more detail is necessary.
