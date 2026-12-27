# B2B Video Studio — Production Workflow

This document is the standard operating procedure for every video produced in this repository. Remotion is the video engine, Deepgram Aura-2 is the default text-to-speech model, and GitHub is the source of truth.

## Core principles

- Finalize the message before designing the animation.
- Finalize the storyboard before implementing scenes.
- Use a visual style appropriate to each project; do not force every video into one template.
- Synchronize visuals to the approved narration and measured audio timing, not estimated word counts.
- Build reusable components where they genuinely reduce duplication.
- Do not render a final deliverable until the user explicitly requests **render**.
- Never claim a render, screenshot inspection, or local test was completed unless it was actually performed.

## Stage 1 — Topic and creative brief

Record the following in the project brief or `STATUS.md`:

- Topic and central message.
- Target audience and their level of familiarity.
- Problem, opportunity, or question the video addresses.
- Viewer takeaway and intended CTA.
- Platform and aspect ratio.
- Target duration.
- Selected style profile and any project-specific deviations.

Do not assume every video is a vertical short. Use 1080 × 1920 at 30 fps as the default only when no different format is specified.

**Output:** approved creative brief.

## Stage 2 — Scriptwriting

Write the complete spoken script before visual implementation. A useful structure is:

1. Hook.
2. Problem or context.
3. Insight or explanation.
4. Practical solution or takeaway.
5. CTA, when appropriate.

Keep the language natural when spoken, specific to the audience, and free of unnecessary jargon. Do not invent statistics, testimonials, customer results, or product capabilities. Duration determines script length; do not force a fixed word count.

**Output:** `script.md`.

### Approval gate 1 — Script

The user approves the script before voice generation begins. Requested script changes are completed and re-approved first.

## Stage 3 — Voice generation

**Default provider:** Deepgram  
**Default model:** Aura-2

Process:

1. Generate narration from the approved script using the configured Aura-2 voice.
2. Keep voice, model, language, and speaking-style settings in project configuration or `STATUS.md`.
3. Listen to the complete audio.
4. Check names, acronyms, technical vocabulary, pronunciation, pacing, and audio quality.
5. Correct the script or pronunciation input and regenerate when needed.
6. Keep the accepted narration as `narration.wav` (or document another chosen audio format).
7. Obtain word-level timing/alignment data for animation synchronization. If the TTS response does not provide usable alignment, run an alignment step; do not fabricate timestamps from word counts.
8. Validate that the timing data covers the narration and uses a documented, consistent schema.

**Outputs:** `narration.wav`, `words.json`, and recorded voice settings.

The exact Aura-2 voice is configurable per project; Aura-2 is the default model, not a permanently fixed voice.

## Stage 4 — Beat sheet and visual plan

Split the narration into meaningful beats. Each beat should communicate one clear idea.

### `beats.md`

For each beat, record:

- Beat/scene ID.
- Start and end time or the relevant word/time range.
- Exact narration segment.
- Intended viewer takeaway.
- Beat type.
- Theme or style variation.
- Elements entering, remaining, and leaving the frame.

### `visual-plan.md`

For each beat, specify:

- Composition and layout.
- Text content and hierarchy.
- Diagram, illustration, interface schematic, or other visual.
- Animation and transition behavior.
- Timing relationship to narration.
- Reusable components needed.
- Any new assets or components required.

Supported beat types include TEXT, NUMBERS, ROWS, COMPARISON, LIST, STEP-DETAIL, FLOW, TIMELINE, and WALKTHROUGH. Choose the type that best communicates the idea; these are tools, not mandatory ingredients.

Use the selected style profile as a starting point. Adapt it to the subject and platform.

**Outputs:** `beats.md` and `visual-plan.md`.

### Approval gate 2 — Storyboard

The user approves the beat sheet and visual plan before scene implementation begins. If the plan changes materially during implementation, show the revised plan for approval.

## Stage 5 — Remotion implementation

Use Remotion, React, and TypeScript.

- Keep shared, generic components in `src/components`.
- Keep shared animation utilities in `src/animations` (or the existing equivalent).
- Keep reusable design tokens and themes in the repository's established styles/theme structure.
- Keep video-specific scenes, content, and assets inside that video's project folder.
- Register each video's composition in the Remotion root.
- Use SVG/CSS or other deliberate vector/UI construction for custom visuals.
- Prefer purposeful motion over motion for its own sake.
- Use actual audio timing for entrances, emphasis, and scene changes.
- Keep source text editable and avoid baking narration captions into the video unless requested.
- Do not add music or sound effects by default.

Follow the repository's existing architecture where it differs from this suggested organization; do not restructure working code without a reason.

## Stage 6 — Quality assurance

Before asking for final-render approval:

1. Run the relevant TypeScript/build checks.
2. Open the composition in Remotion Studio.
3. Capture representative frames, including important moments within each scene.
4. Inspect the full sequence for clipping, overlap, alignment, hierarchy, contrast, safe areas, and consistency.
5. Check scene changes and animation timing against the narration.
6. Listen to the narration in context and verify pronunciation and synchronization.
7. Fix every failed check and repeat the affected inspection.

Record results in `qa-report.md`, including checks performed, pass/fail status, and unresolved issues. Do not mark an item as passed if it was not inspected.

## Stage 7 — User review and revisions

The user reviews the implementation in Remotion Studio or a rendered review preview when one is explicitly requested.

Typical collaboration loop:

1. Update the repository on GitHub.
2. User pulls the changes and runs the project locally.
3. User shares feedback, screenshots, or a review video.
4. Make targeted changes.
5. Re-check affected scenes and update the QA report.

Do not rebuild unrelated scenes for a localized issue.

### Approval gate 3 — Final render

The implementation and QA results must be reviewed and approved before final rendering. The user must explicitly say **render** to authorize the final render.

## Stage 8 — Final delivery

When authorized, render the final composition and provide:

- Final MP4.
- Cover image when required by the platform.
- Approved narration audio.
- Relevant project source and production files.
- A concise delivery note identifying the composition, format, and render status.

## Default production settings

| Setting | Default |
|---|---|
| Video engine | Remotion |
| Application code | React + TypeScript |
| Default canvas | 1080 × 1920 |
| Default frame rate | 30 fps |
| Default TTS provider | Deepgram |
| Default TTS model | Aura-2 |
| Narration file | `narration.wav` |
| Timing data | `words.json` |
| Visual construction | Custom SVG/CSS and reusable components |
| Music / sound effects | None unless requested |
| Burned-in captions | None unless requested |
| Final render | Only after explicit `render` instruction |

These are defaults, not restrictions. The approved creative brief overrides them for an individual project.
