# Approach 1 settings

Append these process settings to the root [shared configuration](../../../VIDEO_GENERATION_PROMPT_GUIDE.md#3-reusable-video-specific-additional-instructions). Do not copy the shared visual/resource form.

```text
Production approach: Approach 1
Expected duration: [Provisional estimate; actual supplied audio is authoritative]
AUDIO AND SYNCHRONIZATION
Audio delivery: Separate original audio file per logical part by default; existing full-track projects supported
Audio transcription: [Only when necessary / Required / Disabled]
Required timing precision: [Approximate dialogue / verified phrases / verified words]

GENERATION AND RENDERING
Generation mode: [Single part / Selected parts / All remaining parts / Final assembly and rendering / Targeted corrections]
Target part identifiers: [IDs or Not Applicable]
Validation level: [Minimal targeted / Standard / Detailed]
Render individual part output: [Yes / No]
Individual part output path: [Path or Not Applicable]
Render complete final video: [Yes / No]
Final output path: [Path in this format's output/ or Not Applicable]
Allow additional dependency installation: No unless separately approved
Video-specific exceptions to reusable defaults: [Explicit exceptions or None]

Final composition approval: [Reference; required before final rendering]
```
