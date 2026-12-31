# Think Like a Kid

Production approach: Approach 2, visuals-only user-supplied timeline.

The original production brief and extracted timeline are the source of truth.
Use the supplied 406-second duration, 1920 × 1080 canvas and 30 FPS.
Build using local programmatic SVG, CSS and React only. No audio or external assets.
Hold the previous animation state during timestamp gaps.

## Preview and render

From the studio project root, run `npm run studio` and select **ThinkLikeAKid**.

When MP4 rendering is explicitly requested, run:

```powershell
npm run render -- ThinkLikeAKid out/think-like-a-kid.mp4
```

The requested export path is relative to the studio root. Do not overwrite an
existing export without authorization.

The composition uses 12,180 frames. Validation is compilation-only; no audio
analysis, rendered-frame inspection or final MP4 is requested at this stage.
